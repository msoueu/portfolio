# ADR 004 · three.js opcional e sob demanda

- Estado: Aceito e implementado em 2026-12-10 (pilha de vias do hero, `components/Pilha3D.tsx`)
- Data: 2026-12-09

## Contexto

O site da advocacia já usa three.js com React Three Fiber e drei, com a estátua carregada sob demanda para não pesar.

## Decisão

Carrosséis e transições em three.js (R3F + drei) só entram na Etapa 6, se aprovados, via `next/dynamic` com
`ssr: false`. SVG e GSAP são a primeira opção para transições; three.js é o reforço.

## Consequências

- Todo efeito tem fallback em CSS e respeita `prefers-reduced-motion`.
- Nenhum efeito pode baixar a nota do Lighthouse abaixo de 90.

## Regra de carregamento (atualização de 2026-12-10)

Depois do estudo das referências (`ai-notes/referencias-README.md`), fica decidido **como** um efeito 3D carrega, se
ele for aprovado na Etapa 6. Nada de 3D é implementado agora.

1. **Só no computador:** carrega apenas com `matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')`.
   Celular e tablet ficam com a versão estática.
2. **Nunca com movimento reduzido:** com `prefers-reduced-motion: reduce` o pacote nem é baixado.
3. **Reserva estática sempre:** a primeira pintura mostra uma imagem ou SVG parado no mesmo espaço (sem salto de
   layout); a cena 3D só substitui a reserva depois de carregar, e um limite de erro volta para ela se o WebGL falhar.
4. **Pacote do npm, sob demanda:** `three` (e R3F/drei, se usados) pelo `npm`, com `import()` dinâmico depois que a
   página fica ociosa. **Sem CDN**: o pacote sai do mesmo domínio, o que mantém a CSP e não depende de terceiro.
5. **Contraste intocado:** a cena nunca fica atrás de texto. Texto sobre ela mantém 7:1 e 4,5:1 medidos contra o pior
   quadro da cena; na dúvida, a cena fica ao lado do texto, nunca embaixo.
6. **Nenhuma informação só na cena** (guardrail 9) e **nada que pisque** mais de 3 vezes por segundo.
7. **Orçamento:** a cena não pode baixar o Lighthouse do celular (que nem a carrega) e o do computador fica ≥ 90 em
   desempenho; o pacote 3D carregado depois da interação não entra no LCP.

## Implementação (2026-12-10)

- **Efeito:** as três vias atrás da folha do hero viram uma pilha em three.js (planos com MeshBasicMaterial, sem luz
  nem sombra calculada), que inclina leve com o ponteiro e desce um pouco com a rolagem.
- **Carregamento:** `three` do npm por `import()` em `requestIdleCallback` (ou 1,2 s no Safari); fica fora do First
  Load JS (124 kB compartilhado). Só com `(min-width: 1024px) and (hover: hover) and (pointer: fine)`, sem movimento
  reduzido e com WebGL.
- **Reserva:** a pilha em DOM continua no HTML; some só quando a cena está pronta e volta se o contexto WebGL se perder.
- **Saúde:** canvas `aria-hidden`, `tabindex=-1`, ao lado do h1 (teste confere); pausa com a aba oculta ou fora da tela;
  geometrias, materiais e renderer descartados ao desmontar; sem WebGL não há erro no console (teste).
- **Medido:** Lighthouse do build exportado, computador 100/100/100/100 e celular 96/100/100/100.
