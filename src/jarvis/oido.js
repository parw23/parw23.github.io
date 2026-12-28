// Graba lo que dice la persona. La transcripción la hace el servidor, así que
// funciona igual en todos los navegadores.
const FRECUENCIA = 16000; // La que usa el modelo de transcripción.
const MAX_GRABACION = 30000;
const ESPERA_INICIAL = 10000; // Tiempo para empezar a hablar.
const PAUSA_FINAL = 2500; // Silencio que indica que ya terminó.
const VOLUMEN_MINIMO = 0.008;

export const hayMicrofono = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

function volumen(analizador, muestras) {
  analizador.getFloatTimeDomainData(muestras);
  return Math.sqrt(muestras.reduce((suma, m) => suma + m * m, 0) / muestras.length);
}

// Convierte la grabación a WAV mono de 16 bits.
async function aWav(grabacion, contexto) {
  const audio = await contexto.decodeAudioData(await grabacion.arrayBuffer());
  const largo = Math.min(Math.ceil(audio.duration * FRECUENCIA), (MAX_GRABACION / 1000) * FRECUENCIA);
  const mezcla = new OfflineAudioContext(1, largo, FRECUENCIA);
  const fuente = mezcla.createBufferSource();
  fuente.buffer = audio;
  fuente.connect(mezcla.destination);
  fuente.start();
  const muestras = (await mezcla.startRendering()).getChannelData(0);

  const wav = new DataView(new ArrayBuffer(44 + largo * 2));
  const escribir = (lugar, texto) => [...texto].forEach((letra, i) => wav.setUint8(lugar + i, letra.charCodeAt(0)));
  escribir(0, "RIFF");
  wav.setUint32(4, 36 + largo * 2, true);
  escribir(8, "WAVEfmt ");
  wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true);
  wav.setUint16(22, 1, true);
  wav.setUint32(24, FRECUENCIA, true);
  wav.setUint32(28, FRECUENCIA * 2, true);
  wav.setUint16(32, 2, true);
  wav.setUint16(34, 16, true);
  escribir(36, "data");
  wav.setUint32(40, largo * 2, true);
  muestras.forEach((m, i) => wav.setInt16(44 + i * 2, Math.max(-1, Math.min(1, m)) * 32767, true));
  return new Blob([wav], { type: "audio/wav" });
}

// Empieza a grabar. Devuelve { terminar, cancelar, audio }: `audio` es una promesa con el
// WAV, o null si se canceló. Termina sola después de una pausa. Los errores llevan una
// clave de textos.errores. alOir(nivel) recibe el volumen, de 0 a 1.
export function grabar(alOir) {
  // Se crea aquí, durante el toque, porque Safari no lo permite después.
  const contexto = new AudioContext();
  let cancelada = false;
  let detener = () => {};

  async function empezar() {
    let microfono;
    try {
      microfono = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (fallo) {
      throw new Error(fallo.name === "NotAllowedError" ? "microfono" : "sinMicrofono");
    }
    try {
      if (cancelada) return null;
      await contexto.resume();
      const analizador = contexto.createAnalyser();
      contexto.createMediaStreamSource(microfono).connect(analizador);
      const muestras = new Float32Array(analizador.fftSize);
      const grabadora = new MediaRecorder(microfono);
      const partes = [];
      grabadora.ondataavailable = (evento) => partes.push(evento.data);
      const fin = new Promise((listo) => (grabadora.onstop = listo));

      const inicio = performance.now();
      let ruido = Infinity;
      let ultimaVoz = null;
      let tocoParaTerminar = false;
      const vigilar = setInterval(() => {
        const ahora = performance.now();
        const nivel = volumen(analizador, muestras);
        // El ruido de fondo es lo más bajo que se oye; la voz lo supera con claridad.
        ruido = Math.min(ruido * 1.005, Math.max(nivel, 0.001));
        if (nivel > Math.max(VOLUMEN_MINIMO, ruido * 3)) ultimaVoz = ahora;
        alOir(Math.min(1, nivel * 8));
        const callado = ultimaVoz ? ahora - ultimaVoz > PAUSA_FINAL : ahora - inicio > ESPERA_INICIAL;
        if (callado || ahora - inicio > MAX_GRABACION) detener();
      }, 50);
      detener = (porToque) => {
        if (grabadora.state === "inactive") return;
        tocoParaTerminar = Boolean(porToque);
        clearInterval(vigilar);
        grabadora.stop();
      };
      grabadora.start();
      alOir(0);
      await fin;
      clearInterval(vigilar);

      if (cancelada) return null;
      // Si la persona tocó para terminar, se transcribe aunque su voz sea muy baja.
      if (!ultimaVoz && !tocoParaTerminar) throw new Error("silencio");
      return await aWav(new Blob(partes, { type: grabadora.mimeType }), contexto);
    } finally {
      microfono.getTracks().forEach((pista) => pista.stop());
    }
  }

  const audio = empezar().finally(() => contexto.close());
  return {
    audio,
    terminar: () => detener(true),
    cancelar: () => {
      cancelada = true;
      detener();
    },
  };
}
