import { expect, test, type Page } from '@playwright/test';

// ADR 004: a pilha 3D do hero só monta no computador, sem movimento reduzido e com WebGL; senão fica a reserva em DOM.
// Mensagem do driver de GPU do Chromium sem placa de vídeo (SwiftShader no headless/CI), não é erro do site
const ruidoDoAmbiente = (texto: string) => /^\[\.WebGL-[0-9a-fx]+\]GL Driver Message/.test(texto);

function vigiarConsole(page: Page) {
  const erros: string[] = [];
  page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && !ruidoDoAmbiente(m.text()) && erros.push(m.text()));
  page.on('pageerror', (e) => erros.push(e.message));
  return erros;
}

test.describe('pilha 3D do hero', () => {
  test('no computador sem movimento reduzido a cena monta, escondida do leitor de tela', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'só computador');
    const erros = vigiarConsole(page);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const canvas = page.locator('canvas[data-pilha3d]');
    await expect(canvas).toBeAttached({ timeout: 10_000 });
    await expect(canvas).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas).toHaveAttribute('tabindex', '-1');
    await expect(page.locator('[data-pilha-3d]')).toHaveAttribute('data-pilha-3d', 'cena');
    // A cena fica ao lado do texto: não cobre o h1
    const [h1, cena] = await Promise.all([page.locator('h1').boundingBox(), canvas.boundingBox()]);
    expect(cena!.x).toBeGreaterThanOrEqual(h1!.x + h1!.width);
    expect(erros).toEqual([]);
  });

  test('com movimento reduzido fica a reserva e o three nem é baixado', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'a pilha só aparece no computador');
    const pedidos: string[] = [];
    page.on('request', (r) => pedidos.push(r.url()));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForTimeout(3000);
    await expect(page.locator('canvas[data-pilha3d]')).toHaveCount(0);
    await expect(page.locator('[data-pilha-3d]')).toHaveAttribute('data-pilha-3d', 'reserva');
    await expect(page.locator('[data-hero-via]').first()).toBeVisible();
    expect(pedidos.filter((u) => /three/i.test(u))).toEqual([]);
  });

  test('no celular não monta cena', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'só celular');
    await page.goto('/');
    await page.waitForTimeout(3000);
    await expect(page.locator('canvas[data-pilha3d]')).toHaveCount(0);
  });

  test('sem WebGL fica a reserva, sem erro no console', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'só computador');
    const erros = vigiarConsole(page);
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      // @ts-expect-error simulação de navegador sem WebGL
      HTMLCanvasElement.prototype.getContext = function (tipo: string, ...resto: unknown[]) {
        return /webgl/.test(tipo) ? null : original.call(this, tipo, ...resto);
      };
    });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await page.waitForTimeout(3500);
    await expect(page.locator('canvas[data-pilha3d]')).toHaveCount(0);
    await expect(page.locator('[data-hero-via]').first()).toBeVisible();
    expect(erros).toEqual([]);
  });
});
