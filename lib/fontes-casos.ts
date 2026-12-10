// Guardrail 16: a fonte temática de um case só é usada na página dele; preload: false, como as secundárias da confeitaria.
// Arquivos em app/fonts (OFL, latin + latin-ext), sem buscar nada no Google no build (ADR 006).
import localFont from 'next/font/local';

const garamond = localFont({ src: '../app/fonts/eb-garamond.woff2', weight: '500', display: 'swap', preload: false, adjustFontFallback: 'Times New Roman' });
const fredoka = localFont({ src: '../app/fonts/fredoka.woff2', weight: '600', display: 'swap', preload: false, adjustFontFallback: 'Arial' });
const archivo = localFont({ src: '../app/fonts/archivo-black.woff2', weight: '400', display: 'swap', preload: false, adjustFontFallback: 'Arial' });

const porFamilia: Record<string, string> = {
  'EB Garamond': garamond.className,
  Fredoka: fredoka.className,
  'Archivo Black': archivo.className,
};

/** Classe da fonte do case; case novo com fonte fora da lista usa a fonte impressa do portfólio. */
export const classeFonteCase = (familia?: string) => (familia && porFamilia[familia]) || '';
