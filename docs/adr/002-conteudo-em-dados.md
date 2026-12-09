# ADR 002 · Conteúdo em arquivos de dados

- Estado: Aceito
- Data: 2026-12-09

## Contexto

Os sites da confeitaria e da tatuagem já separam conteúdo (`lib/loja.ts`, `lib/catalogo.ts`) do visual, e isso
facilitou reaproveitar o esqueleto.

## Decisão

Cada case fica em `content/projects/<slug>.json` (título, cliente, nicho, stack, screenshots, links, fonte temática).
Textos fixos do site ficam em `content/`. Componentes nunca têm texto de case escrito dentro.

## Consequências

- O builder lê os dados e monta as páginas.
- Só fatos reais entram: sem depoimento, número ou prêmio inventado (regra herdada dos três sites).
