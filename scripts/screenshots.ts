// E1-06: captura home + 2 páginas internas de cada case nos sites publicados.
// Rodar: npm run shots  (Edge instalado, sem baixar navegador). Saída bruta em brutos/shots/<slug>/ (fora do git).
import { chromium, devices } from '@playwright/test';
import { mkdirSync } from 'node:fs';

type Pagina = { nome: string; caminho: string; secao?: string };

const cases: { slug: string; site: string; paginas: Pagina[] }[] = [
  {
    slug: 'heloisa-maximo',
    site: 'https://advheloisamaximo.vercel.app',
    paginas: [
      { nome: 'home', caminho: '/' },
      { nome: 'sobre', caminho: '/sobre' },
      { nome: 'atuacao', caminho: '/atuacao' },
    ],
  },
  {
    slug: 'bruna-confeitaria',
    site: 'https://www.confeitariadabruna.workers.dev',
    paginas: [
      { nome: 'home', caminho: '/' },
      { nome: 'cardapio', caminho: '/cardapio' },
      { nome: 'encomendar', caminho: '/encomendar' },
    ],
  },
  {
    // Site de uma página: as "internas" são as seções
    slug: 'lays-art',
    site: 'https://laysart-ttt.laysart-ttt.workers.dev',
    paginas: [
      { nome: 'home', caminho: '/' },
      { nome: 'sobre', caminho: '/', secao: '#sobre' },
      { nome: 'trabalhos', caminho: '/', secao: '#trabalhos' },
    ],
  },
];

const dispositivos = {
  celular: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, userAgent: devices['Pixel 7'].userAgent },
  computador: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
} as const;

const so = process.argv[2]; // npm run shots -- <slug> para refazer um case só

const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  for (const c of cases.filter((c) => !so || c.slug === so)) {
    const pasta = `brutos/shots/${c.slug}`;
    mkdirSync(pasta, { recursive: true });
    for (const [disp, opcoes] of Object.entries(dispositivos)) {
      // reducedMotion: aberturas e loaders terminam logo; os que ignoram a preferência esperam o tempo abaixo
      const ctx = await browser.newContext({ ...opcoes, locale: 'pt-BR', timezoneId: 'America/Maceio', reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      for (const p of c.paginas) {
        await page.goto(c.site + p.caminho, { waitUntil: 'networkidle', timeout: 60_000 });
        await page.waitForTimeout(4_000);
        if (p.secao) {
          await page.locator(p.secao).scrollIntoViewIfNeeded();
          await page.waitForTimeout(2_000);
        }
        const arquivo = `${pasta}/${p.nome}-${disp}.png`;
        await page.screenshot({ path: arquivo });
        console.log('ok', arquivo);
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
