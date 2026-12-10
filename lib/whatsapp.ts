import contato from '@/content/contato.json';

export const WHATSAPP = contato.whatsapp.numero;

export function linkWhatsapp(texto: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}
