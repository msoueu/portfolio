# ADR 004 · three.js opcional e sob demanda

- Estado: Proposto (decidir na Etapa 6)
- Data: 2026-12-09

## Contexto

O site da advocacia já usa three.js com React Three Fiber e drei, com a estátua carregada sob demanda para não pesar.

## Decisão

Carrosséis e transições em three.js (R3F + drei) só entram na Etapa 6, se aprovados, via `next/dynamic` com
`ssr: false`. SVG e GSAP são a primeira opção para transições; three.js é o reforço.

## Consequências

- Todo efeito tem fallback em CSS e respeita `prefers-reduced-motion`.
- Nenhum efeito pode baixar a nota do Lighthouse abaixo de 90.
