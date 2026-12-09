import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Gate G3/G5: axe sem violações. Nova rota entra nesta lista.
const rotas = ['/'];

for (const rota of rotas) {
  test(`axe sem violações em ${rota}`, async ({ page }) => {
    await page.goto(rota);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
}
