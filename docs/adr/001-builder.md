# ADR 001 · Builder como padrão principal

- Estado: Aceito
- Data: 2026-12-09

## Contexto

O portfólio vai crescer por etapas: novos cases, novos tipos de campo, novos efeitos. Montar cada página à mão faria
cada etapa mexer em código antigo.

## Decisão

Toda página e todo bloco visual nascem de um builder (`PageBuilder`, `ProjectCardBuilder`, `FormBuilder`,
`TransitionBuilder`) em `lib/builders/`. Cada método acrescenta uma parte e devolve o próprio builder; `build()` entrega
o resultado. Um diretor (`PortfolioDirector`) guarda as receitas prontas, como "home" e "página de case".

## Consequências

- Adicionar um case novo é só um arquivo em `content/projects/`.
- Um recurso novo (efeito, campo) vira um método novo do builder, e páginas antigas podem adotá-lo sem refatoração.
- Custo: uma camada a mais entre dados e componentes, que precisa de tipos bem definidos.
