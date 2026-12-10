/** Monograma EF no lugar de uma foto (não existe foto aprovada; não inventar). Decorativo: o nome está ao lado. */
export function Monograma({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
      <text x="60" y="73" textAnchor="middle" fill="currentColor" className="font-impresso" fontSize="40" fontWeight="700" letterSpacing="-1">
        EF
      </text>
      <path d="M34 84 Q60 94 86 82" fill="none" stroke="var(--color-destaque)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
