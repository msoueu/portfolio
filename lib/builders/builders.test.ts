import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { lerProjetos, PASTA_PROJETOS } from '@/lib/conteudo';
import { PortfolioDirector } from './director';
import { PageBuilder } from './page-builder';
import { ProjectCardBuilder } from './project-card-builder';
import type { Cabecalho, Rodape } from './tipos';

const cores = { fundo: '#ffffff', texto: '#000000', destaque: '#9e1c1f' };
const card = () =>
  new ProjectCardBuilder('teste', 7).withTitle('Teste', 'Cliente', 2026).withNiche('Nicho').withTypography(undefined, cores).withCta({ rotulo: 'Ver o pedido', href: '/projetos/teste/' });

const cabecalho: Cabecalho = { nome: 'Emy', inicio: '/', nav: [{ rotulo: 'Pedidos', href: '#pedidos' }], whatsapp: { rotulo: 'WhatsApp', href: 'https://wa.me/1', externo: true } };
const rodape: Rodape = { nome: 'Emy', canais: [{ rotulo: 'E-mail', href: 'mailto:a@b.c' }], contraste: 'x', voltarTopo: 'Topo' };
const pagina = () => new PageBuilder().withHeader(cabecalho).withFooter(rodape).withHero({ nivel: 1, titulo: 'Título', subtitulo: 's', ctaPrimario: cabecalho.whatsapp });
const tons = ['bege', 'rosa', 'marrom', 'roxa'] as const;
let proximoTom = 0;
const secao = (id: string, nivel: 2 | 3, tom: (typeof tons)[number] = tons[proximoTom++ % tons.length]) => ({ id, titulo: id, nivel, tom, conteudo: { tipo: 'texto' as const, paragrafos: ['p'] } });

describe('ProjectCardBuilder', () => {
  it('numera o pedido com 4 dígitos e usa transição none por padrão (guardrail 15)', () => {
    const v = card().withTransition().build();
    expect(v.numero).toBe('Nº 0007');
    expect(v.transicao).toBe('none');
    expect(card().build().transicao).toBe('none');
  });

  it('recusa screenshot sem alt', () => {
    expect(() => card().withScreenshots([{ arquivo: 'shots/x', alt: ' ', dispositivo: 'celular', pagina: 'home' }]).build()).toThrow(/sem alt/);
  });

  it('recusa link sem rótulo e card sem título', () => {
    expect(() => card().withCta({ rotulo: '', href: '/x' }).build()).toThrow(/rótulo/);
    expect(() => card().withTitle('', 'c', 2026).build()).toThrow(/título/);
  });

  it('não deixa o card mexer na lista de quem chamou', () => {
    const stack = ['Next.js'];
    const v = card().withStack(stack).build();
    stack.push('outro');
    expect(v.stack).toEqual(['Next.js']);
  });
});

describe('PageBuilder', () => {
  it('monta as seções na ordem em que foram pedidas', () => {
    const p = pagina().withSection(secao('a', 2)).withSection(secao('b', 3)).withSection(secao('c', 2)).build();
    expect(p.secoes.map((s) => s.id)).toEqual(['a', 'b', 'c']);
  });

  it('recusa heading que pula nível, id repetido e página sem hero', () => {
    expect(() => pagina().withSection(secao('a', 3)).build()).toThrow(/pula um nível/);
    expect(() => pagina().withSection(secao('a', 2)).withSection(secao('a', 2)).build()).toThrow(/repetido/);
    expect(() => new PageBuilder().withHeader(cabecalho).withFooter(rodape).build()).toThrow(/hero/);
  });

  it('recusa duas seções vizinhas da mesma cor (ADR 009)', () => {
    expect(() => pagina().withSection(secao('a', 2, 'rosa')).withSection(secao('b', 2, 'rosa')).build()).toThrow(/mesma cor/);
    expect(() => pagina().withSection(secao('a', 2, 'rosa')).withSection(secao('b', 2, 'roxa')).withSection(secao('c', 2, 'rosa')).build()).not.toThrow();
  });

  it('recusa link sem rótulo', () => {
    expect(() => pagina().withHero({ nivel: 1, titulo: 't', subtitulo: 's', ctaPrimario: { rotulo: '', href: '/' } }).build()).toThrow(/rótulo/);
  });
});

