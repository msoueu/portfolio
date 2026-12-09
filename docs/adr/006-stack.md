# ADR 006 · Stack

- Estado: Parcialmente substituído por [008](008-github-pages.md) (hospedagem)
- Data: 2026-12-09

## Contexto

Confeitaria e tatuagem usam Next.js 15 + TypeScript na Cloudflare Workers via OpenNext; a advocacia usa React 19 (CRA)
com three.js na Vercel.

## Decisão

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4, hospedado na Cloudflare Workers via OpenNext, com
worker próprio (`portfolio-fiufiu`). Playwright para screenshots e testes ponta a ponta. GSAP e React Three Fiber só
como imports dinâmicos.

## Consequências

- Reaproveita configs, scripts e o fluxo de deploy que já funcionam nos outros sites.
- Sem D1 nem segredos enquanto o contato for sem backend (ADR 005).
