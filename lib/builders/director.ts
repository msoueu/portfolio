import { contato as contatoReal, lerProjetos, mostrarRascunhos, perfil as perfilReal, screenshotExiste, site as siteReal, tamanhoArquivo, type Perfil, type Site } from '@/lib/conteudo';
import type { Contato, Projeto } from '@/lib/tipos';
import { asset } from '@/lib/asset';
import { linkWhatsapp } from '@/lib/whatsapp';
import { PageBuilder } from './page-builder';
import { ProjectCardBuilder } from './project-card-builder';
import type { Cabecalho, Link, Pagina, Rodape, Secao, Tom, Via } from './tipos';

const CICLO_CASE: Tom[] = ['bege', 'rosa', 'roxa', 'bege', 'rosa', 'marrom'];

interface Dependencias {
  projetos: Projeto[];
  rascunhos: boolean;
  existe: (arquivo: string) => boolean;
  site: Site;
  contato: Contato;
  perfil: Perfil;
  /** Tamanho do PDF do currículo; null se o arquivo não existir */
  curriculo: string | null;
}

const CURRICULO = '/curriculo/Emylaine_Felix_Frontend.pdf';

/** Receitas prontas do portfólio (ADR 001): home() e casePage(slug). */
export class PortfolioDirector {
  private d: Dependencias;

  constructor(d: Partial<Dependencias> = {}) {
    this.d = { projetos: d.projetos ?? lerProjetos(), rascunhos: d.rascunhos ?? mostrarRascunhos(), existe: d.existe ?? screenshotExiste, site: d.site ?? siteReal, contato: d.contato ?? contatoReal, perfil: d.perfil ?? perfilReal, curriculo: d.curriculo !== undefined ? d.curriculo : tamanhoArquivo(CURRICULO) };
  }

  /** Cases que vão para o build: autorizados, ou todos com selo de rascunho fora da produção (guardrail 25). */
  publicados(): Projeto[] {
    return this.d.projetos.filter((p) => p.autorizado || this.d.rascunhos);
  }

  slugs(): string[] {
    return this.publicados().map((p) => p.slug);
  }

  via(p: Projeto): Via {
    const { site } = this.d;
    return new ProjectCardBuilder(p.slug, this.d.projetos.indexOf(p) + 1)
      .withTitle(p.titulo, p.cliente, p.ano)
      .withNiche(p.nicho)
      .withStack(p.stack)
      .withScreenshots(p.screenshots.filter((s) => this.d.existe(s.arquivo)))
      .withTypography(p.fontes[0]?.familia, p.tema)
      .withAccessibility(p.acessibilidade)
      .withTransition()
      .withCta({ rotulo: site.pedidos.cta, href: `/projetos/${p.slug}/` })
      .asDraft(!p.autorizado)
      .build();
  }

  home(): Pagina {
    const { site, perfil } = this.d;
    const pedir = this.whatsapp(site.hero.ctaPrimario, site.hero.mensagemWhatsapp);
    const publicados = this.publicados();
    return this.base('#')
      .withHero({
        nivel: 1,
        numero: `Nº ${String(this.d.projetos.length + 1).padStart(4, '0')}`,
        marca: site.hero.marca,
        titulo: site.hero.titulo,
        subtitulo: site.hero.subtitulo,
        linhaCaneta: site.hero.linhaCaneta,
        ctaPrimario: pedir,
        ctaSecundario: { rotulo: site.hero.ctaSecundario, href: '#pedidos' },
        faixa: site.hero.faixa,
        pilha: publicados.slice(0, 3).map((p) => p.tema),
      })
      .withSection({
        id: 'pedidos',
        titulo: site.pedidos.titulo,
        nivel: 2,
        tom: 'rosa',
        conteudo: { tipo: 'vias', intro: site.pedidos.intro, vias: publicados.map((p) => this.via(p)), vazio: { titulo: site.pedidos.vazio, texto: site.pedidos.vazioTexto } },
      })
      .withSection({
        id: 'quem-faz',
        titulo: site.quemFaz.titulo,
        nivel: 2,
        tom: 'roxa',
        conteudo: {
          tipo: 'quem-faz',
          nome: perfil.nome,
          titulo: perfil.titulo,
          local: perfil.local,
          paragrafos: perfil.resumo,
          especialidades: perfil.especialidades,
          idiomas: { titulo: site.quemFaz.idiomas, itens: perfil.idiomas },
          jeito: { titulo: site.quemFaz.jeito, itens: perfil.comportamentais },
          perfis: { titulo: site.quemFaz.perfis, links: this.canais().filter((l) => [this.d.contato.github, this.d.contato.linkedin, this.d.contato.behance].includes(l.href)) },
          curriculo: this.d.curriculo ? { rotulo: site.quemFaz.curriculo.replace('{tamanho}', this.d.curriculo), href: asset(CURRICULO), externo: true } : undefined,
        },
      })
      .withSection({ id: 'habilidades', titulo: site.habilidades.titulo, nivel: 2, tom: 'bege', conteudo: { tipo: 'habilidades', intro: site.habilidades.intro, grupos: perfil.habilidades } })
      .withSection({ id: 'historico', titulo: site.historico.titulo, nivel: 2, tom: 'marrom', conteudo: { tipo: 'historico', intro: site.historico.intro, itens: perfil.historico } })
      .withSection({ id: 'servicos', titulo: site.servicos.titulo, nivel: 2, tom: 'rosa', conteudo: { tipo: 'lista-pautada', intro: site.servicos.intro, itens: site.servicos.itens, rodape: site.servicos.valor } })
      .withSection({ id: 'como-funciona', titulo: site.passos.titulo, nivel: 2, tom: 'roxa', conteudo: { tipo: 'lista-pautada', itens: site.passos.itens, numerada: true } })
      .withSection({ id: 'contato', titulo: site.contato.titulo, nivel: 2, tom: 'bege', conteudo: { tipo: 'contato', intro: site.contato.intro, canais: this.canais() } })
      .build();
  }

