// Carimbo Não É Botão: marca estado (entregue, rascunho), nunca ação. Tem nome acessível porque carrega informação.
export function Carimbo({ texto, ano }: { texto: string; ano?: number }) {
  const data = ano ? new Intl.DateTimeFormat('pt-BR', { year: 'numeric' }).format(new Date(ano, 6, 1)) : '';
  return (
    <svg role="img" aria-label={data ? `${texto} em ${data}` : texto} viewBox="0 0 132 52" className="h-13 w-33 shrink-0 -rotate-6 text-destaque">
      <rect x="2" y="2" width="128" height="48" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <rect x="7" y="7" width="118" height="38" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="66" y={data ? 25 : 31} textAnchor="middle" fill="currentColor" className="font-numeros" fontSize="13" letterSpacing="2">
        {texto.toUpperCase()}
      </text>
      {data && (
        <text x="66" y="40" textAnchor="middle" fill="currentColor" className="font-numeros" fontSize="10">
          {data}
        </text>
      )}
    </svg>
  );
}
