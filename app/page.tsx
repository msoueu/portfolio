import { RenderPagina } from '@/components/RenderPagina';
import { PortfolioDirector } from '@/lib/builders/director';

export default function Home() {
  return <RenderPagina pagina={new PortfolioDirector().home()} />;
}
