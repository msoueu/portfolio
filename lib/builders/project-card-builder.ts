import type { Screenshot } from '@/lib/tipos';
import type { Link, Transicao, Via } from './tipos';

/** Monta a Via (card de case). Padrões acessíveis do guardrail 15: transição 'none', alt e rótulo obrigatórios. */
export class ProjectCardBuilder {
  private via: Partial<Via> = { stack: [], screenshots: [], acessibilidade: [], transicao: 'none', rascunho: false };

  constructor(slug: string, numero: number) {
    this.via.slug = slug;
    this.via.numero = `Nº ${String(numero).padStart(4, '0')}`;
  }

  withTitle(titulo: string, cliente: string, ano: number) {
    Object.assign(this.via, { titulo, cliente, ano });
    return this;
  }

  withNiche(nicho: string) {
    this.via.nicho = nicho;
    return this;
  }

  withStack(stack: string[]) {
    this.via.stack = [...stack];
    return this;
  }

  withScreenshots(screenshots: Screenshot[]) {
    this.via.screenshots = [...screenshots];
    return this;
  }

  withTypography(fonte: string | undefined, cores: Via['cores']) {
    Object.assign(this.via, { fonte, cores });
    return this;
  }

  withAccessibility(itens: string[]) {
    this.via.acessibilidade = [...itens];
    return this;
  }

  /** Sem argumento é 'none' (guardrail 15); com movimento reduzido o componente também não anima. */
  withTransition(transicao: Transicao = 'none') {
    this.via.transicao = transicao;
    return this;
  }

  withCta(cta: Link) {
    this.via.cta = cta;
    return this;
  }

  asDraft(rascunho = true) {
    this.via.rascunho = rascunho;
    return this;
  }

  build(): Via {
    const v = this.via;
    if (!v.titulo?.trim()) throw new Error(`Via ${v.slug}: falta o título`);
    if (!v.nicho?.trim()) throw new Error(`Via ${v.slug}: falta o nicho`);
    if (!v.cores) throw new Error(`Via ${v.slug}: faltam as cores (withTypography)`);
    if (!v.cta?.rotulo.trim() || !v.cta.href) throw new Error(`Via ${v.slug}: o link precisa de rótulo e destino`);
    const semAlt = v.screenshots!.find((s) => !s.alt?.trim());
    if (semAlt) throw new Error(`Via ${v.slug}: screenshot ${semAlt.arquivo} sem alt`);
    return v as Via;
  }
}
