# ADR 003 · Design primeiro no Figma

- Estado: Aceito
- Data: 2026-12-09

## Decisão

Tokens (cores, tipografia, espaçamento, raios, sombras), wireframes e componentes são definidos no Figma, com o Figma
MCP, taste-skill e impeccable, antes do código. Os tokens viram variáveis do `@theme` do Tailwind v4 em
`app/globals.css`.

## Consequências

- Os tokens atuais de `globals.css` são provisórios até a Etapa 2.
- No máximo 3 famílias tipográficas por tela, contraste WCAG 2.2 AA. A auditoria de fontes é da Emy.
