import type { MetadataRoute } from 'next';
import { PortfolioDirector } from '@/lib/builders/director';
import { gerarSitemap } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return gerarSitemap(new PortfolioDirector());
}
