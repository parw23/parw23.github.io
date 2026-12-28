import { fotos } from "../data/portafolio.js";
import Dibujo from "./Dibujo.jsx";
import Lista from "./Lista.jsx";

function Proyecto({ dibujo, nombre, rol, fechas, detalle }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-palido">
      {fotos[dibujo] ? (
        <img src={fotos[dibujo]} alt={nombre} className="aspect-[25/12] w-full object-cover" />
      ) : (
        <Dibujo tipo={dibujo} />
      )}
      <div className="p-6 sm:p-8">
        <h3 className="font-display text-3xl font-extrabold leading-tight">{nombre}</h3>
        <p className="mt-2 font-semibold text-vino">{rol}</p>
        <p>{fechas}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-rosa-fuerte">
          {detalle.map((punto) => (
            <li key={punto}>{punto}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Proyectos({ t }) {
  return (
    <section id="proyectos" className="bg-white py-16 sm:py-24">
      <div className="contenedor">
        <h2 className="titulo">{t.titulo}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {t.lista.map((proyecto) => (
            <Proyecto key={proyecto.dibujo} {...proyecto} />
          ))}
        </div>
        <h3 className="mt-16 font-display text-3xl font-extrabold">{t.cursosTitulo}</h3>
        <Lista filas={t.cursos} className="mt-5 gap-x-12 md:columns-2" />
      </div>
    </section>
  );
}
