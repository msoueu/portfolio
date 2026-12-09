import { describe, expect, it } from 'vitest';
import { linkWhatsapp } from './whatsapp';

describe('linkWhatsapp', () => {
  it('monta o link do número da Emy', () => {
    expect(linkWhatsapp('Oi')).toBe('https://wa.me/557981321949?text=Oi');
  });

  it('codifica acentos, espaços e quebra de linha', () => {
    const url = linkWhatsapp('Olá, orçamento\npara confeitaria & café?');
    expect(url).toBe('https://wa.me/557981321949?text=Ol%C3%A1%2C%20or%C3%A7amento%0Apara%20confeitaria%20%26%20caf%C3%A9%3F');
    expect(decodeURIComponent(new URL(url).searchParams.get('text')!)).toBe('Olá, orçamento\npara confeitaria & café?');
  });
});
