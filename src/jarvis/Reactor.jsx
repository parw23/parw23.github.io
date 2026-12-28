// Reactor de Jarvis: diez bobinas alrededor de un núcleo, como un estator.
const BOBINAS = Array.from({ length: 10 }, (_, i) => i * 36);
const MARCAS = Array.from({ length: 60 }, (_, i) => i * 6);

export default function Reactor({ estado }) {
  return (
    <svg viewBox="-200 -200 400 400" className="reactor block w-full" data-estado={estado} aria-hidden="true">
      <defs>
        <radialGradient id="nucleo">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#f9cdd9" />
          <stop offset="1" stopColor="#d6336c" />
        </radialGradient>
        <radialGradient id="brillo">
          <stop offset="0.3" stopColor="#d6336c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d6336c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="198" fill="url(#brillo)" className="brillo" />
      <g className="marcas" stroke="#f9cdd9" strokeWidth="2">
        {MARCAS.map((giro) => (
          <line key={giro} y1="-184" y2={giro % 30 ? -176 : -166} transform={`rotate(${giro})`} />
        ))}
      </g>
      <circle r="156" fill="#260814" stroke="#8f1d45" strokeWidth="6" />
      <g className="bobinas">
        {BOBINAS.map((giro) => (
          <g key={giro} transform={`rotate(${giro})`}>
            <path d="M-34 -143 L34 -143 L23 -96 L-23 -96 Z" fill="#8f1d45" />
            <path d="M-34 -143 L34 -143 L32 -135 L-32 -135 Z" fill="#f9cdd9" />
            <path d="M-25 -124 H25 M-22 -112 H22" stroke="#d6336c" strokeWidth="5" />
          </g>
        ))}
      </g>
      <circle r="84" fill="#3a0f22" stroke="#f9cdd9" strokeWidth="4" />
      <circle r="70" fill="none" stroke="#d6336c" strokeWidth="5" strokeDasharray="34 10" className="anillo" />
      <circle r="52" fill="url(#nucleo)" className="nucleo" />
    </svg>
  );
}
