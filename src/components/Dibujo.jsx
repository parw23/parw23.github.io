// Un dibujo sencillo por proyecto. Se pueden cambiar por fotos más adelante.
const TINTA = "#3a0f22";
const FUERTE = "#d6336c";
const VINO = "#8f1d45";
const SUAVE = "#f3a9bf";

const DIBUJOS = {
  robot: (
    <>
      <path d="M0 240V214C120 196 380 196 500 214V240Z" fill="#fff" />
      <path d="M150 206C150 168 196 158 250 160C310 158 352 170 352 206Z" fill={SUAVE} />
      <circle cx="376" cy="178" r="27" fill={SUAVE} />
      <path d="M150 206C150 176 176 164 214 161V206Z" fill="#fff" />
      <rect x="60" y="0" width="380" height="20" fill={TINTA} />
      <g strokeWidth="13" strokeLinecap="round">
        <path d="M290 30L222 82M290 82L222 134" stroke={VINO} />
        <path d="M222 30L290 82M222 82L290 134" stroke={FUERTE} />
      </g>
      <g fill="#fff" stroke={TINTA} strokeWidth="4">
        <circle cx="222" cy="30" r="6" /><circle cx="290" cy="30" r="6" />
        <circle cx="222" cy="82" r="6" /><circle cx="290" cy="82" r="6" />
        <circle cx="256" cy="56" r="5" /><circle cx="256" cy="108" r="5" />
      </g>
      <rect x="208" y="132" width="96" height="24" rx="12" fill={TINTA} />
    </>
  ),
  direccion: (
    <>
      <path d="M0 206H500V240H0Z" fill="#fff" />
      <path d="M52 188C76 108 164 58 268 58C372 58 436 116 462 188Z" fill={FUERTE} />
      <path d="M52 188C62 156 80 130 104 110C160 150 360 156 446 150Q456 168 462 188Z" fill={VINO} />
      <path d="M190 106C208 82 240 72 276 72C318 72 346 88 362 112Z" fill="#fff" />
      <path d="M286 73L292 109" stroke={FUERTE} strokeWidth="8" />
      <g fill={TINTA}><circle cx="140" cy="184" r="34" /><circle cx="376" cy="184" r="34" /></g>
      <g fill="none" stroke={SUAVE} strokeWidth="4">
        <circle cx="140" cy="184" r="22" /><circle cx="376" cy="184" r="22" />
        <path d="M118 184H162M140 162V206M354 184H398M376 162V206" />
      </g>
    </>
  ),
  almacen: (
    <>
      <path d="M0 206H500V240H0Z" fill="#fff" />
      <path d="M60 206V24M260 206V24M54 112H266M54 202H266" stroke={TINTA} strokeWidth="10" strokeLinecap="round" />
      <rect x="76" y="52" width="66" height="55" rx="4" fill={FUERTE} />
      <rect x="152" y="66" width="86" height="41" rx="4" fill="#fff" />
      <rect x="76" y="140" width="92" height="57" rx="4" fill={VINO} />
      <rect x="180" y="152" width="62" height="45" rx="4" fill={SUAVE} />
      <path d="M109 52V72M195 66V80M122 140V160M211 152V166" stroke={TINTA} strokeWidth="6" />
      <rect x="306" y="44" width="148" height="162" rx="14" fill={TINTA} />
      <rect x="318" y="56" width="124" height="138" rx="6" fill="#fff" />
      <path d="M332 84l8 8 14-16M332 124l8 8 14-16M332 164l8 8 14-16" fill="none" stroke={FUERTE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M368 86H426M368 126H414M368 166H422" stroke={SUAVE} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  actuador: (
    <>
      <path d="M60 0V96" stroke={TINTA} strokeWidth="10" />
      <path d="M60 104C180 92 306 98 380 196" fill="none" stroke={VINO} strokeWidth="72" strokeLinecap="round" />
      <path d="M60 104C180 92 306 98 380 196" fill="none" stroke={FUERTE} strokeWidth="58" strokeLinecap="round" />
      <path d="M60 104C180 92 306 98 380 196" fill="none" stroke={SUAVE} strokeWidth="58" strokeDasharray="8 24" />
      <path d="M44 126C170 118 288 124 352 214" fill="none" stroke="#fff" strokeWidth="5" />
      <rect x="22" y="58" width="66" height="94" rx="12" fill={TINTA} />
    </>
  ),
};

export default function Dibujo({ tipo }) {
  return (
    <svg viewBox="0 0 500 240" className="block w-full bg-rosa" aria-hidden="true">
      {DIBUJOS[tipo]}
    </svg>
  );
}
