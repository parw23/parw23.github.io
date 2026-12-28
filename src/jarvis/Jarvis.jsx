import { useEffect, useRef, useState } from "react";
import Dibujo from "../components/Dibujo.jsx";
import Idiomas from "../components/Idiomas.jsx";
import { proyectoMencionado, textos } from "../data/jarvis.js";
import { fotos, nombre, textos as portafolio } from "../data/portafolio.js";
import { useIdioma } from "../idioma.js";
import { modoMuestra, responder, transcribir } from "./cerebro.js";
import { grabar, hayMicrofono } from "./oido.js";
import Reactor from "./Reactor.jsx";
import { callar, hablar, prepararVoz, puedeHablar } from "./voz.js";

const PORTAFOLIO = "../";
const puedeEscuchar = hayMicrofono && !modoMuestra;

function Proyecto({ clave, idioma, enlace }) {
  const proyecto = portafolio[idioma].proyectos.lista.find((p) => p.dibujo === clave);
  return (
    <article className="mt-3 overflow-hidden rounded-3xl bg-palido text-tinta">
      {fotos[clave] ? (
        <img src={PORTAFOLIO + fotos[clave]} alt="" className="aspect-[25/12] w-full object-cover" />
      ) : (
        <Dibujo tipo={clave} />
      )}
      <div className="p-5">
        <h2 className="font-display text-2xl font-extrabold leading-tight">{proyecto.nombre}</h2>
        <p className="mt-1 font-semibold text-vino">{proyecto.rol}</p>
        <p>{proyecto.fechas}</p>
        <a href={`${PORTAFOLIO}#proyectos`} className="enlace font-semibold underline">
          {enlace}
        </a>
      </div>
    </article>
  );
}

function Mensaje({ mensaje, idioma, t }) {
  const esJarvis = mensaje.role === "assistant";
  return (
    <li className={esJarvis ? "mr-6 sm:mr-12" : "ml-auto w-fit max-w-[85%] rounded-3xl bg-vino px-5 py-3"}>
      <span className={esJarvis ? "font-semibold text-rosa" : "sr-only"}>{esJarvis ? "Jarvis" : t.tu}</span>
      <p className="whitespace-pre-line break-words text-lg">{mensaje.content}</p>
      {mensaje.proyecto && <Proyecto clave={mensaje.proyecto} idioma={idioma} enlace={t.verProyecto} />}
      {esJarvis && modoMuestra && <p className="mt-1 text-sm text-rosa">{t.respuestaMuestra}</p>}
    </li>
  );
}

