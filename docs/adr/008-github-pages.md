# ADR 008 · Hospedagem no GitHub Pages

- Estado: Aceito
- Data: 2026-12-09
- Substitui: a parte de hospedagem do [ADR 006](006-stack.md)

## Contexto

O repositório `msoueu/portfolio` é público, e a Emy quer publicar o portfólio no GitHub Pages, que é grátis para
repositório público. O portfólio não tem backend (ADR 005), então não precisa de Worker, D1 nem segredos.

## Decisão

- Next.js com `output: 'export'`: o build gera um site 100% estático em `out/`.
- `basePath` e `assetPrefix` vêm de `NEXT_PUBLIC_BASE_PATH`: `/portfolio` no Pages, vazio no computador e nos testes.
- `images: { unoptimized: true }` (o Pages não otimiza imagens; os screenshots já saem em AVIF/WebP) e
  `trailingSlash: true` (cada rota vira `pasta/index.html`, que o Pages serve sem configuração).
- `public/.nojekyll`, para o Pages não esconder a pasta `_next/`.
- Deploy pelo GitHub Actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`), só em push na `main` depois
  dos jobs `validar` e `e2e`, e desligado até a E5-07 pela variável de repositório `PAGES_DEPLOY`.
- Saem `@opennextjs/cloudflare`, `wrangler`, `open-next.config.ts` e `wrangler.jsonc`.

## Consequências

- Sem rotas de servidor, middleware, `headers()` nem renderização sob demanda: tudo precisa ser gerado no build.
- O Pages não deixa configurar cabeçalhos HTTP. A CSP vai por `<meta http-equiv>` no `layout.tsx`
  (`base-uri 'self'; object-src 'none'; form-action 'none'`) e o Referrer-Policy por `<meta name="referrer">`.
  **Limitações aceitas:** `frame-ancestors` não vale em `<meta>` (o site pode ser embutido em iframe), e HSTS,
  `X-Frame-Options`, `X-Content-Type-Options` e `Permissions-Policy` ficam por conta do Pages (que já força HTTPS).
- Com `basePath`, caminhos de `public/` usados fora de `next/link` e `next/image` precisam do prefixo
  `NEXT_PUBLIC_BASE_PATH`.
- Os testes e2e e o axe rodam contra o `out/` servido estático (`npm run start` = `serve out`), como no Pages.
