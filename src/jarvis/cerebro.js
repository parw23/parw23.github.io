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

// Devuelve la respuesta de Jarvis. Si falla, el mensaje del error es una clave de textos.errores.
export async function responder(mensajes, idioma) {
  if (modoMuestra) return responderMuestra(mensajes.at(-1).content, idioma);

  let respuesta;
  let datos;
  try {
    respuesta = await fetch(servidor, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idioma,
        mensajes: mensajes.slice(-MEMORIA).map(({ role, content }) => ({ role, content })),
      }),
      signal: AbortSignal.timeout(45000),
    });
    datos = await respuesta.json();
  } catch {
    throw new Error("conexion");
  }
  if (!respuesta.ok || !datos.texto) throw new Error(datos.error ?? "conexion");
  return datos.texto;
}
