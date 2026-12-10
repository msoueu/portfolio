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

## Fontes (2026-12-10)

As fontes saem do próprio repositório (`app/fonts/`, `next/font/local`), não do `next/font/google`.

- **Por quê:** no CI o Google Fonts passou a responder URLs no formato `fonts.gstatic.com/l/font?kit=…&skey=…`, e o
  Turbopack do Next 15.5 não resolve o `&` na query ("next/font/google queries have exactly one entry"): o build
  quebrava de forma intermitente (vercel/next.js#81697). Além disso, o build dependia da rede e do Google.
- **Como:** WOFF2 cortados dos arquivos oficiais do repositório google/fonts (OFL, licenças ao lado de cada arquivo),
  só latin + latin-ext (acentos do pt-BR), nos pesos usados: Schibsted Grotesk variável 400–700, Martian Mono 400,
  Reenie Beanie 400 e as fontes dos cases (EB Garamond 500, Fredoka 600, Archivo Black 400). Mesmas variáveis
  `--fonte-*`, `display: swap`, preload só na Schibsted, fallback ajustado (CLS ~0).
- **Regra:** o ESLint proíbe `next/font/google` (`no-restricted-imports`).
