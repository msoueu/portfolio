import type { Via as ViaDados } from '@/lib/builders/tipos';
import { Acao } from './Acao';
import { Carimbo } from './Carimbo';
import { folha, link } from './estilos';
import { Picote } from './Picote';
import { Tela } from './Tela';

/** Card de case: a 1ª via de um pedido entregue. A cor do case fica no cabeçalho da folha (Duas Tintas). */
export function Via({ via }: { via: ViaDados }) {
  const tela = via.screenshots.find((s) => s.dispositivo === 'computador') ?? via.screenshots[0];
  return (
    <article aria-labelledby={`via-${via.slug}`} className={`${folha} via-levanta flex flex-col overflow-hidden`}>
      <header className="flex items-start justify-between gap-3 px-5 pt-5 pb-4" style={{ background: via.cores.fundo, color: via.cores.texto }}>
        <div className="min-w-0">
          <p className="font-numeros text-pequeno">{via.numero}</p>
          <h3 id={`via-${via.slug}`} translate="no" className="mt-1 text-h3 font-bold text-balance break-words">
            {via.titulo}
          </h3>
        </div>
        {via.rascunho && <span className="shrink-0 rounded-carimbo border px-2 py-1 font-numeros text-pequeno" style={{ borderColor: via.cores.destaque }}>rascunho</span>}
      </header>
      <Picote className="-mt-1.5" />
      {tela && <Tela tela={tela} className="aspect-[16/10] w-full border-y border-borda object-cover object-top" />}
      <dl className="grid gap-3 px-5 py-4 text-pequeno">
        <div>
          <dt className="font-numeros text-texto-suave">CLIENTE</dt>
          <dd translate="no">{via.cliente}</dd>
        </div>
        <div>
          <dt className="font-numeros text-texto-suave">PEDIDO</dt>
          <dd>{via.nicho}</dd>
        </div>
        <div>
          <dt className="font-numeros text-texto-suave">STACK</dt>
          <dd>{via.stack.join(' · ')}</dd>
        </div>
      </dl>
      <footer className="mt-auto flex items-center justify-between gap-3 px-5 pb-5">
        <Acao link={via.cta} className={`${link} inline-flex min-h-alvo items-center font-medium`}>
          {via.cta.rotulo}
          <span className="sr-only"> de {via.titulo}</span>
        </Acao>
        <span data-carimbo className="inline-block">
          <Carimbo texto="Entregue" ano={via.ano} />
        </span>
      </footer>
    </article>
  );
}
