import { useEffect, useState } from "react";
import Contacto from "./components/Contacto.jsx";
import Portada from "./components/Portada.jsx";
import Proyectos from "./components/Proyectos.jsx";
import SobreMi from "./components/SobreMi.jsx";
import { textos } from "./data/portafolio.js";

// Usa el idioma que la persona eligió antes o, si no eligió, el de su navegador.
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem("idioma");
    if (guardado in textos) return guardado;
  } catch {
    // Sin almacenamiento disponible: se usa el idioma del navegador.
  }
  return navigator.language.startsWith("es") ? "es" : "en";
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const t = textos[idioma];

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

  return (
    <>
      <Portada t={t} idioma={idioma} cambiarIdioma={cambiarIdioma} />
      <main>
        <Proyectos t={t.proyectos} />
        <SobreMi t={t.sobreMi} idioma={idioma} />
      </main>
      <Contacto t={t.contacto} />
    </>
  );
}
