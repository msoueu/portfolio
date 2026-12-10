// Descrições de dados que os builders montam e os componentes renderizam (ADR 001). Nada de JSX aqui.
import type { Screenshot } from '@/lib/tipos';

export type Transicao = 'none' | 'fade';

/** Cor da banda da seção (ADR 009): vizinhas nunca repetem a cor. */
export type Tom = 'bege' | 'rosa' | 'marrom' | 'roxa';

export interface Link {
  rotulo: string;
  href: string;
  externo?: boolean;
}

export interface Via {
  slug: string;
  numero: string;
  titulo: string;
  cliente: string;
  nicho: string;
  ano: number;
  stack: string[];
  screenshots: Screenshot[];
  /** Fonte temática do case: só é aplicada na página dele (guardrail 16) */
  fonte?: string;
  cores: { fundo: string; texto: string; destaque: string };
  acessibilidade: string[];
  transicao: Transicao;
  cta: Link;
  rascunho: boolean;
}

export interface Cabecalho {
  nome: string;
  inicio: string;
  nav: Link[];
  whatsapp: Link;
}

export interface Hero {
  nivel: 1;
  numero?: string;
  titulo: string;
  subtitulo: string;
  linhaCaneta?: string;
  ctaPrimario: Link;
  ctaSecundario?: Link;
  /** Na página de case: fonte e cores do próprio case */
  fonte?: string;
  cores?: Via['cores'];
  rascunho?: boolean;
  /** Linha curta acima do h1 (quem assina o talão) */
  marca?: string;
  /** Fatos curtos na faixa do hero; nunca número inventado */
  faixa?: string[];
  /** Vias empilhadas atrás da folha em branco (decorativas: os cases aparecem de novo na seção Pedidos) */
  pilha?: Via['cores'][];
}

export type Conteudo =
  | { tipo: 'vias'; intro: string; vias: Via[]; vazio: { titulo: string; texto: string } }
  | { tipo: 'lista-pautada'; intro?: string; itens: { nome: string; texto: string }[]; rodape?: string; numerada?: boolean }
  | { tipo: 'contato'; intro: string; canais: Link[] }
  | { tipo: 'texto'; paragrafos: string[] }
  | { tipo: 'itens'; itens: string[] }
  | { tipo: 'telas'; screenshots: Screenshot[] }
  | { tipo: 'acao'; links: Link[] }
  | { tipo: 'quem-faz'; nome: string; titulo: string; local: string; paragrafos: string[]; especialidades: string[]; idiomas: { titulo: string; itens: string[] }; jeito: { titulo: string; itens: string[] }; perfis: { titulo: string; links: Link[] }; curriculo?: Link }
  | { tipo: 'habilidades'; intro: string; grupos: { grupo: string; itens: string[] }[] }
  | { tipo: 'fluxo'; descricao: string; etapas: { nome: string; detalhe: string }[] }
  | { tipo: 'historico'; intro: string; itens: { periodo: string; titulo: string; onde: string; situacao: string; itens: string[] }[] };

export interface Secao {
  id: string;
  titulo: string;
  nivel: 2 | 3;
  tom: Tom;
  conteudo: Conteudo;
}

export interface Rodape {
  nome: string;
  canais: Link[];
  contraste: string;
  voltarTopo: string;
}

export interface Pagina {
  cabecalho: Cabecalho;
  hero: Hero;
  secoes: Secao[];
  rodape: Rodape;
  whatsapp: Link;
  /** Barra de progresso de leitura (decorativa), só em páginas longas como a de case */
  progressoLeitura: boolean;
}
