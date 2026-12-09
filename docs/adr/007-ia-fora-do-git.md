# ADR 007 · Conteúdo de IA fora do git

- Estado: Aceito
- Data: 2026-12-09

## Contexto

Os outros projetos têm `.claude/`, `.impeccable/`, `.taste-skill/` e prompts soltos (`PROMPT_*.md`, `prompt master.txt`)
na pasta. Parte disso entrou no git por engano na confeitaria.

## Decisão

O `.gitignore` bloqueia desde o primeiro commit: pastas de ferramentas de IA (`.claude/`, `.impeccable/`,
`.taste-skill/`, `.cursor/` e afins), arquivos de instrução (`CLAUDE.md`, `AGENTS.md`, `PRODUCT.md`, `DESIGN.md`),
prompts (`PROMPT*.md`, `prompt*.txt`, `*.prompt.md`, `prompts/`, `ai-notes/`) e o briefing `portfolio-base.txt`.

## Consequências

- O repositório público mostra só o código e o conteúdo do site.
- Antes de cada commit, conferir com `git status` que nada de IA escapou.
