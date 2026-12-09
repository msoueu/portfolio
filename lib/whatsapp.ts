export const WHATSAPP = '557981321949';

export function linkWhatsapp(texto: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}