describe('PortfolioDirector', () => {
  it('a home tem um h1, as sete seções nas quatro cores e um card por case', () => {
    const d = new PortfolioDirector({ rascunhos: true, existe: () => false });
    const home = d.home();
    expect(home.secoes.map((s) => s.id)).toEqual(['pedidos', 'quem-faz', 'habilidades', 'historico', 'servicos', 'como-funciona', 'contato']);
    expect(new Set(home.secoes.map((s) => s.tom))).toEqual(new Set(['bege', 'rosa', 'marrom', 'roxa']));
    const pedidos = home.secoes[0].conteudo;
    expect(pedidos.tipo === 'vias' && pedidos.vias.map((v) => v.slug)).toEqual(lerProjetos().map((p) => p.slug));
  });

  it('em produção só entram cases autorizados; sem nenhum, a seção fica com a folha em branco', () => {
    const d = new PortfolioDirector({ rascunhos: false, projetos: lerProjetos().map((p) => ({ ...p, autorizado: false })) });
    expect(d.slugs()).toEqual([]);
    const pedidos = d.home().secoes[0].conteudo;
    expect(pedidos.tipo === 'vias' && pedidos.vias).toEqual([]);
    expect(() => d.casePage('lays-art')).toThrow(/autorizado/);
  });

  it('o link do currículo diz o tamanho do PDF e some se o arquivo não existir', () => {
    const quem = (c: string | null) => new PortfolioDirector({ rascunhos: true, curriculo: c }).home().secoes[1].conteudo;
    expect(quem('118 kB')).toMatchObject({ curriculo: { rotulo: 'Baixar currículo (PDF, 118 kB)' } });
    expect(quem(null)).toMatchObject({ curriculo: undefined });
  });

  it('só a página de case tem a barra de progresso de leitura', () => {
    const d = new PortfolioDirector({ rascunhos: true, existe: () => false });
    expect(d.home().progressoLeitura).toBe(false);
    expect(d.casePage('lays-art').progressoLeitura).toBe(true);
  });

  it('o fluxo vira seção com descrição para o diagrama só no case que tem fluxo', () => {
    const d = new PortfolioDirector({ rascunhos: true, existe: () => false });
    const fluxo = d.casePage('bruna-confeitaria').secoes.find((s) => s.id === 'fluxo');
    expect(fluxo?.conteudo).toMatchObject({ tipo: 'fluxo', descricao: expect.stringContaining('Cardápio, Sacola, Finalizar') });
    expect(d.casePage('lays-art').secoes.some((s) => s.id === 'fluxo')).toBe(false);
  });

  it('desafios e resultado entram no case quando existem e somem quando vazios', () => {
    const ids = (projetos = lerProjetos()) => new PortfolioDirector({ rascunhos: true, existe: () => false, projetos }).casePage('lays-art').secoes.map((s) => s.id);
    expect(ids()).toEqual(['pedido', 'entrega', 'desafios', 'resultado', 'destaques', 'acessibilidade', 'stack', 'proximo-pedido']);
    const sem = lerProjetos().map((p) => ({ ...p, desafios: [], resultado: undefined }));
    expect(ids(sem)).toEqual(['pedido', 'entrega', 'destaques', 'acessibilidade', 'stack', 'proximo-pedido']);
  });

  it('screenshot que não existe no disco cai fora do card (CI sem public/shots)', () => {
    const d = new PortfolioDirector({ rascunhos: true, existe: () => false });
    expect(d.home().secoes[0].conteudo).toMatchObject({ tipo: 'vias' });
    const pedidos = d.home().secoes[0].conteudo;
    expect(pedidos.tipo === 'vias' && pedidos.vias.every((v) => v.screenshots.length === 0)).toBe(true);
    expect(d.casePage('lays-art').secoes.some((s) => s.id === 'telas')).toBe(false);
  });

  describe('um case novo é só um arquivo JSON (G3)', () => {
    const pasta = mkdtempSync(join(tmpdir(), 'casos-'));
    afterAll(() => rmSync(pasta, { recursive: true, force: true }));

    it('o JSON novo vira rota e página sem mexer em nenhum .tsx', () => {
      cpSync(PASTA_PROJETOS, pasta, { recursive: true });
      const base = JSON.parse(readFileSync(join(pasta, 'lays-art.json'), 'utf8'));
      writeFileSync(join(pasta, 'case-novo.json'), JSON.stringify({ ...base, slug: 'case-novo', titulo: 'Case Novo', ano: 2027 }));

      const d = new PortfolioDirector({ projetos: lerProjetos(pasta), rascunhos: true, existe: () => false });
      expect(d.slugs()).toContain('case-novo');
      expect(d.casePage('case-novo').hero.titulo).toBe('Case Novo');

      // A rota só conhece o director: nenhum slug escrito no .tsx
      const rota = readFileSync(join(process.cwd(), 'app/projetos/[slug]/page.tsx'), 'utf8');
      expect(rota).toContain('new PortfolioDirector().slugs()');
      for (const p of lerProjetos(pasta)) expect(rota).not.toContain(p.slug);
    });
  });
});
