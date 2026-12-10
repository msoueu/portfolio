'use client';
import { useEffect, useRef } from 'react';
import type { Link } from '@/lib/builders/tipos';
import { Acao } from './Acao';

/** Menu do celular em <dialog> modal: prende o foco, Esc fecha e o foco volta ao botão; a página atrás não rola. */
export function MenuCelular({ nav, whatsapp }: { nav: Link[]; whatsapp: Link }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  const abrir = () => {
    dialogo.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    botao.current?.setAttribute('aria-expanded', 'true');
  };
  const fechar = () => dialogo.current?.close();

  // Tocar num link do menu fecha o diálogo antes de ir para a âncora
  useEffect(() => {
    const d = dialogo.current;
    const aoClicar = (e: MouseEvent) => (e.target as HTMLElement).closest('a') && d?.close();
    d?.addEventListener('click', aoClicar);
    return () => d?.removeEventListener('click', aoClicar);
  }, []);
  const aoFechar = () => {
    document.documentElement.style.overflow = '';
    botao.current?.setAttribute('aria-expanded', 'false');
    botao.current?.focus();
  };

  return (
    <div className="md:hidden">
      <button
        ref={botao}
        type="button"
        onClick={abrir}
        aria-expanded="false"
        aria-controls="menu-celular"
        className="inline-flex min-h-alvo items-center rounded-padrao border border-borda px-4 font-medium"
      >
        Menu
      </button>
      <dialog
        id="menu-celular"
        ref={dialogo}
        onClose={aoFechar}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(20rem,100vw)] overscroll-contain bg-fundo p-6 text-texto backdrop:bg-texto/40"
      >
        <div className="flex justify-end">
          <button type="button" onClick={fechar} className="inline-flex min-h-alvo items-center rounded-padrao border border-borda px-4 font-medium">
            Fechar
          </button>
        </div>
        <nav aria-label="Principal" className="mt-6">
          <ul className="grid gap-2">
            {nav.map((l) => (
              <li key={l.href}>
                <Acao link={l} className="flex min-h-alvo items-center text-h3 font-medium" />
              </li>
            ))}
            <li className="mt-4">
              <Acao link={whatsapp} className="inline-flex min-h-alvo w-full items-center justify-center rounded-padrao bg-primaria px-6 font-medium text-sobre-primaria" />
            </li>
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
