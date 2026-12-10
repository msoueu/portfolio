# Portfólio · Emylaine Felix

Portfólio pessoal e vitrine de serviços: sites sob medida com foco em UI/UX.

## Stack

Next.js 15 (App Router), React 19, TypeScript e Tailwind CSS v4, exportado como site estático e publicado no GitHub Pages.
Decisões em [docs/adr](docs/adr/README.md).

## Como rodar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

Versão de produção: `npm run build` gera o site estático em `out/`, e `npm run start` serve essa pasta.

## Como publicar (GitHub Pages)

O deploy roda pelo GitHub Actions a cada push na `main`, depois do lint, dos testes e do axe. Para ligar:

1. No GitHub, **Settings > Pages > Build and deployment > Source**: escolha **GitHub Actions**.
2. Em **Settings > Secrets and variables > Actions > Variables**, crie a variável `PAGES_DEPLOY` com o valor `true`.

O site fica em https://msoueu.github.io/portfolio/.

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
- Behance: [emylainsantos](https://www.behance.net/emylainsantos)
