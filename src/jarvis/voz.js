// Voz con las funciones del propio navegador: no usa ninguna cuenta ni clave.
const Reconocimiento = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const sintesis = window.speechSynthesis;

export const puedeEscuchar = Boolean(Reconocimiento);
export const puedeHablar = Boolean(sintesis);

const REGIONES = { es: ["es-PE", "es-MX", "es-US", "es-419"], en: ["en-GB", "en-US"] };

// Escucha una frase. Llama a alCambiar(texto) mientras oye y a alTerminar(texto, error) una sola vez.
export function escuchar(idioma, alCambiar, alTerminar) {
  const oido = new Reconocimiento();
  let texto = "";
  let error = null;
  oido.lang = REGIONES[idioma][0];
  oido.interimResults = true;
  oido.onresult = (evento) => {
    texto = Array.from(evento.results, (r) => r[0].transcript).join("");
    alCambiar(texto);
  };
  oido.onerror = (evento) => {
    if (evento.error === "not-allowed" || evento.error === "service-not-allowed") error = "microfono";
    else if (evento.error === "no-speech") error = "silencio";
    else if (evento.error !== "aborted") error = "voz";
  };
  oido.onend = () => alTerminar(texto.trim(), error);
  oido.start();
  return oido;
}

function elegirVoz(idioma) {
  const voces = sintesis.getVoices().filter((voz) => voz.lang.startsWith(idioma));
  for (const region of REGIONES[idioma]) {
    const voz = voces.find((v) => v.lang.replace("_", "-") === region);
    if (voz) return voz;
  }
  return voces[0];
}

// Safari solo deja hablar después de un toque: esta frase vacía le da el permiso.
export function prepararVoz() {
  if (puedeHablar) sintesis.speak(new SpeechSynthesisUtterance(""));
}

export function callar() {
  if (puedeHablar) sintesis.cancel();
}

// Lee por frases, porque Chrome corta las lecturas largas.
export function hablar(texto, idioma, alTerminar) {
  callar();
  const frases = texto.split(/(?<=[.!?])\s+|\n+/).filter(Boolean);
  const voz = elegirVoz(idioma);
  frases.forEach((frase, i) => {
    const lectura = new SpeechSynthesisUtterance(frase.trim());
    lectura.lang = voz?.lang ?? REGIONES[idioma][0];
    if (voz) lectura.voice = voz;
    lectura.pitch = 0.9;
    if (i === frases.length - 1) lectura.onend = alTerminar;
    lectura.onerror = alTerminar;
    sintesis.speak(lectura);
  });
}
