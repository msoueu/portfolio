import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';

// Planos de contexto e usabilidade por persona (docs/USABILIDADE.md). Cada jornada grava suas métricas.
function registrar(nome: string, metricas: Record<string, unknown>) {
  mkdirSync('test-results/jornadas', { recursive: true });
  writeFileSync(`test-results/jornadas/${nome}.json`, JSON.stringify(metricas, null, 2));
}

async function alvosPequenos(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('a[href], button, summary, [role="button"]')]
      .filter((el) => el.offsetParent !== null && !el.closest('.sr-only'))
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && (r.width < 44 || r.height < 44))
      .map(({ el, r }) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}" ${Math.round(r.width)}x${Math.round(r.height)}`),
  );
}

test.describe('a) dona de pequeno negócio, no celular', () => {
  test.skip(({ isMobile }) => !isMobile, 'jornada de celular');

  test('vê o pedido na primeira tela e chega ao WhatsApp com mensagem pronta a partir de um case parecido', async ({ page }) => {
    await page.goto('/');
    const cta = page.getByRole('link', { name: /Fazer um pedido/ }).first();
    const caixa = await cta.boundingBox();
    const altura = page.viewportSize()!.height;
    expect(caixa!.y + caixa!.height).toBeLessThanOrEqual(altura);

    let toques = 0;
    await page.getByRole('link', { name: /Ver o pedido de Bruna Confeitaria/ }).click();
    toques++;
    await expect(page.getByRole('heading', { level: 1, name: 'Bruna Confeitaria' })).toBeVisible();
    const parecido = page.getByRole('link', { name: /Fazer um pedido parecido/ }).first();
    const href = await parecido.getAttribute('href');
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(href!.split('text=')[1])).toContain('Bruna Confeitaria');
    toques++; // o toque no botão abre o WhatsApp com a mensagem pronta

    registrar('a-celular', { toquesAteWhatsapp: toques, limite: 3, ctaPrincipal: { topo: Math.round(caixa!.y), base: Math.round(caixa!.y + caixa!.height), alturaTela: altura } });
    expect(toques).toBeLessThanOrEqual(3);
  });
});

test.describe('b) recrutador, no computador', () => {
  test.skip(({ isMobile }) => !!isMobile, 'jornada de computador');

  test('acha stack, experiência, formação, GitHub, LinkedIn, Behance e o currículo em até 2 cliques', async ({ page }) => {
    await page.goto('/');
    let cliques = 0;
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Sobre' }).click();
    cliques++;
    const curriculo = page.getByRole('link', { name: /Baixar currículo \(PDF, \d+ kB\)/ });
    await expect(curriculo).toBeInViewport();
    const pdf = await page.request.get(await curriculo.getAttribute('href').then((h) => h!));
    expect(pdf.headers()['content-type']).toContain('pdf');

    // O resto está na mesma página, rolando: nenhum clique a mais
    for (const nome of ['Itens do pedido', 'Histórico de pedidos']) await expect(page.getByRole('heading', { level: 2, name: nome })).toBeAttached();
    await expect(page.getByRole('heading', { level: 3, name: 'Front-end', exact: true })).toBeAttached();
    await expect(page.getByRole('heading', { level: 3, name: /Atendimento ao Cliente/ })).toBeAttached();
    await expect(page.getByRole('heading', { level: 3, name: /Análise e Desenvolvimento de Sistemas/ })).toBeAttached();
    await expect(page.getByRole('link', { name: /GitHub: github\.com\/msoueu/ }).first()).toBeAttached();
    await expect(page.getByRole('link', { name: /LinkedIn: linkedin\.com\/in\/emylaine-felix-dev/ }).first()).toBeAttached();
    // Portfólio de design no Sobre, sem clique a mais
    const behance = page.locator('#quem-faz').getByRole('link', { name: /Behance: behance\.net\/emylainsantos \(abre em nova aba\)/ });
    await expect(behance).toBeInViewport();
    await expect(behance).toHaveAttribute('rel', 'noopener noreferrer');

    registrar('b-computador', { cliquesAteCurriculo: cliques, limite: 2 });
    expect(cliques).toBeLessThanOrEqual(2);
  });
});

