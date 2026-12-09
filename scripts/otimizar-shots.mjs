// E1-07: brutos/shots/<slug>/*.png -> public/shots/<slug>/*.{avif,webp}, cada arquivo <= 200 kB.
// Rodar: npm run shots:otimizar
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const LIMITE = 200 * 1024;
const formatos = { avif: { inicio: 60, min: 25, effort: 6 }, webp: { inicio: 80, min: 35, effort: 6 } };

for (const slug of readdirSync('brutos/shots')) {
  const saida = `public/shots/${slug}`;
  mkdirSync(saida, { recursive: true });
  for (const png of readdirSync(`brutos/shots/${slug}`).filter((f) => f.endsWith('.png'))) {
    const nome = png.replace(/\.png$/, '');
    for (const [ext, f] of Object.entries(formatos)) {
      let q = f.inicio;
      let buf;
      // Baixa a qualidade de 5 em 5 até caber no limite
      for (; q >= f.min; q -= 5) {
        buf = await sharp(`brutos/shots/${slug}/${png}`)[ext]({ quality: q, effort: f.effort }).toBuffer();
        if (buf.length <= LIMITE) break;
      }
      if (buf.length > LIMITE) throw new Error(`${slug}/${nome}.${ext} ficou com ${Math.round(buf.length / 1024)} kB mesmo na qualidade ${f.min}`);
      writeFileSync(`${saida}/${nome}.${ext}`, buf);
      console.log(`${slug}/${nome}.${ext}`, `${Math.round(statSync(`${saida}/${nome}.${ext}`).size / 1024)} kB`, `q${q}`);
    }
  }
}
