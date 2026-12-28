import { instrucciones } from "./instrucciones.js";

export { Contador } from "./contador.js";

const MAX_MENSAJES = 8;
const MAX_LETRAS = { user: 600, assistant: 800 };
const MAX_CUERPO = 40000;
const MAX_TOKENS = 500;
const MAX_AUDIO = 44 + 30 * 16000 * 2; // 30 segundos del WAV que graba la página.

// Devuelve los últimos mensajes ya recortados, o null si no tienen la forma correcta.
function leerMensajes(mensajes) {
  if (!Array.isArray(mensajes) || mensajes.length === 0) return null;
  const ultimos = mensajes.slice(-MAX_MENSAJES);
  const validos = ultimos.every((m) => Object.hasOwn(MAX_LETRAS, m?.role) && typeof m.content === "string" && m.content.trim());
  if (!validos || ultimos.at(-1).role !== "user") return null;
  // La conversación que recibe el modelo tiene que empezar con la persona.
  return ultimos
    .slice(ultimos.findIndex((m) => m.role === "user"))
    .map(({ role, content }) => ({ role, content: content.slice(0, MAX_LETRAS[role]) }));
}

// Identifica a un visitante durante un día sin guardar su IP.
async function identificar(request) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "";
  // En IPv6 una misma persona tiene muchas direcciones: se usa solo la parte de su red.
  const red = ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
  const dia = new Date().toISOString().slice(0, 10);
  const resumen = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${dia} ${red}`));
  return new Uint8Array(resumen).slice(0, 12).toHex();
}

async function conversar(request, env) {
  const cuerpo = await request.text();
  if (cuerpo.length > MAX_CUERPO) return [413, { error: "conexion" }];
  let datos;
  try {
    datos = JSON.parse(cuerpo);
  } catch {
    return [400, { error: "conexion" }];
  }
  const mensajes = leerMensajes(datos?.mensajes);
  if (!mensajes) return [400, { error: "conexion" }];

  const motivo = await contar(request, env, "general");
  if (motivo) return [429, { error: motivo }];

  try {
    const resultado = await env.AI.run(env.MODELO, {
      messages: [
        { role: "system", content: instrucciones(datos.idioma, request.cf?.timezone ?? "America/Lima") },
        ...mensajes,
      ],
      max_completion_tokens: MAX_TOKENS,
      // Sin razonamiento: responde más rápido y gasta menos.
      chat_template_kwargs: { enable_thinking: false },
    });
    const texto = (resultado.choices?.[0]?.message?.content ?? resultado.response ?? "").replace(/\*\*|`|^#+ /gm, "").trim();
    if (!texto) throw new Error("El modelo no devolvió texto");
    return [200, { texto }];
  } catch (error) {
    return explicarFallo(error, "conexion");
  }
}

// Pasa a texto la grabación de la página. El audio no se guarda.
async function transcribir(request, env) {
  if (Number(request.headers.get("Content-Length")) > MAX_AUDIO) return [413, { error: "voz" }];
  const audio = await request.arrayBuffer();
  if (audio.byteLength > MAX_AUDIO || !esGrabacion(audio)) return [400, { error: "voz" }];

  const motivo = await contar(request, env, "voz");
  if (motivo) return [429, { error: motivo }];

  const escuchar = (opciones) =>
    env.AI.run(env.MODELO_VOZ, {
      audio: new Uint8Array(audio).toBase64(),
      vad_filter: true,
      condition_on_previous_text: false,
      ...opciones,
    });
  try {
    let resultado = await escuchar();
    // Con frases muy cortas puede confundir el idioma: se repite con el de la página.
    if (resultado.text?.trim() && !["es", "en"].includes(resultado.transcription_info?.language)) {
      resultado = await escuchar({ language: new URL(request.url).searchParams.get("idioma") === "en" ? "en" : "es" });
    }
    const texto = resultado.text?.trim().slice(0, MAX_LETRAS.user);
    return texto ? [200, { texto }] : [422, { error: "silencio" }];
  } catch (error) {
    return explicarFallo(error, "voz");
  }
}

// El WAV debe ser mono, de 16 bits y 16 kHz: así su tamaño limita cuánto dura.
function esGrabacion(audio) {
  if (audio.byteLength <= 44) return false;
  const wav = new DataView(audio);
  return (
    wav.getUint32(0) === 0x52494646 && // "RIFF"
    wav.getUint16(22, true) === 1 &&
    wav.getUint32(24, true) === 16000 &&
    wav.getUint16(34, true) === 16
  );
}

async function contar(request, env, tipo) {
  return env.CONTADOR.get(env.CONTADOR.idFromName(tipo)).registrar(await identificar(request));
}

function explicarFallo(error, clave) {
  console.error(error);
  const sinCupo = /neurons|daily free allocation/i.test(error.message);
  return [sinCupo ? 429 : 502, { error: sinCupo ? "agotado" : clave }];
}

export default {
  async fetch(request, env) {
    // Al abrir la dirección en el navegador sirve para comprobar que está encendido.
    if (request.method === "GET") return new Response("Jarvis está encendido.");

    const origen = request.headers.get("Origin");
    if (!env.ORIGENES.includes(origen)) return new Response(null, { status: 403 });
    const cors = { "Access-Control-Allow-Origin": origen, Vary: "Origin" };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" },
      });
    }
    if (request.method !== "POST") return new Response(null, { status: 405, headers: cors });

    const atender = new URL(request.url).pathname === "/voz" ? transcribir : conversar;
    const [status, respuesta] = await atender(request, env);
    return Response.json(respuesta, { status, headers: cors });
  },
};
