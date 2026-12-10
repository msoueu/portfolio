'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Transição curta entre páginas (ideia vista no tajmirul.site, refeita com a API nativa do navegador):
 * - document.startViewTransition em volta da navegação do Next, só se o navegador suportar e sem movimento reduzido;
 * - 200 ms, só opacity e transform (CSS ::view-transition-* no globals.css);
 * - depois de qualquer troca de página o foco vai para o <main>, para o leitor de tela começar do conteúdo;
 * - o Voltar do navegador continua com a navegação normal do Next.
 */
export function TransicaoNavegacao() {
  const router = useRouter();
  const pathname = usePathname();
  const terminou = useRef<(() => void) | null>(null);
  const primeira = useRef(true);

  useEffect(() => {
    terminou.current?.();
    terminou.current = null;
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    if (!location.hash) document.getElementById('conteudo')?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || /\.[a-z0-9]+$/i.test(url.pathname)) return;

      // Antes do <Link> do Next (escuta na raiz do React): a navegação passa a ser nossa
      e.preventDefault();
      e.stopPropagation();
      const destino = url.pathname.slice(BASE.length) + url.search + url.hash;
      document.startViewTransition(
        () =>
          new Promise<void>((pronto) => {
            terminou.current = pronto;
            router.push(destino);
            setTimeout(pronto, 1500); // nunca prende a tela se a rota demorar
          }),
      );
    };
    document.addEventListener('click', aoClicar, true);
    return () => document.removeEventListener('click', aoClicar, true);
  }, [router]);

  return null;
}
