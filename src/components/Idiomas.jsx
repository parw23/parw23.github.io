export default function Idiomas({ idioma, cambiarIdioma, className = "" }) {
  return (
    <div role="group" aria-label="Idioma / Language" className={`flex rounded-full bg-white p-1 text-tinta ${className}`}>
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
  );
}
