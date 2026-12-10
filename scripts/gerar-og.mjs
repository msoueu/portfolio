// Imagem de compartilhamento 1200x630 (Open Graph) no estilo do talão. Rodar: npm run og
// Só textos do site.json: nada de case ou cliente. As fontes vêm do Google Fonts só aqui, na geração.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync('content/site.json', 'utf8'));
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;700&family=Martian+Mono&family=Reenie+Beanie&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #f6eee4; font-family: 'Schibsted Grotesk', sans-serif; color: #3a2117; position: relative; overflow: hidden; }
  .faixa { position: absolute; inset: 0 0 auto 0; height: 28px; background: repeating-linear-gradient(90deg, #3a2117 0 300px, #a3214f 300px 600px, #5a2a82 600px 900px, #fbe4ea 900px 1200px); }
  .folha { position: absolute; left: 72px; top: 76px; width: 860px; height: 480px; background: #fbe4ea; border: 2px solid #8a6a5c; box-shadow: 0 12px 0 -4px #8a6a5c; padding: 44px 56px; }
  .via { position: absolute; right: 64px; top: 120px; width: 250px; height: 330px; background: #fbe4ea; border: 2px solid #8a6a5c; transform: rotate(7deg); }
  .via .topo { height: 74px; background: #3d1b57; }
  .via .linha { height: 2px; background: #8a6a5c; margin: 26px 24px 0; opacity: .6; }
  .mono { font-family: 'Martian Mono', monospace; font-size: 22px; color: #674536; display: flex; justify-content: space-between; }
  h1 { font-size: 78px; line-height: .98; letter-spacing: -2.5px; margin-top: 26px; font-weight: 700; max-width: 720px; }
  .caneta { font-family: 'Reenie Beanie', cursive; font-size: 64px; color: #5a2a82; margin-top: 22px; border-bottom: 3px solid #5a2a82; width: 440px; line-height: 1; }
  .carimbo { position: absolute; right: 48px; bottom: 40px; border: 4px double #a3214f; color: #a3214f; font-family: 'Martian Mono', monospace; font-size: 24px; padding: 6px 14px; transform: rotate(-7deg); letter-spacing: 3px; }
  .rodape { position: absolute; left: 72px; bottom: 26px; font-family: 'Martian Mono', monospace; font-size: 20px; color: #674536; }
</style></head><body>
<div class="faixa"></div>
<div class="via"><div class="topo"></div>${'<div class="linha"></div>'.repeat(6)}</div>
<div class="folha">
  <div class="mono"><span>${esc(site.nome)} · front-end</span><span>Nº 0004</span></div>
  <h1>${esc(site.hero.titulo)}</h1>
  <p class="caneta">${esc(site.hero.linhaCaneta)}</p>
  <div class="carimbo">WCAG 2.2 AA</div>
</div>
<p class="rodape">${esc(site.url.replace(/^https:\/\//, ''))}</p>
</body></html>`;

const b = await chromium.launch({ channel: 'msedge' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('public/og.png');
