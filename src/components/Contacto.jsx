import { contacto, nombre } from "../data/portafolio.js";

export default function Contacto({ t }) {
  const { correo, linkedin, github, cv } = contacto;
  const enlaces = [
    [linkedin, "LinkedIn"],
    [github, "GitHub"],
    [cv, t.cv],
  ].filter(([enlace]) => enlace);
  return (
    <footer id="contacto" className="bg-rosa pt-16 sm:pt-24">
      <div className="contenedor">
        <h2 className="titulo">{t.titulo}</h2>
        <p className="mt-5 max-w-prose text-lg">{t.texto}</p>
        {correo && (
          <a
            href={`mailto:${correo}`}
            className="mt-6 inline-block break-all text-xl font-semibold underline decoration-2 underline-offset-8 hover:decoration-4 sm:text-3xl"
          >
            {correo}
          </a>
        )}
        {enlaces.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {enlaces.map(([enlace, texto]) => (
              <a key={texto} href={enlace} target="_blank" rel="noreferrer" className="boton bg-tinta text-white hover:bg-vino">
                {texto}
              </a>
            ))}
          </div>
        )}
        <p className="mt-16 border-t-2 border-tinta py-6">{nombre}, Lima</p>
      </div>
    </footer>
  );
}
