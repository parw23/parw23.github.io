import { nombre } from "../data/portafolio.js";
import Tijera from "./Tijera.jsx";

export default function Portada({ t, idioma, cambiarIdioma }) {
  const { portada, menu } = t;
  return (
    <header id="inicio" className="bg-rosa">
      <nav aria-label="Menu" className="contenedor flex flex-wrap items-center justify-between gap-x-6 py-4">
        <a href="#inicio" className="enlace font-display text-xl font-extrabold">
          {nombre}
        </a>
        <div role="group" aria-label="Idioma / Language" className="flex rounded-full bg-white p-1 sm:order-last">
          {["es", "en"].map((codigo) => (
            <button
              key={codigo}
              type="button"
              lang={codigo}
              aria-pressed={idioma === codigo}
              aria-label={codigo === "es" ? "Español" : "English"}
              onClick={() => cambiarIdioma(codigo)}
              className={`h-11 min-w-11 cursor-pointer rounded-full px-3 font-semibold ${
                idioma === codigo ? "bg-tinta text-white" : "hover:underline"
              }`}
            >
              {codigo.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex w-full gap-6 sm:ml-auto sm:w-auto sm:gap-8">
          <a href="#proyectos" className="enlace">{menu.proyectos}</a>
          <a href="#sobre-mi" className="enlace">{menu.sobreMi}</a>
          <a href="#contacto" className="enlace">{menu.contacto}</a>
        </div>
      </nav>
      <div className="contenedor grid items-end gap-x-10 gap-y-6 md:grid-cols-[1.25fr_1fr]">
        <div className="py-8 md:self-center md:py-16">
          <h1 className="font-display text-[clamp(3.75rem,10vw,8.5rem)] font-extrabold leading-[0.9] tracking-tight">
            {nombre}
          </h1>
          <p className="mt-6 font-display text-2xl font-bold leading-tight sm:text-3xl">{portada.titulo}</p>
          <p className="mt-3 max-w-lg text-lg">{portada.presentacion}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#proyectos" className="boton bg-tinta text-white hover:bg-vino">{portada.boton}</a>
            <a href="#contacto" className="boton border-2 border-tinta hover:bg-tinta hover:text-white">
              {portada.botonContacto}
            </a>
          </div>
        </div>
        <Tijera etiqueta={portada.mecanismo} />
      </div>
    </header>
  );
}
