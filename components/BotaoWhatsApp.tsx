'use client';
import { useEffect, useState } from 'react';
import type { Link } from '@/lib/builders/tipos';
import { Acao } from './Acao';

/** Sempre a um toque no celular (herança dos três cases), mas só depois do hero, que já tem o próprio botão:
 *  assim ele nunca cobre os botões da primeira tela. Respeita a área segura do iPhone. */
export function BotaoWhatsApp({ link }: { link: Link }) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('[aria-labelledby="titulo-pagina"]');
    if (!hero) return setVisivel(true);
    const obs = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting));
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  return (
    <div hidden={!visivel} className="lg:hidden">
      <Acao
        link={link}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-alvo items-center rounded-padrao bg-primaria px-5 font-medium text-sobre-primaria shadow-[0_2px_0_var(--color-texto)] hover:bg-primaria-hover active:bg-primaria-ativa"
      >
        Pedir pelo WhatsApp
      </Acao>
    </div>
  );
}
