// Descrições de dados que os builders montam e os componentes renderizam (ADR 001). Nada de JSX aqui.
import type { Screenshot } from '@/lib/tipos';

export type Transicao = 'none' | 'fade';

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
}

export type Conteudo =
  | { tipo: 'vias'; intro: string; vias: Via[]; vazio: { titulo: string; texto: string } }
  | { tipo: 'lista-pautada'; intro?: string; itens: { nome: string; texto: string }[]; rodape?: string; numerada?: boolean }
  | { tipo: 'contato'; intro: string; canais: Link[] }
  | { tipo: 'texto'; paragrafos: string[] }
  | { tipo: 'itens'; itens: string[] }
  | { tipo: 'telas'; screenshots: Screenshot[] }
  | { tipo: 'acao'; links: Link[] };

export interface Secao {
  id: string;
  titulo: string;
  nivel: 2 | 3;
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
}
