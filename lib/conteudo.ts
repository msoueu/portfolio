// Leitura do conteúdo no build (ADR 002). Só roda no servidor: a home e as páginas são exportadas como estáticas.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import contatoJson from '@/content/contato.json';
import site from '@/content/site.json';
import type { Contato, Projeto } from './tipos';

export type Site = typeof site;
export { site };
export const contato: Contato = contatoJson;

export const PASTA_PROJETOS = join(process.cwd(), 'content/projects');

/** Todos os cases, em ordem de entrega (ano, depois slug); a posição vira o Nº do pedido. */
export function lerProjetos(pasta = PASTA_PROJETOS): Projeto[] {
  return readdirSync(pasta)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(pasta, f), 'utf8')) as Projeto)
    .sort((a, b) => a.ano - b.ano || a.slug.localeCompare(b.slug));
}

/** Guardrail 25: no build de produção só entram cases autorizados; MOSTRAR_RASCUNHOS=1 força os rascunhos (testes). */
export function mostrarRascunhos(): boolean {
  return process.env.NODE_ENV !== 'production' || process.env.MOSTRAR_RASCUNHOS === '1';
}

/** public/shots fica fora do git até a autorização: no CI o arquivo não existe e o card cai para o wordmark. */
export function screenshotExiste(arquivo: string): boolean {
  return ['avif', 'webp'].every((ext) => existsSync(join(process.cwd(), 'public', `${arquivo}.${ext}`)));
}