  casePage(slug: string): Pagina {
    const { site } = this.d;
    const p = this.publicados().find((x) => x.slug === slug);
    if (!p) throw new Error(`Case ${slug} não existe ou não está autorizado`);
    const via = this.via(p);
    const t = site.casePage;
    const acoes: Link[] = [this.whatsapp(t.ctaPrimario, t.mensagemWhatsapp.replace('{titulo}', p.titulo))];
    if (p.links.site) acoes.push({ rotulo: t.verSite, href: p.links.site, externo: true });

    // Seções opcionais somem quando vazias; as cores das bandas giram na ordem final (ADR 009)
    const secoes: Omit<Secao, 'tom'>[] = [
      { id: 'pedido', titulo: t.problema, nivel: 2, conteudo: { tipo: 'texto', paragrafos: [p.problema] } },
      { id: 'entrega', titulo: t.solucao, nivel: 2, conteudo: { tipo: 'texto', paragrafos: [p.solucao] } },
    ];
    if (p.desafios?.length) secoes.push({ id: 'desafios', titulo: t.desafios, nivel: 2, conteudo: { tipo: 'itens', itens: p.desafios } });
    if (p.resultado?.length) secoes.push({ id: 'resultado', titulo: t.resultado, nivel: 2, conteudo: { tipo: 'itens', itens: p.resultado } });
    if (p.fluxo?.etapas.length) secoes.push({ id: 'fluxo', titulo: p.fluxo.titulo, nivel: 2, conteudo: { tipo: 'fluxo', descricao: `${p.fluxo.titulo}: ${p.fluxo.etapas.map((e) => e.nome).join(', ')}.`, etapas: p.fluxo.etapas } });
    secoes.push(
      { id: 'destaques', titulo: t.destaques, nivel: 2, conteudo: { tipo: 'itens', itens: p.destaques } },
      { id: 'acessibilidade', titulo: t.acessibilidade, nivel: 2, conteudo: { tipo: 'itens', itens: p.acessibilidade } },
    );
    if (via.screenshots.length) secoes.push({ id: 'telas', titulo: t.telas, nivel: 2, conteudo: { tipo: 'telas', screenshots: via.screenshots } });
    secoes.push(
      { id: 'stack', titulo: t.stack, nivel: 2, conteudo: { tipo: 'itens', itens: p.stack } },
      { id: 'proximo-pedido', titulo: site.hero.ctaPrimario, nivel: 2, conteudo: { tipo: 'acao', links: acoes } },
    );

    const b = this.base('/#').withReadingProgress().withHero({ nivel: 1, numero: via.numero, titulo: p.titulo, subtitulo: `${p.nicho}. ${p.publico}`, ctaPrimario: acoes[0], fonte: via.fonte, cores: via.cores, rascunho: via.rascunho });
    secoes.forEach((s, i) => b.withSection({ ...s, tom: CICLO_CASE[i % CICLO_CASE.length] } as Secao));
    return b.build();
  }

  private whatsapp(rotulo: string, mensagem: string): Link {
    return { rotulo, href: linkWhatsapp(mensagem), externo: true };
  }

  /** Canais sempre de content/contato.json; o site.json só dá a ordem e o rótulo. */
  private canais(): Link[] {
    const { contato, site } = this.d;
    const semProtocolo = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    const porTipo: Record<string, Omit<Link, 'rotulo'> & { valor: string }> = {
      whatsapp: { valor: contato.whatsapp.exibicao, href: linkWhatsapp(site.hero.mensagemWhatsapp), externo: true },
      email: { valor: contato.email, href: `mailto:${contato.email}` },
      github: { valor: semProtocolo(contato.github), href: contato.github, externo: true },
      linkedin: { valor: semProtocolo(contato.linkedin), href: contato.linkedin, externo: true },
      behance: { valor: semProtocolo(contato.behance), href: contato.behance, externo: true },
    };
    return site.contato.canais.map((c) => {
      const { valor, ...link } = porTipo[c.tipo];
      return { rotulo: `${c.rotulo}: ${valor}`, ...link };
    });
  }

  /** Cabeçalho e rodapé iguais em toda página; prefixo '#' na home e '/#' nas outras. */
  private base(prefixo: string): PageBuilder {
    const { site } = this.d;
    const whatsapp = this.whatsapp('WhatsApp', site.hero.mensagemWhatsapp);
    const cabecalho: Cabecalho = { nome: site.nome, inicio: '/', nav: site.nav.map((n) => ({ rotulo: n.rotulo, href: `${prefixo}${n.ancora}` })), whatsapp };
    const rodape: Rodape = { nome: site.nome, canais: this.canais(), contraste: site.rodape.contraste, voltarTopo: site.rodape.voltarTopo };
    return new PageBuilder().withHeader(cabecalho).withFooter(rodape);
  }
}

