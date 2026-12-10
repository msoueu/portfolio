import type { Cabecalho, Hero, Link, Pagina, Rodape, Secao } from './tipos';

/** Monta uma Pagina parte a parte. build() garante a anatomia: um h1, headings em ordem, ids únicos, rótulos. */
export class PageBuilder {
  private cabecalho?: Cabecalho;
  private hero?: Hero;
  private secoes: Secao[] = [];
  private rodape?: Rodape;
  private whatsapp?: Link;
  private progresso = false;

  withHeader(cabecalho: Cabecalho) {
    this.cabecalho = cabecalho;
    this.whatsapp = cabecalho.whatsapp;
    return this;
  }

  withHero(hero: Hero) {
    this.hero = hero;
    return this;
  }

  withSection(secao: Secao) {
    this.secoes.push(secao);
    return this;
  }

  /** Barra fina no topo que acompanha a leitura; decorativa e desligada com movimento reduzido. */
  withReadingProgress() {
    this.progresso = true;
    return this;
  }

  withFooter(rodape: Rodape) {
    this.rodape = rodape;
    return this;
  }

  build(): Pagina {
    if (!this.cabecalho) throw new Error('Página sem cabeçalho');
    if (!this.hero) throw new Error('Página sem hero (o único h1)');
    if (!this.rodape) throw new Error('Página sem rodapé');
    if (!this.hero.titulo.trim()) throw new Error('O h1 está vazio');

    let anterior = 1;
    let tomAnterior = '';
    const ids = new Set<string>();
    for (const s of this.secoes) {
      if (!s.titulo.trim()) throw new Error(`Seção ${s.id}: heading vazio`);
      if (s.nivel > anterior + 1) throw new Error(`Seção ${s.id}: h${s.nivel} depois de h${anterior} pula um nível`);
      if (ids.has(s.id)) throw new Error(`Seção ${s.id}: id repetido`);
      if (s.tom === tomAnterior) throw new Error(`Seção ${s.id}: mesma cor (${s.tom}) da seção anterior; as bandas alternam (ADR 009)`);
      tomAnterior = s.tom;
      ids.add(s.id);
      anterior = s.nivel;
    }

    const links: Link[] = [...this.cabecalho.nav, this.cabecalho.whatsapp, this.hero.ctaPrimario, ...this.rodape.canais];
    const semRotulo = links.find((l) => !l.rotulo.trim() || !l.href);
    if (semRotulo) throw new Error(`Link sem rótulo ou destino: ${JSON.stringify(semRotulo)}`);

    return { cabecalho: this.cabecalho, hero: this.hero, secoes: this.secoes, rodape: this.rodape, whatsapp: this.whatsapp!, progressoLeitura: this.progresso };
  }
}
