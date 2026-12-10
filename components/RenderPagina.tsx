import type { Conteudo, Hero, Pagina, Secao, Via as ViaDados } from '@/lib/builders/tipos';
import { classeFonteCase } from '@/lib/fontes-casos';
import { Acao } from './Acao';
import { BarraLeitura } from './BarraLeitura';
import { BotaoWhatsApp } from './BotaoWhatsApp';
import { Cabecalho } from './Cabecalho';
import { Fluxo } from './Fluxo';
import { botaoPrimario, botaoSecundario, folha, link, miolo } from './estilos';
import { Monograma } from './Monograma';
import { Movimento } from './Movimento';
import { Picote } from './Picote';
import { Pilha3D } from './Pilha3D';
import { Rodape } from './Rodape';
import { Tela } from './Tela';
import { Via } from './Via';

/** Única ponte entre a descrição montada pelo PortfolioDirector e o HTML (ADR 001). */
export function RenderPagina({ pagina }: { pagina: Pagina }) {
  return (
    <>
      {pagina.progressoLeitura && <BarraLeitura />}
      <Cabecalho dados={pagina.cabecalho} />
      <main id="conteudo" tabIndex={-1}>
        {pagina.hero.cores ? <HeroCase hero={pagina.hero} /> : <HeroTalao hero={pagina.hero} />}
        {pagina.secoes.map((s) => (
          <SecaoBanda key={s.id} secao={s} />
        ))}
      </main>
      <Rodape dados={pagina.rodape} />
      <BotaoWhatsApp link={pagina.whatsapp} />
      <Movimento />
    </>
  );
}

const giros = ['-rotate-6 translate-x-6 translate-y-10', 'rotate-3 translate-x-14 translate-y-4', 'rotate-9 translate-x-24 -translate-y-2'];

