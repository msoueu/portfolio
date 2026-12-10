import { expect, test } from '@playwright/test';

// Prévia de compartilhamento (WhatsApp, LinkedIn) e dados para buscadores, na home e num case
for (const [rota, titulo] of [['/', /Sites sob medida/], ['/projetos/bruna-confeitaria/', /Bruna Confeitaria · Emylaine Felix/]] as const) {
  test(`metas de SEO e Open Graph em ${rota}`, async ({ page }) => {
    await page.goto(rota);
    const meta = (seletor: string) => page.locator(seletor).first().getAttribute('content');
    expect(await meta('meta[property="og:title"]')).toMatch(titulo);
    expect(await meta('meta[property="og:locale"]')).toBe('pt_BR');
    expect(await meta('meta[property="og:image"]')).toMatch(/^https:\/\/msoueu\.github\.io\/portfolio\/og\.png$/);
    expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toMatch(/^https:\/\/msoueu\.github\.io\/portfolio\//);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(ld).toMatchObject({ '@type': 'Person', jobTitle: 'Desenvolvedora Front-end' });
    expect(ld.sameAs).toContain('https://www.behance.net/emylainsantos');
  });
}
