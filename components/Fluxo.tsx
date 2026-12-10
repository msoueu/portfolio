import { useId } from 'react';

type Etapa = { nome: string; detalhe: string };

/**
 * Diagrama do fluxo em SVG estático (ideia vista no portfólio do Fernando, refeita no talão): cada etapa é uma via
 * numerada ligada pela caneta. role="img" com title e desc; a mesma informação vem em texto na lista ordenada logo
 * abaixo. Computador: em linha. Celular: empilhado (a outra versão fica display:none, fora da árvore de acessibilidade).
 */
export function Fluxo({ etapas, descricao }: { etapas: Etapa[]; descricao: string }) {
  const id = useId();
  return (
    <div className="mt-8">
      <Desenho etapas={etapas} descricao={descricao} id={`${id}-h`} horizontal className="hidden md:block" />
      <Desenho etapas={etapas} descricao={descricao} id={`${id}-v`} className="mx-auto max-w-80 md:hidden" />
      <ol className="mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
        {etapas.map((e, i) => (
          <li key={e.nome} className="rounded-padrao border border-borda bg-superficie p-4">
            <p className="font-numeros text-pequeno text-texto-suave">ETAPA {String(i + 1).padStart(2, '0')}</p>
            <p className="mt-1 font-bold">{e.nome}</p>
            <p className="mt-1 text-pretty text-texto-suave">{e.detalhe}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Desenho({ etapas, descricao, id, horizontal = false, className }: { etapas: Etapa[]; descricao: string; id: string; horizontal?: boolean; className: string }) {
  const [w, h, gap] = horizontal ? [180, 96, 44] : [260, 72, 36];
  const passo = (horizontal ? w : h) + gap;
  const total = etapas.length * passo - gap;
  const [largura, altura] = horizontal ? [total + 8, h + 8] : [w + 8, total + 8];
  return (
    <svg role="img" aria-labelledby={`${id}-t ${id}-d`} viewBox={`0 0 ${largura} ${altura}`} className={`w-full ${className}`}>
      <title id={`${id}-t`}>Diagrama do fluxo</title>
      <desc id={`${id}-d`}>{descricao}</desc>
      <defs>
        <marker id={`${id}-seta`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-primaria" />
        </marker>
      </defs>
      {etapas.map((e, i) => {
        const x = horizontal ? 4 + i * passo : 4;
        const y = horizontal ? 4 : 4 + i * passo;
        return (
          <g key={e.nome}>
            <rect x={x} y={y} width={w} height={h} rx="2" className="fill-superficie stroke-borda" strokeWidth="2" />
            <text x={x + 14} y={y + 24} className="fill-texto-suave font-numeros" fontSize="13">
              {String(i + 1).padStart(2, '0')}
            </text>
            <text x={x + 14} y={y + (horizontal ? 60 : 52)} className="fill-texto font-impresso" fontSize="20" fontWeight="700">
              {e.nome}
            </text>
            {i < etapas.length - 1 &&
              (horizontal ? (
                <line x1={x + w + 4} y1={y + h / 2} x2={x + passo - 6} y2={y + h / 2} className="stroke-primaria" strokeWidth="3" markerEnd={`url(#${id}-seta)`} />
              ) : (
                <line x1={x + w / 2} y1={y + h + 4} x2={x + w / 2} y2={y + passo - 6} className="stroke-primaria" strokeWidth="3" markerEnd={`url(#${id}-seta)`} />
              ))}
          </g>
        );
      })}
    </svg>
  );
}