function HeroTalao({ hero }: { hero: Hero }) {
  const numero = Number(hero.numero?.replace(/\D/g, '')) || 0;
  const pilha: (ViaDados['cores'] | undefined)[] = hero.pilha?.length ? hero.pilha : [undefined, undefined, undefined];
  return (
    <section aria-labelledby="titulo-pagina" className="overflow-hidden pt-5 pb-16 sm:pt-8 md:pt-14 md:pb-24">
      <div className={`${miolo} grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
        <div data-hero-folha className={`${folha} relative z-10 overflow-hidden shadow-[0_10px_0_-4px_var(--color-borda)]`}>
          <div className="px-5 pt-6 pb-6 sm:px-10 sm:pb-8 md:pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-numeros text-pequeno text-texto-suave">
              {hero.marca && (
                <p translate="no" className="max-sm:hidden">
                  {hero.marca}
                </p>
              )}
              {hero.numero && (
                <p>
                  <span className="sr-only">{hero.numero}</span>
                  <span aria-hidden="true" data-contador={numero}>
                    {hero.numero}
                  </span>
                </p>
              )}
            </div>
            <h1 id="titulo-pagina" className="mt-3 text-h1 font-bold tracking-tight text-balance sm:mt-5 sm:text-display">
              {hero.titulo}
            </h1>
            <p className="mt-4 max-w-2xl text-corpo text-pretty text-texto-suave sm:mt-5">{hero.subtitulo}</p>
            {hero.linhaCaneta && (
              <div className="mt-5 max-w-xl sm:mt-8">
                <p className="font-caneta text-h1 leading-none text-primaria">{hero.linhaCaneta}</p>
                <svg aria-hidden="true" viewBox="0 0 400 16" preserveAspectRatio="none" className="mt-1 h-4 w-full text-primaria">
                  <path data-traco d="M2 10 C 80 4, 160 14, 240 8 S 360 6, 398 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            )}
          </div>
          <Picote />
          <div className="flex flex-col gap-3 px-5 py-6 sm:flex-row sm:px-10">
            <Acao link={hero.ctaPrimario} className={botaoPrimario} />
            {hero.ctaSecundario && <Acao link={hero.ctaSecundario} className={botaoSecundario} />}
          </div>
        </div>

        {/* Pilha de vias já entregues atrás da folha: só decoração, os cases estão na seção Pedidos */}
        <div aria-hidden="true" className="relative hidden h-[26rem] lg:block">
          <Pilha3D cores={pilha}>
          {pilha.map((c, i) => (
            <div
              key={i}
              data-hero-via
              className={`${folha} absolute inset-x-0 top-0 mx-auto h-80 w-72 overflow-hidden shadow-[0_8px_0_-3px_var(--color-borda)] ${giros[i % giros.length]}`}
            >
              <div className="h-20 px-5 pt-4" style={c ? { background: c.fundo, color: c.texto } : undefined}>
                <p className="font-numeros text-pequeno">Nº {String(i + 1).padStart(4, '0')}</p>
                <div className="mt-2 h-3 w-32 rounded-padrao bg-current opacity-60" />
              </div>
              <Picote className="-mt-1.5" />
              <div className="grid gap-3 px-5 pt-4">
                {[0, 1, 2, 3, 4].map((l) => (
                  <div key={l} className="h-px bg-borda" />
                ))}
              </div>
              <p className="absolute right-4 bottom-5 -rotate-6 rounded-carimbo border-2 border-destaque px-2 font-numeros text-pequeno text-destaque">ENTREGUE</p>
            </div>
          ))}
          </Pilha3D>
        </div>
      </div>

      {hero.faixa && (
        <ul className={`${miolo} mt-10 grid gap-x-8 gap-y-3 font-numeros text-pequeno text-texto-suave sm:grid-cols-2 lg:grid-cols-4`}>
          {hero.faixa.map((f) => (
            <li key={f} className="flex items-center gap-3 border-t border-borda pt-3">
              <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-destaque" />
              {f}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function HeroCase({ hero }: { hero: Hero }) {
  return (
    <section aria-labelledby="titulo-pagina" className={`${miolo} pt-8 pb-16 md:pt-14 md:pb-20`}>
      <div data-hero-folha className={`${folha} overflow-hidden shadow-[0_10px_0_-4px_var(--color-borda)]`}>
        <div className="px-5 py-8 sm:px-10 md:py-14" style={{ background: hero.cores!.fundo, color: hero.cores!.texto }}>
          <div className="flex flex-wrap items-center gap-3 font-numeros text-pequeno">
            {hero.numero && <p>{hero.numero}</p>}
            {hero.rascunho && <p className="rounded-carimbo border border-current px-2">rascunho</p>}
          </div>
          <h1 id="titulo-pagina" translate="no" className={`mt-3 max-w-4xl text-h1 font-bold tracking-tight text-balance md:text-display ${classeFonteCase(hero.fonte)}`}>
            {hero.titulo}
          </h1>
          <p className="mt-5 max-w-2xl text-corpo text-pretty">{hero.subtitulo}</p>
        </div>
        <Picote />
        <div className="flex flex-wrap gap-3 px-5 py-6 sm:px-10">
          <Acao link={hero.ctaPrimario} className={botaoPrimario} />
        </div>
      </div>
    </section>
  );
}

function SecaoBanda({ secao }: { secao: Secao }) {
  const Titulo = `h${secao.nivel}` as 'h2' | 'h3';
  return (
    <section id={secao.id} aria-labelledby={`titulo-${secao.id}`} className={`banda-${secao.tom} scroll-mt-4 bg-fundo py-16 text-texto md:py-24`}>
      <div className={miolo}>
        <Titulo id={`titulo-${secao.id}`} className="text-h2 font-bold tracking-tight text-balance md:text-h1">
          {secao.titulo}
        </Titulo>
        <ConteudoSecao conteudo={secao.conteudo} />
      </div>
    </section>
  );
}

const chip = 'inline-flex items-center rounded-carimbo border border-borda bg-superficie px-3 py-1 text-pequeno';

function ConteudoSecao({ conteudo: c }: { conteudo: Conteudo }) {
  switch (c.tipo) {
    case 'vias':
      return (
        <>
          <p className="mt-3 max-w-2xl text-pretty text-texto-suave">{c.intro}</p>
          {c.vias.length ? (
            // Bloco Inteiro Rule: a grade entra de uma vez, nunca card a card
            <div data-revelar className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.vias.map((v) => (
                <Via key={v.slug} via={v} />
              ))}
            </div>
          ) : (
            <div data-revelar className={`${folha} mt-10 p-8 sm:p-10`}>
              <p className="font-numeros text-pequeno text-texto-suave">Nº 0001</p>
              <p className="mt-2 text-h3 font-bold">{c.vazio.titulo}</p>
              <p className="mt-2 max-w-xl text-texto-suave">{c.vazio.texto}</p>
            </div>
          )}
        </>
      );

    case 'quem-faz':
      return (
        <div data-revelar className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className={`${folha} p-6 sm:p-8`}>
            <div className="flex items-center gap-5">
              <Monograma className="size-24 shrink-0 text-texto sm:size-28" />
              <div className="min-w-0">
                <p className="text-h3 font-bold" translate="no">
                  {c.nome}
                </p>
                <p className="text-texto-suave">{c.titulo}</p>
                <p className="mt-1 font-numeros text-pequeno text-texto-suave">{c.local}</p>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.especialidades.map((e) => (
                <li key={e} className={chip}>
                  {e}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-numeros text-pequeno text-texto-suave">{c.perfis.titulo.toUpperCase()}</h3>
            <ul className="mt-1 grid">
              {c.perfis.links.map((l) => (
                <li key={l.href} className="border-b border-borda">
                  <Acao link={l} className={`${link} flex min-h-alvo items-center break-all`} />
                </li>
              ))}
            </ul>
            {c.curriculo && <Acao link={c.curriculo} className={`${botaoPrimario} mt-8 w-full sm:w-auto`} />}
          </div>
          <div>
            <div className="grid gap-4 text-corpo">
              {c.paragrafos.map((p) => (
                <p key={p} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[c.idiomas, c.jeito].map((bloco) => (
                <div key={bloco.titulo} className="border-t border-borda pt-4">
                  <h3 className="font-numeros text-pequeno text-texto-suave">{bloco.titulo.toUpperCase()}</h3>
                  <ul className="mt-2 grid gap-1">
                    {bloco.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'habilidades':
      return (
        <>
          <p className="mt-3 max-w-2xl text-pretty text-texto-suave">{c.intro}</p>
          <ol data-revelar className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {c.grupos.map((g, i) => (
              <li key={g.grupo} className={`${folha} p-4 sm:p-5`}>
                <p className="font-numeros text-pequeno text-texto-suave">ITEM {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-h3 font-bold">{g.grupo}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                  {g.itens.map((item) => (
                    <li key={item} className="inline-flex items-center rounded-carimbo border border-borda bg-fundo px-2 py-0.5 text-pequeno sm:px-3 sm:py-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </>
      );

    case 'historico':
      return (
        <>
          <p className="mt-3 max-w-2xl text-pretty text-texto-suave">{c.intro}</p>
          <ol data-revelar className="relative mt-10 grid gap-8 border-l-2 border-borda pl-6 sm:pl-10">
            {c.itens.map((h) => (
              <li key={h.titulo} className="relative">
                <span aria-hidden="true" className="absolute top-2 -left-[calc(1.5rem+7px)] size-3 rotate-45 bg-destaque sm:-left-[calc(2.5rem+7px)]" />
                <p className="font-numeros text-pequeno text-texto-suave">{h.periodo}</p>
                <h3 className="mt-1 text-h3 font-bold text-balance">{h.titulo}</h3>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-texto-suave">
                  <span>{h.onde}</span>
                  <span className="rounded-carimbo border border-destaque px-2 font-numeros text-pequeno text-destaque">{h.situacao}</span>
                </p>
                {h.itens.length > 0 && (
                  <ul className="mt-3 grid max-w-3xl list-disc gap-1 pl-5 marker:text-destaque">
                    {h.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </>
      );

    case 'lista-pautada': {
      if (c.numerada) {
        return (
          <ol data-revelar className="mt-10 grid gap-6 md:grid-cols-3">
            {c.itens.map((item, i) => (
              <li key={item.nome} className="border-t-2 border-destaque pt-5">
                <span aria-hidden="true" className="font-numeros text-h1 leading-none text-destaque">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-h3 font-bold">{item.nome}</h3>
                <p className="mt-2 text-pretty text-texto-suave">{item.texto}</p>
              </li>
            ))}
          </ol>
        );
      }
      return (
        <>
          {c.intro && <p className="mt-3 max-w-2xl text-pretty text-texto-suave">{c.intro}</p>}
          <div data-revelar className={`${folha} mt-10 overflow-hidden`}>
            <ul className="grid sm:grid-cols-2">
              {c.itens.map((item, i) => (
                <li key={item.nome} className="border-b border-borda p-6 sm:p-8 sm:odd:border-r">
                  <p aria-hidden="true" className="font-numeros text-pequeno text-texto-suave">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 text-h3 font-bold">{item.nome}</h3>
                  <p className="mt-2 text-pretty text-texto-suave">{item.texto}</p>
                </li>
              ))}
            </ul>
            {c.rodape && (
              <p className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8">
                <span className="font-numeros text-pequeno text-texto-suave">TOTAL</span>
                <span className="font-caneta text-h1 leading-none text-primaria">{c.rodape}</span>
              </p>
            )}
          </div>
        </>
      );
    }

    case 'contato':
      return (
        <div data-revelar className={`${folha} mt-10 overflow-hidden`}>
          <div className="p-6 sm:p-10">
            <p className="font-numeros text-pequeno text-texto-suave">PRÓXIMO PEDIDO</p>
            <p className="mt-2 max-w-xl text-h3 text-pretty">{c.intro}</p>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {c.canais.map((l) => (
                <li key={l.href} className="border-b border-borda">
                  <Acao link={l} className={`${link} flex min-h-alvo items-center break-all`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case 'fluxo':
      return <Fluxo etapas={c.etapas} descricao={c.descricao} />;

    case 'texto':
      return (
        <div className="mt-6 grid max-w-3xl gap-4 text-corpo">
          {c.paragrafos.map((p) => (
            <p key={p} className="text-pretty">
              {p}
            </p>
          ))}
        </div>
      );

    case 'itens':
      return (
        <ul data-revelar className="mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
          {c.itens.map((i) => (
            <li key={i} className={`${folha} p-4 text-pretty`}>
              {i}
            </li>
          ))}
        </ul>
      );

    case 'telas':
      return (
        <>
          <ul className="mt-8 grid gap-6">
            {c.screenshots
              .filter((t) => t.dispositivo === 'computador')
              .map((t) => (
                <li key={t.arquivo}>
                  <Tela tela={t} className="w-full rounded-padrao border border-borda" />
                </li>
              ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {c.screenshots
              .filter((t) => t.dispositivo === 'celular')
              .map((t) => (
                <li key={t.arquivo}>
                  <Tela tela={t} className="w-full rounded-padrao border border-borda" />
                </li>
              ))}
          </ul>
        </>
      );

    case 'acao':
      return (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {c.links.map((l, i) => (
            <Acao key={l.href} link={l} className={i === 0 ? botaoPrimario : botaoSecundario} />
          ))}
        </div>
      );
  }
}
