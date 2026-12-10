export type Dispositivo = 'celular' | 'computador';

export interface Screenshot {
  /** Caminho sem extensão em public/shots/<slug>/, servido como .avif e .webp */
  arquivo: string;
  /** Descreve o que a tela mostra, nunca "print do site" (E1-09) */
  alt: string;
  dispositivo: Dispositivo;
  pagina: string;
}

export interface Projeto {
  slug: string;
  titulo: string;
  cliente: string;
  nicho: string;
  publico: string;
  problema: string;
  solucao: string;
  /** Opcional: só fatos reais; a seção some se vazio */
  desafios?: string[];
  resultado?: string[];
  /** Opcional: fluxo do produto em etapas, vira diagrama SVG + lista na página do case */
  fluxo?: { titulo: string; etapas: { nome: string; detalhe: string }[] };
  stack: string[];
  destaques: string[];
  /** Obrigatório e não vazio: o que o case entrega de acessível */
  acessibilidade: string[];
  fontes: { familia: string; papel: string }[];
  cores: { nome: string; hex: string }[];
  /** Cores do card e da página do case; texto/fundo ≥ 7:1 e destaque/fundo ≥ 4,5:1 (teste das fichas) */
  tema: { fundo: string; texto: string; destaque: string };
  links: { site?: string; repo?: string };
  screenshots: Screenshot[];
  /** Fica false até a cliente autorizar (content/autorizacoes.md); false = case fora do site */
  autorizado: boolean;
  ano: number;
}

/** Contatos oficiais (ADR 005), fonte única em content/contato.json */
export interface Contato {
  whatsapp: { exibicao: string; numero: string };
  email: string;
  github: string;
  linkedin: string;
  behance: string;
}
