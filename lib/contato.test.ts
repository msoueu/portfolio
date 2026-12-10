import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contato } from './conteudo';

describe('content/contato.json (ADR 005)', () => {
  it('tem os cinco canais no formato certo', () => {
    expect(contato.whatsapp.numero).toMatch(/^55\d{10,11}$/);
    expect(contato.whatsapp.exibicao.replace(/\D/g, '')).toBe(contato.whatsapp.numero);
    expect(contato.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i);
    expect(contato.github).toMatch(/^https:\/\/github\.com\/[\w-]+$/);
    expect(contato.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[\w-]+\/$/);
    expect(contato.behance).toMatch(/^https:\/\/www\.behance\.net\/[\w-]+$/);
  });

  it('nenhum componente nem lib escreve contato à mão: tudo vem do contato.json', () => {
    const valores = [contato.whatsapp.numero, contato.whatsapp.exibicao, contato.email, contato.github, contato.linkedin, contato.behance];
    for (const pasta of ['components', 'lib', 'app']) {
      for (const arquivo of readdirSync(pasta, { recursive: true }) as string[]) {
        if (!/\.tsx?$/.test(arquivo) || arquivo.endsWith('.test.ts')) continue;
        const codigo = readFileSync(join(pasta, arquivo), 'utf8');
        for (const v of valores) expect(codigo, `${pasta}/${arquivo}`).not.toContain(v);
      }
    }
  });
});
