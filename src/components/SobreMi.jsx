import { herramientas } from "../data/portafolio.js";
import Lista from "./Lista.jsx";

export default function SobreMi({ t, idioma }) {
  const [idiomasTitulo, idiomas] = t.idiomas;
  const grupos = [...herramientas.map((h) => [h[idioma], h.lista]), [idiomasTitulo, idiomas]];
  return (
    <section id="sobre-mi" className="bg-vino py-16 text-white sm:py-24">
      <div className="contenedor grid gap-x-16 gap-y-12 md:grid-cols-2">
        <div>
          <h2 className="titulo">{t.titulo}</h2>
          <div className="mt-6 max-w-prose space-y-4 text-lg">
            {t.parrafos.map((parrafo) => (
              <p key={parrafo}>{parrafo}</p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-2xl font-extrabold">{t.herramientasTitulo}</h3>
          <dl className="mt-4 space-y-3">
            {grupos.map(([grupo, lista]) => (
              <div key={grupo}>
                <dt className="font-semibold text-rosa">{grupo}</dt>
                <dd className="text-lg">{lista}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl font-extrabold">{t.becasTitulo}</h3>
          <Lista filas={t.becas} className="mt-3 text-lg [&_li]:border-white/35" />
        </div>
      </div>
    </section>
  );
}
