import { useEffect, useState } from "react";

const IDIOMAS = ["es", "en"];

// Usa el idioma que la persona eligió antes o, si no eligió, el de su navegador.
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem("idioma");
    if (IDIOMAS.includes(guardado)) return guardado;
  } catch {
    // Sin almacenamiento disponible: se usa el idioma del navegador.
  }
  return navigator.language.startsWith("es") ? "es" : "en";
}

export function useIdioma() {
  const [idioma, setIdioma] = useState(idiomaInicial);

  useEffect(() => {
    document.documentElement.lang = idioma;
  }, [idioma]);

  function cambiarIdioma(nuevo) {
    setIdioma(nuevo);
    try {
      localStorage.setItem("idioma", nuevo);
    } catch {
      // El cambio funciona igual, solo que no se recuerda.
    }
  }

  return [idioma, cambiarIdioma];
}
