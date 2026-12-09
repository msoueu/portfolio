# ADR 007 · Conteúdo de IA fora do git

- Estado: Aceito
- Data: 2026-12-09

## Contexto

Os outros projetos têm `.claude/`, `.impeccable/`, `.taste-skill/` e prompts soltos (`PROMPT_*.md`, `prompt master.txt`)
na pasta. Parte disso entrou no git por engano na confeitaria.

## Decisão

O `.gitignore` bloqueia desde o primeiro commit: pastas de ferramentas de IA (`.claude/`, `.impeccable/`,
`.taste-skill/`, `.cursor/` e afins), arquivos de instrução (`CLAUDE.md`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`),
prompts (`PROMPT*.md`, `prompt*.txt`, `*.prompt.md`, `prompts/`, `ai-notes/`), o briefing `portfolio-base.txt` e os
arquivos de contexto que as sessões de IA usam para planejar (`docs/CONTEXT.md`, `docs/GUARDRAILS.md`, `docs/GATES.md`,
`docs/TASKS.md`). Os ADRs continuam versionados.

Commits não levam linha `Co-Authored-By` de IA: o histórico mostra só a autora.

## Consequências

- O repositório público mostra só o código e o conteúdo do site.
- Os quatro arquivos de contexto foram tirados de todo o histórico em 2026-12-09, e o CI reprova se voltarem.
- Antes de cada commit, conferir com `git status` que nada de IA escapou.
