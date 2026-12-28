// Lee en voz alta con las voces del propio navegador.
const sintesis = window.speechSynthesis;

export const puedeHablar = Boolean(sintesis);

const REGIONES = { es: ["es-PE", "es-MX", "es-US", "es-419"], en: ["en-GB", "en-US"] };
const COMUNES = {
  es: /\b(el|la|los|las|que|de|un|una|en|es|por|para|tu|te)\b/gi,
  en: /\b(the|a|an|that|of|and|is|to|for|you|your|what|i)\b/gi,
};

// Jarvis puede contestar en un idioma distinto al de la página, por ejemplo en una entrevista.
function idiomaDe(texto, idiomaPagina) {
  const veces = (idioma) => texto.match(COMUNES[idioma])?.length ?? 0;
  const [es, en] = [veces("es"), veces("en")];
  if (es === en) return idiomaPagina;
  return es > en ? "es" : "en";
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
export function hablar(texto, idiomaPagina, alTerminar) {
  callar();
  const idioma = idiomaDe(texto, idiomaPagina);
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
