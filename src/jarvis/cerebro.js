import { proyectoMencionado, servidor, textos } from "../data/jarvis.js";
import { textos as portafolio } from "../data/portafolio.js";

// Cuántos mensajes anteriores recuerda Jarvis. El servidor aplica el mismo límite.
const MEMORIA = 8;

export const modoMuestra = !servidor;

async function responderMuestra(texto, idioma) {
  await new Promise((listo) => setTimeout(listo, 700));
  const { respuestas, respuestaGeneral, respuestaProyecto } = textos[idioma];
  const clave = proyectoMencionado(texto);
  if (clave) return respuestaProyecto(portafolio[idioma].proyectos.lista.find((p) => p.dibujo === clave));
  return respuestas.find(([patron]) => patron.test(texto))?.[1] ?? respuestaGeneral;
}

// Si algo falla, el mensaje del error es una clave de textos.errores.
async function pedir(ruta, opciones) {
  let respuesta;
  let datos;
  try {
    respuesta = await fetch(servidor + ruta, { method: "POST", signal: AbortSignal.timeout(45000), ...opciones });
    datos = await respuesta.json();
  } catch {
    throw new Error("conexion");
  }
  if (!respuesta.ok || !datos.texto) throw new Error(datos.error ?? "conexion");
  return datos.texto;
}

export async function responder(mensajes, idioma) {
  if (modoMuestra) return responderMuestra(mensajes.at(-1).content, idioma);

  return pedir("", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      idioma,
      mensajes: mensajes.slice(-MEMORIA).map(({ role, content }) => ({ role, content })),
    }),
  });
}

// Pasa a texto una grabación en WAV.
export function transcribir(audio, idioma) {
  return pedir(`/voz?idioma=${idioma}`, { headers: { "Content-Type": "audio/wav" }, body: audio });
}
