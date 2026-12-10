import NextLink from 'next/link';
import type { Cabecalho as CabecalhoDados } from '@/lib/builders/tipos';
import { Acao } from './Acao';
import { BotaoTema } from './BotaoTema';
import { botaoPrimario, miolo } from './estilos';
import { MenuCelular } from './MenuCelular';

export function Cabecalho({ dados }: { dados: CabecalhoDados }) {
  return (
    <header className="border-b border-borda">
      <div className={`${miolo} flex min-h-18 items-center justify-between gap-2 py-3 sm:gap-4`}>
        <NextLink href={dados.inicio} className="inline-flex min-h-alvo min-w-0 items-center text-corpo leading-tight font-bold tracking-tight sm:text-h3" translate="no">
          {dados.nome}
        </NextLink>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {dados.nav.map((l) => (
              <li key={l.href}>
                <Acao link={l} className="inline-flex min-h-alvo items-center rounded-padrao px-3 font-medium hover:bg-superficie" />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <BotaoTema />
          <Acao link={dados.whatsapp} className={`${botaoPrimario} max-lg:hidden`} />
          <MenuCelular nav={dados.nav} whatsapp={dados.whatsapp} />
        </div>
      </div>
    </header>
  );
}
