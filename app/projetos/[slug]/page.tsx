import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RenderPagina } from '@/components/RenderPagina';
import { PortfolioDirector } from '@/lib/builders/director';
import { metadataCase } from '@/lib/seo';

// shortcut: o export do Next recusa lista vazia; sem case autorizado sai só esta rota, que responde 404. Some quando o 1º case for autorizado.
const SEM_CASES = '_';

// Um case novo é só um JSON em content/projects: a rota nasce daqui sem mexer em .tsx (ADR 001 e 002).
export function generateStaticParams() {
  const slugs = new PortfolioDirector().slugs();
  return (slugs.length ? slugs : [SEM_CASES]).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === SEM_CASES) return {};
  const p = new PortfolioDirector().casePage(slug);
  return metadataCase(p.hero.titulo, p.hero.subtitulo, slug);
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === SEM_CASES) notFound();
  return <RenderPagina pagina={new PortfolioDirector().casePage(slug)} />;
}