export default function Jarvis() {
  const [idioma, cambiarIdioma] = useIdioma();
  const [estado, setEstado] = useState("lista");
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");
  const [error, setError] = useState(null);
  const [leer, setLeer] = useState(false);
  const grabacion = useRef(null);
  const reactor = useRef(null);
  const conversacion = useRef(0); // Cambia al empezar otra: así se ignoran respuestas atrasadas.
  const lista = useRef(null);
  const t = textos[idioma];
  const ocupado = estado !== "lista" && estado !== "hablando";

  useEffect(() => {
    // Deja a la vista el comienzo del último mensaje, aunque la respuesta sea larga.
    const ultimo = lista.current.querySelector("li:last-child");
    lista.current.scrollTop = ultimo ? ultimo.offsetTop : 0;
  }, [mensajes]);

  useEffect(
    () => () => {
      grabacion.current?.cancelar();
      callar();
    },
    [],
  );

  async function enviar(contenido, enVozAlta = leer) {
    const pregunta = contenido.trim();
    if (!pregunta || estado === "pensando") return;
    const actual = conversacion.current;
    const historial = [...mensajes, { role: "user", content: pregunta }];
    callar();
    if (enVozAlta) prepararVoz();
    setMensajes(historial);
    setTexto("");
    setError(null);
    setEstado("pensando");
    try {
      const content = await responder(historial, idioma);
      if (actual !== conversacion.current) return;
      setMensajes([...historial, { role: "assistant", content, proyecto: proyectoMencionado(pregunta) }]);
      if (enVozAlta && puedeHablar) {
        setEstado("hablando");
        hablar(content, idioma, () => setEstado((e) => (e === "hablando" ? "lista" : e)));
      } else {
        setEstado("lista");
      }
    } catch (fallo) {
      if (actual !== conversacion.current) return;
      setMensajes(mensajes);
      setTexto(pregunta);
      setError(fallo.message);
      setEstado("lista");
    }
  }

  async function tocarReactor() {
    if (estado === "escuchando") return grabacion.current.terminar();
    if (estado === "hablando") {
      callar();
      return setEstado("lista");
    }
    prepararVoz();
    setLeer(true);
    setError(null);
    setEstado("abriendo");
    const actual = conversacion.current;
    grabacion.current = grabar((nivel) => {
      if (actual !== conversacion.current) return;
      setEstado((e) => (e === "abriendo" ? "escuchando" : e));
      // El núcleo crece con la voz, para que se note que sí está oyendo.
      reactor.current.style.setProperty("--nivel", nivel);
    });
    try {
      const audio = await grabacion.current.audio;
      if (actual !== conversacion.current) return;
      setEstado("entendiendo");
      const dicho = await transcribir(audio, idioma);
      if (actual !== conversacion.current) return;
      await enviar(dicho, true);
    } catch (fallo) {
      if (actual !== conversacion.current) return;
      setError(fallo.message in t.errores ? fallo.message : "voz");
      setEstado("lista");
    }
  }

  function detenerTodo() {
    conversacion.current += 1;
    grabacion.current?.cancelar();
    callar();
    setTexto("");
    setError(null);
    setEstado("lista");
  }

  function empezarOtra() {
    detenerTodo();
    setMensajes([]);
  }

  function elegirIdioma(nuevo) {
    if (ocupado || estado === "hablando") detenerTodo();
    cambiarIdioma(nuevo);
  }

  function cambiarLectura(evento) {
    setLeer(evento.target.checked);
    if (!evento.target.checked && estado === "hablando") {
      callar();
      setEstado("lista");
    }
  }

  return (
    <div className="flex h-dvh flex-col bg-tinta text-white">
      <header className="contenedor flex items-center justify-between gap-4 py-3">
        <a href={PORTAFOLIO} aria-label={t.volver} className="enlace font-display text-xl font-extrabold">
          {nombre}
        </a>
        <Idiomas idioma={idioma} cambiarIdioma={elegirIdioma} />
      </header>

      <main className="contenedor grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-x-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:grid-rows-1">
        <section className="flex items-center gap-5 pb-4 md:flex-col md:justify-center md:pb-10 md:text-center">
          <button
            ref={reactor}
            type="button"
            onClick={tocarReactor}
            disabled={!puedeEscuchar || (ocupado && estado !== "escuchando")}
            aria-label={puedeEscuchar ? t.estados[estado] : t.estados.sinVoz}
            className="w-24 shrink-0 cursor-pointer rounded-full disabled:cursor-default sm:w-36 md:w-[min(24rem,52vh,100%)]"
          >
            <Reactor estado={estado} />
          </button>
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-none md:text-6xl">Jarvis</h1>
            <p role="status" className="mt-2 text-lg text-rosa">
              {puedeEscuchar || estado !== "lista" ? t.estados[estado] : t.estados.sinVoz}
            </p>
          </div>
        </section>

        <section className="flex min-h-0 flex-col pb-4 md:pb-6">
          {modoMuestra && <p className="mb-3 rounded-2xl bg-rosa px-4 py-2 font-semibold text-tinta">{t.muestra}</p>}
          <div ref={lista} role="log" tabIndex={0} aria-label="Jarvis" className="relative min-h-0 flex-1 overflow-y-auto pr-2">
            <div className="flex min-h-full flex-col justify-end gap-5 py-3">
              {mensajes.length === 0 ? (
                <>
                  <p className="font-display text-2xl font-bold leading-tight sm:text-3xl">{t.presentacion}</p>
                  <div className="flex flex-col items-start gap-2">
                    {t.ejemplos.map((ejemplo) => (
                      <button
                        key={ejemplo}
                        type="button"
                        disabled={ocupado}
                        onClick={() => enviar(ejemplo)}
                        className="boton cursor-pointer border-2 border-rosa py-2 text-left hover:bg-rosa hover:text-tinta"
                      >
                        {ejemplo}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <ul className="space-y-5">
                  {mensajes.map((mensaje, i) => (
                    <Mensaje key={i} mensaje={mensaje} idioma={idioma} t={t} />
                  ))}
                </ul>
              )}
            </div>
          </div>
          {error && (
            <p role="alert" className="mt-2 font-semibold text-rosa">
              {t.errores[error] ?? t.errores.conexion}
            </p>
          )}
          <form
            onSubmit={(evento) => {
              evento.preventDefault();
              if (!ocupado) enviar(texto);
            }}
            className="mt-3 flex gap-2 rounded-full bg-white p-1.5 text-tinta"
          >
            <input
              id="mensaje"
              value={texto}
              onChange={(evento) => setTexto(evento.target.value)}
              readOnly={ocupado}
              maxLength={600}
              autoComplete="off"
              aria-label={t.campo}
              placeholder={t.campo}
              className="min-w-0 flex-1 rounded-full px-4 text-lg placeholder:text-tinta/70"
            />
            <button
              type="submit"
              disabled={ocupado || !texto.trim()}
              className="boton cursor-pointer bg-rosa-fuerte text-white hover:bg-vino disabled:cursor-default disabled:bg-tinta/60"
            >
              {t.enviar}
            </button>
          </form>
          <div className="mt-2 flex flex-wrap items-center gap-x-6">
            {puedeHablar && (
              <label className="flex min-h-11 cursor-pointer items-center gap-2">
                <input type="checkbox" checked={leer} onChange={cambiarLectura} className="size-5 accent-rosa-fuerte" />
                {t.leer}
              </label>
            )}
            {mensajes.length > 0 && (
              <button type="button" onClick={empezarOtra} className="enlace cursor-pointer underline">
                {t.nueva}
              </button>
            )}
          </div>
          <p className="text-sm text-rosa">{t.aviso}</p>
        </section>
      </main>
    </div>
  );
}
