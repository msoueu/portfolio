import NextLink from 'next/link';
import type { Link } from '@/lib/builders/tipos';

/** Link interno pelo next/link (respeita o basePath); externo abre em nova aba e diz isso ao leitor de tela. */
export function Acao({ link, className, children }: { link: Link; className?: string; children?: React.ReactNode }) {
  const conteudo = children ?? link.rotulo;
  if (link.externo || link.href.startsWith('mailto:')) {
    const novaAba = link.externo && !link.href.startsWith('mailto:');
    return (
      <a href={link.href} className={className} {...(novaAba ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {conteudo}
        {novaAba && <span className="sr-only"> (abre em nova aba)</span>}
      </a>
    );
  }
  return (
    <NextLink href={link.href} className={className}>
      {conteudo}
    </NextLink>
  );
}