test.describe('c) só teclado', () => {
  test.skip(({ isMobile }) => !!isMobile, 'teclado físico no computador');

  test('percorre a home inteira com foco sempre visível, abre um case e volta', async ({ page }) => {
    await page.goto('/');
    const semAnel: string[] = [];
    const vistos = new Set<string>();
    let tabs = 0;
    for (; tabs < 120; tabs++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        return { id: `${el.tagName}:${el.getAttribute('href') ?? ''}:${el.textContent?.trim().slice(0, 30)}`, anel: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 };
      });
      if (!info) continue;
      if (vistos.has(info.id)) break; // deu a volta
      vistos.add(info.id);
      if (!info.anel) semAnel.push(info.id);
    }
    expect(semAnel).toEqual([]);

    await page.goto('/');
    const caso = page.getByRole('link', { name: /Ver o pedido de laysart/ });
    await caso.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/laysart/);
    // Depois da troca de página (com ou sem transição) o foco vai para o conteúdo
    await expect(page.locator('#conteudo')).toBeFocused();
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Sites sob medida/);

    registrar('c-teclado', { focaveisNaHome: vistos.size, tabsAteDarAVolta: tabs, semAnelDeFoco: semAnel.length });
  });
});

test.describe('d) checagens gerais', () => {
  test('nenhum alvo de toque menor que 44 px (meta 48)', async ({ page }, info) => {
    const rotas = ['/', '/projetos/bruna-confeitaria/'];
    const achados: Record<string, string[]> = {};
    for (const r of rotas) {
      await page.goto(r);
      achados[r] = await alvosPequenos(page);
    }
    registrar(`d-alvos-${info.project.name}`, achados);
    for (const r of rotas) expect(achados[r], r).toEqual([]);
  });

  test('sem rolagem horizontal de 320 a 1920 px, inclusive no zoom de 200%', async ({ page }, info) => {
    test.skip(!!info.project.use.isMobile, 'larguras testadas uma vez');
    const larguras = [320, 390, 640, 768, 1024, 1440, 1920]; // 640 = 1280 px com zoom de 200%
    const sobra: Record<string, number> = {};
    const culpados: string[] = [];
    for (const w of larguras) {
      await page.setViewportSize({ width: w, height: 900 });
      for (const r of ['/', '/projetos/heloisa-maximo/', '/projetos/bruna-confeitaria/']) {
        await page.goto(r);
        const { d, quem } = await page.evaluate(() => {
          const largura = document.documentElement.clientWidth;
          const quem = [...document.querySelectorAll<HTMLElement>('body *')]
            .filter((el) => el.getBoundingClientRect().right > largura + 1 && getComputedStyle(el).position !== 'fixed')
            .slice(0, 3)
            .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} → ${Math.round(el.getBoundingClientRect().right)}px`);
          return { d: document.documentElement.scrollWidth - largura, quem };
        });
        sobra[`${w} ${r}`] = d;
        if (d > 0) culpados.push(`${w}px ${r}: ${quem.join(' | ')}`);
      }
    }
    registrar('d-larguras', { sobra, culpados });
    expect(culpados).toEqual([]);
  });

  test('sem rolagem horizontal mesmo antes das fontes carregarem (fontes de reserva largas)', async ({ page }, info) => {
    test.skip(!!info.project.use.isMobile, 'larguras testadas uma vez');
    await page.route(/\.woff2$/, (r) => r.abort());
    await page.addInitScript(() =>
      document.addEventListener('DOMContentLoaded', () => {
        const s = document.createElement('style');
        s.textContent = ':root{--fonte-numeros:"Courier New",monospace;--fonte-caneta:"Comic Sans MS",cursive;--fonte-impresso:Verdana,sans-serif}';
        document.head.append(s);
      }),
    );
    const culpados: string[] = [];
    for (const w of [320, 768, 1024]) {
      await page.setViewportSize({ width: w, height: 900 });
      for (const r of ['/', '/projetos/heloisa-maximo/']) {
        await page.goto(r);
        const d = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (d > 0) culpados.push(`${w}px ${r}: ${d}px`);
      }
    }
    expect(culpados).toEqual([]);
  });

  test('com movimento reduzido nada fica escondido nem se move', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForTimeout(1500);
    const escondidos = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[data-revelar], [data-carimbo], [data-hero-folha]')].filter((el) => {
        const s = getComputedStyle(el);
        return s.opacity !== '1' || (s.transform !== 'none' && !el.matches('[data-carimbo]'));
      }).length,
    );
    expect(escondidos).toBe(0);
  });

  test('sem movimento reduzido, os blocos animados terminam visíveis depois de rolar', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    for (let y = 0; y < 12; y++) {
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(1200);
    const ocultos = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-revelar]')].filter((el) => getComputedStyle(el).opacity !== '1').length);
    expect(ocultos).toBe(0);
  });
});

test('com movimento reduzido a troca de página funciona sem transição e o foco vai para o conteúdo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: /Ver o pedido de Bruna Confeitaria/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bruna Confeitaria');
  await expect(page.locator('#conteudo')).toBeFocused();
  await expect(page.locator('.barra-leitura')).toBeHidden();
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Sites sob medida/);
});
