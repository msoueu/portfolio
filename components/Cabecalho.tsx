import NextLink from 'next/link';
import type { Cabecalho as CabecalhoDados } from '@/lib/builders/tipos';
import { Acao } from './Acao';
import { BotaoTema } from './BotaoTema';
import { botaoPrimario, miolo } from './estilos';
import { MenuCelular } from './MenuCelular';

export function Cabecalho({ dados }: { dados: CabecalhoDados }) {
  return (
    <header className="border-b border-borda">
      <div className={`${miolo} flex min-h-18 items-center justify-between gap-4 py-3`}>
        <NextLink href={dados.inicio} className="inline-flex min-h-alvo items-center text-h3 font-bold tracking-tight whitespace-nowrap" translate="no">
          {dados.nome}
        </NextLink>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {dados.nav.map((l) => (
              <li key={l.href}>
                <Acao link={l} className="inline-flex min-h-alvo items-center rounded-padrao px-3 font-medium hover:bg-superficie" />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <BotaoTema />
          <Acao link={dados.whatsapp} className={`${botaoPrimario} max-md:hidden`} />
          <MenuCelular nav={dados.nav} whatsapp={dados.whatsapp} />
        </div>
      </div>
    </header>
  );
}
