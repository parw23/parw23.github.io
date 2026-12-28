import Contacto from "./components/Contacto.jsx";
import Portada from "./components/Portada.jsx";
import Proyectos from "./components/Proyectos.jsx";
import SobreMi from "./components/SobreMi.jsx";
import { textos } from "./data/portafolio.js";
import { useIdioma } from "./idioma.js";

export default function App() {
  const [idioma, cambiarIdioma] = useIdioma();
  const t = textos[idioma];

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
