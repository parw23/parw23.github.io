// Lista de dos columnas: un texto y su fecha.
export default function Lista({ filas, className = "" }) {
  return (
    <ul className={className}>
      {filas.map(([texto, fecha]) => (
        <li key={texto} className="flex break-inside-avoid justify-between gap-6 border-b border-tinta/25 py-3">
          <span>{texto}</span>
          <span className="shrink-0">{fecha}</span>
        </li>
      ))}
    </ul>
  );
}
