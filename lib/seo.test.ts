import { describe, expect, it } from 'vitest';
import { PortfolioDirector } from './builders/director';
import { contato, lerProjetos } from './conteudo';
import { gerarSitemap, jsonLdPessoa, metadataBase, urlBase } from './seo';

describe('SEO', () => {
  it('sitemap de produção não lista case sem autorização (guardrail 25)', () => {
    const naoAutorizados = lerProjetos().map((p) => ({ ...p, autorizado: false }));
    const urls = gerarSitemap(new PortfolioDirector({ rascunhos: false, projetos: naoAutorizados })).map((u) => u.url);
    expect(urls).toEqual([urlBase.href]);
  });

  it('sitemap lista o case assim que ele é autorizado', () => {
    const projetos = lerProjetos().map((p) => ({ ...p, autorizado: p.slug === 'lays-art' }));
    const urls = gerarSitemap(new PortfolioDirector({ rascunhos: false, projetos })).map((u) => u.url);
    expect(urls).toEqual([urlBase.href, new URL('./projetos/lays-art/', urlBase).href]);
  });

  it('JSON-LD Person usa os canais do contato.json e nenhum dado de case', () => {
    const p = jsonLdPessoa();
    expect(p['@type']).toBe('Person');
    expect(p.sameAs).toEqual([contato.github, contato.linkedin, contato.behance]);
    expect(p.email).toBe(`mailto:${contato.email}`);
    const texto = JSON.stringify(p);
    for (const c of lerProjetos()) expect(texto).not.toContain(c.cliente);
  });

  it('Open Graph com imagem 1200x630, pt_BR e URL absoluta no GitHub Pages', () => {
    const m = metadataBase();
    expect(urlBase.href).toBe('https://msoueu.github.io/portfolio/');
    expect(m.openGraph).toMatchObject({ locale: 'pt_BR', images: [{ width: 1200, height: 630 }] });
    expect(m.twitter).toMatchObject({ card: 'summary_large_image' });
  });
});
