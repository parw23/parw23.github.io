// Configuración y textos de Jarvis.

// Dirección de tu servidor en Cloudflare, por ejemplo "https://jarvis.tu-nombre.workers.dev".
// Mientras esté vacía, Jarvis usa respuestas de muestra y su botón no aparece en el portafolio.
export const servidor = "https://parw23-github-io.parwa-alagon.workers.dev";

export const textos = {
  es: {
    volver: "Volver al portafolio",
    presentacion: "Pregúntame lo que quieras o pídeme que te muestre un proyecto de Parwa.",
    estados: {
      lista: "Toca el reactor para hablar",
      abriendo: "Permite el micrófono…",
      escuchando: "Te escucho. Haz una pausa o toca para terminar",
      entendiendo: "Entendiendo lo que dijiste…",
      pensando: "Pensando…",
      hablando: "Toca para que deje de hablar",
      sinVoz: "Aquí no puedo escucharte. Escríbeme abajo",
    },
    ejemplos: [
      "Muéstrame el robot de Alberta",
      "Explícame qué es el torque",
      "Practiquemos una entrevista en inglés",
    ],
    tu: "Tú",
    campo: "Escribe tu mensaje",
    enviar: "Enviar",
    leer: "Leer en voz alta",
    nueva: "Nueva conversación",
    verProyecto: "Ver en el portafolio",
    muestra: "Modo de muestra: respuestas escritas de antemano, sin modelo conectado.",
    respuestaMuestra: "Respuesta de muestra",
    respuestaProyecto: ({ nombre, rol, fechas }) => `Este proyecto de Parwa se llama ${nombre}. ${rol}, ${fechas}.`,
    aviso:
      "Jarvis es una IA y puede equivocarse. Lo que escribes o dices se procesa en Cloudflare: no compartas datos privados.",
    errores: {
      microfono: "No tengo permiso para usar el micrófono. Actívalo en tu navegador o escríbeme.",
      sinMicrofono: "No encontré un micrófono que pueda usar. Conéctalo o escríbeme.",
      silencio: "No te escuché. Revisa que tu micrófono sea el correcto e inténtalo otra vez.",
      voz: "No pude procesar tu voz. Inténtalo otra vez o escríbeme.",
      rapido: "Vas muy rápido. Espera un minuto e inténtalo otra vez.",
      limite: "Llegaste al límite de mensajes de hoy. Vuelve mañana.",
      agotado: "Jarvis ya usó todas sus respuestas gratis de hoy. Vuelve mañana.",
      conexion: "No pude conectarme. Inténtalo otra vez.",
    },
    respuestas: [
      [
        /torque|torsi[oó]n/i,
        "El torque es la fuerza que hace girar algo. Depende de cuánta fuerza aplicas y de qué tan lejos del eje la aplicas. Por eso es más fácil abrir una puerta empujando lejos de las bisagras.",
      ],
      [
        /entrevista|interview/i,
        "Great, let's practice. I will be the interviewer. First question: tell me about a project you are proud of, and what your role was.",
      ],
      [/hola|buen[oa]s/i, "Hola, soy Jarvis. ¿En qué te ayudo?"],
    ],
    respuestaGeneral:
      "Todavía estoy en modo de muestra, así que solo sé responder a los ejemplos y mostrar proyectos. Cuando se conecte el modelo podré conversar de cualquier tema.",
  },

  en: {
    volver: "Back to the portfolio",
    presentacion: "Ask me anything, or ask me to show you one of Parwa's projects.",
    estados: {
      lista: "Tap the reactor to talk",
      abriendo: "Allow the microphone…",
      escuchando: "Listening. Pause or tap to finish",
      entendiendo: "Working out what you said…",
      pensando: "Thinking…",
      hablando: "Tap to stop me",
      sinVoz: "I can't listen here. Type below",
    },
    ejemplos: ["Show me the Alberta robot", "Explain what torque is", "Let's practice a job interview"],
    tu: "You",
    campo: "Type your message",
    enviar: "Send",
    leer: "Read aloud",
    nueva: "New conversation",
    verProyecto: "See it in the portfolio",
    muestra: "Sample mode: prewritten replies, no model connected.",
    respuestaMuestra: "Sample reply",
    respuestaProyecto: ({ nombre, rol, fechas }) => `This project by Parwa is called ${nombre}. ${rol}, ${fechas}.`,
    aviso:
      "Jarvis is an AI and can make mistakes. What you type or say is processed by Cloudflare: don't share private information.",
    errores: {
      microfono: "I don't have permission to use the microphone. Allow it in your browser, or type.",
      sinMicrofono: "I couldn't find a microphone to use. Connect one, or type.",
      silencio: "I didn't hear you. Check that the right microphone is selected and try again.",
      voz: "I couldn't process your voice. Try again, or type.",
      rapido: "That was fast. Wait a minute and try again.",
      limite: "You reached today's message limit. Come back tomorrow.",
      agotado: "Jarvis has used all of today's free replies. Come back tomorrow.",
      conexion: "I couldn't connect. Please try again.",
    },
    respuestas: [
      [
        /torque/i,
        "Torque is the force that makes something turn. It depends on how hard you push and how far from the axis you push. That is why a door is easier to open when you push far from the hinges.",
      ],
      [
        /interview/i,
        "Great, let's practice. I will be the interviewer. First question: tell me about a project you are proud of, and what your role was.",
      ],
      [/hello|\bhi\b/i, "Hi, I'm Jarvis. How can I help?"],
    ],
    respuestaGeneral:
      "I'm still in sample mode, so I can only answer the examples and show projects. Once the model is connected I'll be able to talk about anything.",
  },
};

// Palabras que hacen aparecer un proyecto. Las de "claras" bastan solas; las de
// "comunes" solo cuentan si la persona también pide ver algo o habla de Parwa.
const PIDE_VER = /mu[eé]stra|mostrar|ense[ñn]a|proyecto|parwa|show|project/i;
const PALABRAS = {
  robot: { claras: /masaje|neonatal|massage|alberta/i, comunes: /robot/i },
  direccion: { claras: /eco-?\s?marat|kon team/i, comunes: /direcci[oó]n|steering|shell|veh[ií]c/i },
  almacen: { claras: /austral/i, comunes: /almac[eé]n|materiales|warehouse|materials|\bsap\b/i },
  actuador: { claras: /actuador|actuator|nitinol|microbiorob/i, comunes: /blandos|soft robot/i },
};

export function proyectoMencionado(texto) {
  const pideVer = PIDE_VER.test(texto);
  const claves = Object.keys(PALABRAS);
  return (
    claves.find((clave) => PALABRAS[clave].claras.test(texto)) ??
    (pideVer ? claves.find((clave) => PALABRAS[clave].comunes.test(texto)) : undefined)
  );
}
