import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';

// Gate G3/G5: axe sem violações em todas as rotas, nos dois temas. Case novo entra sozinho pela pasta.
const rotas = ['/', ...readdirSync('content/projects').filter((f) => f.endsWith('.json')).map((f) => `/projetos/${f.replace('.json', '')}/`)];

for (const rota of rotas) {
  for (const tema of ['light', 'dark'] as const) {
    test(`axe sem violações em ${rota} (${tema})`, async ({ page }) => {
      // Estado final: o axe mediria o contraste no meio da animação de entrada
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      await page.goto(rota);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) ${v.nodes[0]?.target}`)).toEqual([]);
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

test('menu do celular abre, Esc fecha e o foco volta ao botão', async ({ page }, info) => {
  test.skip(info.project.name !== 'celular', 'o menu só existe abaixo de 1024 px');
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Menu' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  await expect(botao).toBeFocused();
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
});

test('botão de tema troca, guarda a escolha e sobrevive ao recarregar', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Tema escuro' });
  await expect(botao).toHaveAttribute('aria-pressed', 'false');
  await botao.click();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro');
  await expect(page.getByRole('button', { name: 'Tema escuro' })).toHaveAttribute('aria-pressed', 'true');
});
