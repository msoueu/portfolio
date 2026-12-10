// Guardrail 16: a fonte temática de um case só é usada na página dele; preload: false, como as secundárias da confeitaria.
import { Archivo_Black, EB_Garamond, Fredoka } from 'next/font/google';

const garamond = EB_Garamond({ subsets: ['latin'], weight: ['500'], display: 'swap', preload: false });
const fredoka = Fredoka({ subsets: ['latin'], weight: ['600'], display: 'swap', preload: false });
const archivo = Archivo_Black({ subsets: ['latin'], weight: '400', display: 'swap', preload: false });

const porFamilia: Record<string, string> = {
  'EB Garamond': garamond.className,
  Fredoka: fredoka.className,
  'Archivo Black': archivo.className,
};

/** Classe da fonte do case; case novo com fonte fora da lista usa a fonte impressa do portfólio. */
export const classeFonteCase = (familia?: string) => (familia && porFamilia[familia]) || '';
