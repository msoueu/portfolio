'use client';
import { useEffect, useState } from 'react';

type Tema = 'claro' | 'escuro';
const CHAVE = 'tema';

/** Como o useTheme da Heloisa: começa pelo sistema, guarda a escolha e escreve data-tema no <html>. */
export function BotaoTema() {
  const [tema, setTema] = useState<Tema | null>(null);

  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE) as Tema | null;
    setTema(salvo ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'));
  }, []);

  function trocar() {
    const novo: Tema = tema === 'escuro' ? 'claro' : 'escuro';
    document.documentElement.dataset.tema = novo;
    localStorage.setItem(CHAVE, novo);
    setTema(novo);
  }

  return (
    <button
      type="button"
      onClick={trocar}
      aria-pressed={tema === 'escuro'}
      className="inline-flex min-h-alvo min-w-alvo items-center justify-center rounded-padrao border border-borda px-3 text-pequeno font-medium hover:bg-superficie"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <span className="sr-only">Tema escuro</span>
    </button>
  );
}

/** Roda antes da pintura para não piscar o tema errado; só age se a pessoa já escolheu. */
export const scriptTema = `try{var t=localStorage.getItem('${CHAVE}');if(t)document.documentElement.dataset.tema=t}catch(e){}`;
