// Picote entre as vias do talão: fileira de furos, só decoração.
export function Picote({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-3 bg-[radial-gradient(circle,var(--color-fundo)_3px,transparent_3.5px)] bg-[length:14px_12px] bg-repeat-x ${className}`}
    />
  );
}
