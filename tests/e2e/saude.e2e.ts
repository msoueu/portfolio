import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';

// Saúde de cada página: nenhum erro de console, erro de página, requisição do próprio site com falha ou violação de CSP.
// BASE pode ter caminho (ex.: http://localhost:3000/portfolio), como no GitHub Pages.
// Mensagem do driver de GPU do Chromium sem placa de vídeo (SwiftShader no headless/CI), não é erro do site
const ruidoDoAmbiente = (texto: string) => /^\[\.WebGL-[0-9a-fx]+\]GL Driver Message/.test(texto);
const base = (process.env.BASE ?? 'http://localhost:3000').replace(/\/$/, '');
const rotas = ['/', ...readdirSync('content/projects').filter((f) => f.endsWith('.json')).map((f) => `/projetos/${f.replace('.json', '')}/`)];

for (const rota of rotas) {
  test(`saúde de ${rota}`, async ({ page }) => {
    const problemas: string[] = [];
    page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && !ruidoDoAmbiente(m.text()) && problemas.push(`console ${m.type()}: ${m.text()}`));
    page.on('pageerror', (e) => problemas.push(`erro de página: ${e.message}`));
    page.on('response', (r) => r.url().startsWith(new URL(base).origin) && r.status() >= 400 && problemas.push(`${r.status()} ${r.url()}`));
    page.on('requestfailed', (r) => r.url().startsWith(new URL(base).origin) && problemas.push(`falhou ${r.url()}: ${r.failure()?.errorText}`));
    await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => console.error(`CSP ${e.violatedDirective} ${e.blockedURI}`)));

    const resp = await page.goto(base + rota, { waitUntil: 'networkidle' });
    expect(resp?.status()).toBe(200);
    // Rola até o fim para disparar tudo que carrega sob demanda (imagens, GSAP, 3D)
    for (let i = 0; i < 15; i++) {
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(80);
    }
    await page.waitForLoadState('networkidle');

    // Links do próprio site (currículo, imagens, páginas) também precisam existir
    const internos = await page.evaluate((origem) => [...new Set([...document.querySelectorAll<HTMLAnchorElement>('a[href]'), ...document.querySelectorAll<HTMLImageElement>('img[src]')].map((el) => ('href' in el ? el.href : el.src)).filter((u) => u.startsWith(origem)).map((u) => u.split('#')[0]))], new URL(base).origin);
    for (const u of internos) {
      const r = await page.request.get(u);
      if (r.status() >= 400) problemas.push(`${r.status()} link ${u}`);
    }
    expect(problemas).toEqual([]);
  });
}
