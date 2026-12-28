import { instrucciones } from "./instrucciones.js";

export { Contador } from "./contador.js";

const MAX_MENSAJES = 8;
const MAX_LETRAS = { user: 600, assistant: 800 };
const MAX_CUERPO = 40000;
const MAX_TOKENS = 500;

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

  const contador = env.CONTADOR.get(env.CONTADOR.idFromName("general"));
  const motivo = await contador.registrar(await identificar(request));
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
    console.error(error);
    const sinCupo = /neurons|daily free allocation/i.test(error.message);
    return [sinCupo ? 429 : 502, { error: sinCupo ? "agotado" : "conexion" }];
  }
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

    const [status, respuesta] = await conversar(request, env);
    return Response.json(respuesta, { status, headers: cors });
  },
};
