'use client';
import { useEffect, useRef } from 'react';

/**
 * Barra de progresso de leitura (ideia vista no tajmirul.site, refeita no talão): decorativa, só transform (scaleX).
 * Navegadores com CSS scroll-driven animation usam .barra-leitura no globals.css; os outros, este listener leve.
 * Com prefers-reduced-motion ela nem aparece (CSS).
 */
export function BarraLeitura() {
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports('animation-timeline: scroll()')) return;
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      barra.current?.style.setProperty('transform', `scaleX(${max > 0 ? scrollY / max : 0})`);
    };
    const aoRolar = () => (quadro ||= requestAnimationFrame(atualizar));
    atualizar();
    addEventListener('scroll', aoRolar, { passive: true });
    return () => removeEventListener('scroll', aoRolar);
  }, []);

  return <div ref={barra} aria-hidden="true" className="barra-leitura fixed inset-x-0 top-0 z-50 h-1 origin-left bg-primaria" style={{ transform: "scaleX(0)" }} />;
}
