import { useState } from "react";

// Mecanismo de tijera de la portada. El control cambia el ángulo de las barras
// y las posiciones se calculan con seno y coseno, como en el mecanismo real.
const LARGO = 262;
const ETAPAS = 4;
const BASE_X = 90;
const BASE_Y = 520;

export default function Tijera({ etiqueta }) {
  const [angulo, setAngulo] = useState(23);
  const rad = (angulo * Math.PI) / 180;
  const ancho = LARGO * Math.cos(rad);
  const alto = LARGO * Math.sin(rad);
  const y = (etapa) => BASE_Y - etapa * alto;
  const derecha = BASE_X + ancho;
  const etapas = Array.from({ length: ETAPAS }, (_, i) => i);
  const nodos = Array.from({ length: ETAPAS + 1 }, (_, i) => i);
  const techo = y(ETAPAS) - 24;

  return (
    <div className="mx-auto w-full max-w-md">
      <svg viewBox="0 0 440 548" className="block w-full" aria-hidden="true">
        <g strokeLinecap="round">
          {etapas.map((i) => (
            <g key={i}>
              <line x1={derecha} y1={y(i)} x2={BASE_X} y2={y(i + 1)} stroke="#8f1d45" strokeWidth="22" />
              <line x1={derecha} y1={y(i) - 4} x2={BASE_X} y2={y(i + 1) - 4} stroke="#b03a62" strokeWidth="4" />
            </g>
          ))}
          {etapas.map((i) => (
            <g key={i}>
              <line x1={BASE_X} y1={y(i)} x2={derecha} y2={y(i + 1)} stroke="#d6336c" strokeWidth="22" />
              <line x1={BASE_X} y1={y(i) - 4} x2={derecha} y2={y(i + 1) - 4} stroke="#ef7fa5" strokeWidth="4" />
            </g>
          ))}
        </g>
        {nodos.map((i) => (
          <g key={i} fill="#fff" stroke="#3a0f22" strokeWidth="5">
            <circle cx={BASE_X} cy={y(i)} r="9" />
            <circle cx={derecha} cy={y(i)} r="9" />
            {i < ETAPAS && <circle cx={(BASE_X + derecha) / 2} cy={y(i + 0.5)} r="7" />}
          </g>
        ))}
        <rect x="116" y={techo - 34} width="208" height="36" rx="18" fill="#fff" />
        <rect x="116" y={techo - 16} width="208" height="18" rx="9" fill="#f3a9bf" />
        <rect x="52" y={techo} width="336" height="16" rx="8" fill="#3a0f22" />
        <rect x="52" y={BASE_Y + 11} width="336" height="17" fill="#3a0f22" />
      </svg>
      <div className="rounded-t-3xl bg-tinta px-7 pb-6 pt-4 text-white">
        <label htmlFor="angulo" className="block font-semibold">
          {etiqueta}
        </label>
        <input
          id="angulo"
          type="range"
          min="7"
          max="25"
          step="0.25"
          value={angulo}
          onChange={(e) => setAngulo(Number(e.target.value))}
          aria-valuetext={`${Math.round(angulo)}°`}
          className="h-11 w-full cursor-pointer accent-rosa-fuerte"
        />
      </div>
    </div>
  );
}
