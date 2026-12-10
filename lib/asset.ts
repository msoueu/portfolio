/** Caminho de arquivo de public/ com o prefixo do GitHub Pages (ADR 008); next/link já faz isso sozinho. */
export const asset = (caminho: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${caminho}`;
