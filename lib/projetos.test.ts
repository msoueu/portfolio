import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Projeto } from './tipos';

const pasta = join(process.cwd(), 'content/projects');
const fichas = readdirSync(pasta).filter((f) => f.endsWith('.json'));
const textos = ['slug', 'titulo', 'cliente', 'nicho', 'publico', 'problema', 'solucao'] as const;
const listas = ['stack', 'destaques', 'acessibilidade', 'fontes', 'cores'] as const;

describe('fichas em content/projects', () => {
  it('existem', () => expect(fichas.length).toBeGreaterThan(0));

  for (const arquivo of fichas) {
    const p = JSON.parse(readFileSync(join(pasta, arquivo), 'utf8')) as Projeto;

    describe(arquivo, () => {
      it('slug bate com o nome do arquivo', () => expect(`${p.slug}.json`).toBe(arquivo));

      it('campos de texto e listas preenchidos', () => {
        for (const c of textos) expect(p[c], c).toMatch(/\S/);
        for (const c of listas) expect(p[c].length, c).toBeGreaterThan(0);
        expect(typeof p.autorizado).toBe('boolean');
        expect(p.ano).toBeGreaterThanOrEqual(2017);
      });

      it('cores em hex e links em https', () => {
        for (const c of p.cores) expect(c.hex, c.nome).toMatch(/^#[0-9a-f]{6}$/i);
        for (const l of Object.values(p.links)) expect(l).toMatch(/^https:\/\//);
      });

      it('screenshots com alt de verdade e arquivo existente', () => {
        for (const s of p.screenshots) {
          expect(s.alt.trim().length, s.arquivo).toBeGreaterThan(20);
          expect(s.alt, s.arquivo).not.toMatch(/^(print|screenshot|captura|imagem d[eo])/i);
          expect(['celular', 'computador']).toContain(s.dispositivo);
          // shortcut: imagens ficam fora do git até a autorização (E1-01); no CI só valida se existirem
          if (existsSync(join(process.cwd(), 'public/shots'))) {
            for (const ext of ['avif', 'webp']) expect(existsSync(join(process.cwd(), 'public', `${s.arquivo}.${ext}`)), `${s.arquivo}.${ext}`).toBe(true);
          }
        }
      });
    });
  }
});
