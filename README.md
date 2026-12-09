# Portfólio · Emylaine Felix

Portfólio pessoal e vitrine de serviços: sites sob medida com foco em UI/UX.

## Stack

Next.js 15 (App Router), React 19, TypeScript e Tailwind CSS v4, publicado na Cloudflare Workers via OpenNext.
Decisões em [docs/adr](docs/adr/README.md).

## Documentação

- [Contexto e anatomia herdada](docs/CONTEXT.md)
- [Guardrails](docs/GUARDRAILS.md)
- [Gates por etapa](docs/GATES.md)
- [Tasks](docs/TASKS.md)

## Como rodar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

Prévia no ambiente da Cloudflare: `npm run preview`. Publicar: `npm run deploy`.

## Estrutura

```
app/               páginas e estilos globais
content/projects/  um arquivo de dados por case (ADR 002)
lib/builders/      builders e diretor (Etapa 3, ADR 001)
public/            imagens e screenshots tratados
docs/adr/          decisões de arquitetura
```

## Etapas

0. Fundação (esta)
1. Inventário dos cases e screenshots com Playwright
2. Design no Figma
3. Núcleo Builder
4. Contato e venda
5. Polimento UI/UX
6. Efeitos opcionais (SVG, GSAP, three.js)

## Contato

- WhatsApp: [+55 79 8132-1949](https://wa.me/557981321949)
- E-mail: emylainefelixdev@gmail.com
- GitHub: [msoueu](https://github.com/msoueu)
- LinkedIn: [emylaine-felix-dev](https://www.linkedin.com/in/emylaine-felix-dev/)
