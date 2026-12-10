# ADR 009 · Quatro cores intercaladas

- Estado: Aceito
- Data: 2026-12-10
- Substitui: a paleta azul e vermelha da direção Talão de Pedido (E2-09); o conceito do talão continua

## Contexto

A Emy achou a primeira versão simples demais e pediu as cores rosa, bege, marrom e roxo, intercaladas.

## Decisão

- Papéis: bege é o papel (fundo), marrom é a tinta (texto), roxo é a caneta (ação) e rosa é a 2ª via e o carimbo.
- As seções alternam quatro bandas (`banda-bege`, `banda-rosa`, `banda-marrom`, `banda-roxa`). Cada banda redefine os
  tokens de cor no próprio escopo, então os componentes não mudam de classe.
- O `PageBuilder` recusa duas seções vizinhas com a mesma cor.
- Contraste calculado de todos os pares, nos dois temas e em cada banda: texto corrido ≥ 7:1, texto pequeno ≥ 4,5:1,
  interface ≥ 3:1 (texto 12,24:1 a 15,42:1; botões 8:1 a 13,41:1).

## Consequências

- Roxo vai contra a lista do taste-skill, mas o pedido da cliente vence (regra do impeccable: "the brief wins").
- Cor nova de seção entra como banda nova no `globals.css`, com os contrastes medidos antes.
