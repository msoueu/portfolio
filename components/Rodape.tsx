import type { Rodape as RodapeDados } from '@/lib/builders/tipos';
import { Acao } from './Acao';
import { link, miolo } from './estilos';

export function Rodape({ dados }: { dados: RodapeDados }) {
  return (
    <footer className="mt-24 border-t border-borda pb-28 md:pb-12">
      <div className={`${miolo} grid gap-8 pt-10 md:grid-cols-[1fr_auto]`}>
        <div>
          <p className="text-h3 font-bold" translate="no">
            {dados.nome}
          </p>
          <ul className="mt-4 grid gap-1">
            {dados.canais.map((c) => (
              <li key={c.href}>
                <Acao link={c} className={`${link} inline-flex min-h-alvo items-center`} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <a href="#topo" className={`${link} inline-flex min-h-alvo items-center`}>
            {dados.voltarTopo}
          </a>
          <p className="max-w-sm font-numeros text-pequeno text-texto-suave md:text-right">{dados.contraste}</p>
        </div>
      </div>
    </footer>
  );
}
