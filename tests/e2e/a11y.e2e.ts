import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Gate G3/G5: axe sem violações. Nova rota entra nesta lista.
const rotas = ['/'];

for (const rota of rotas) {
  for (const tema of ['light', 'dark'] as const) {
    test(`axe sem violações em ${rota} (${tema})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto(rota);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
    });
  }
}

test('primeiro Tab foca o link de pular para o conteúdo e ele leva ao main', async ({ page }, info) => {
  test.skip(info.project.name === 'celular', 'teclado físico só no computador');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const pular = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(pular).toBeFocused();
  await expect(pular).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();
});
