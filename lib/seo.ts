import type { Metadata } from 'next';
import type { MetadataRoute } from 'next';
import type { PortfolioDirector } from './builders/director';
import { contato, perfil, site } from './conteudo';

/** Endereço público (GitHub Pages, ADR 008); NEXT_PUBLIC_SITE_URL troca o domínio sem mexer no código. */
export const urlBase = new URL(`${(process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, '')}/`);

/** Metadata comum de todas as páginas (Fernando tinha OG + JSON-LD; Tajmirul não tinha nada). */
export function metadataBase(): Metadata {
  return {
    metadataBase: urlBase,
    title: { default: site.seo.titulo, template: `%s · ${site.nome}` },
    description: site.seo.descricao,
    referrer: 'strict-origin-when-cross-origin',
    alternates: { canonical: './' },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: site.nome,
      title: site.seo.titulo,
      description: site.seo.descricao,
      url: './',
      images: [{ url: `.${site.seo.imagem}`, width: 1200, height: 630, alt: site.seo.imagemAlt }],
    },
    twitter: { card: 'summary_large_image', title: site.seo.titulo, description: site.seo.descricao, images: [`.${site.seo.imagem}`] },
  };
}

/** Metadata de um case: título e descrição próprios, mesma imagem de compartilhamento. */
export function metadataCase(titulo: string, descricao: string, slug: string): Metadata {
  const t = `${titulo} · ${site.nome}`;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: `./projetos/${slug}/` },
    openGraph: { type: 'article', locale: 'pt_BR', siteName: site.nome, title: t, description: descricao, url: `./projetos/${slug}/`, images: [{ url: `.${site.seo.imagem}`, width: 1200, height: 630, alt: site.seo.imagemAlt }] },
    twitter: { card: 'summary_large_image', title: t, description: descricao, images: [`.${site.seo.imagem}`] },
  };
}

/** JSON-LD Person: só fatos do perfil e os canais do contato.json. */
export function jsonLdPessoa() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nome,
    alternateName: site.nome,
    jobTitle: perfil.titulo,
    url: urlBase.href,
    email: `mailto:${contato.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Socorro', addressRegion: 'SE', addressCountry: 'BR' },
    knowsAbout: perfil.habilidades.flatMap((g) => g.itens).slice(0, 20),
    sameAs: [contato.github, contato.linkedin, contato.behance],
  };
}

/** Só o que vai ao ar: home e cases que o director publica (autorizados no build de produção, guardrail 25). */
export function gerarSitemap(director: Pick<PortfolioDirector, 'slugs'>): MetadataRoute.Sitemap {
  const pagina = (caminho: string) => new URL(caminho, urlBase).href;
  return [{ url: pagina('./'), priority: 1 }, ...director.slugs().map((s) => ({ url: pagina(`./projetos/${s}/`), priority: 0.8 }))];
}
