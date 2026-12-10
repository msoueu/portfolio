import type { Conteudo, Hero, Pagina, Secao } from '@/lib/builders/tipos';
import { classeFonteCase } from '@/lib/fontes-casos';
import { Acao } from './Acao';
import { BotaoWhatsApp } from './BotaoWhatsApp';
import { Cabecalho } from './Cabecalho';
import { botaoPrimario, botaoSecundario, folha, link, miolo } from './estilos';
import { Picote } from './Picote';
import { Rodape } from './Rodape';
import { Tela } from './Tela';
import { Via } from './Via';

/** Única ponte entre a descrição montada pelo PortfolioDirector e o HTML (ADR 001). */
export function RenderPagina({ pagina }: { pagina: Pagina }) {
  return (
    <>
      <Cabecalho dados={pagina.cabecalho} />
      <main id="conteudo" tabIndex={-1}>
        <HeroFolha hero={pagina.hero} />
        {pagina.secoes.map((s) => (
          <SecaoFolha key={s.id} secao={s} />
        ))}
      </main>
      <Rodape dados={pagina.rodape} />
      <BotaoWhatsApp link={pagina.whatsapp} />
    </>
  );
}

function HeroFolha({ hero }: { hero: Hero }) {
  const doCase = Boolean(hero.cores);
  return (
    <section aria-labelledby="titulo-pagina" className={`${miolo} pt-8 md:pt-14`}>
      <div className={`${folha} overflow-hidden`}>
        <div className="px-5 py-8 sm:px-10 md:py-14" style={hero.cores ? { background: hero.cores.fundo, color: hero.cores.texto } : undefined}>
          <div className="flex flex-wrap items-center gap-3">
            {hero.numero && <p className={`font-numeros text-pequeno ${doCase ? '' : 'text-texto-suave'}`}>{hero.numero}</p>}
            {hero.rascunho && <p className="rounded-carimbo border border-current px-2 font-numeros text-pequeno">rascunho</p>}
          </div>
          <h1
            id="titulo-pagina"
            translate={doCase ? 'no' : undefined}
            className={`mt-3 max-w-4xl text-h1 font-bold tracking-tight text-balance md:text-display ${classeFonteCase(hero.fonte)}`}
          >
            {hero.titulo}
          </h1>
          <p className="mt-5 max-w-2xl text-corpo">{hero.subtitulo}</p>
          {hero.linhaCaneta && (
            <p className="mt-8 max-w-xl border-b-2 border-borda pb-1 font-caneta text-h1 leading-none text-primaria">{hero.linhaCaneta}</p>
          )}
        </div>
        <Picote />
        <div className="flex flex-wrap gap-3 px-5 py-6 sm:px-10">
          <Acao link={hero.ctaPrimario} className={botaoPrimario} />
          {hero.ctaSecundario && <Acao link={hero.ctaSecundario} className={botaoSecundario} />}
        </div>
      </div>
    </section>
  );
}

function SecaoFolha({ secao }: { secao: Secao }) {
  const Titulo = `h${secao.nivel}` as 'h2' | 'h3';
  return (
    <section id={secao.id} aria-labelledby={`titulo-${secao.id}`} className={`${miolo} scroll-mt-6 pt-16 md:pt-24`}>
      <Titulo id={`titulo-${secao.id}`} className="text-h2 font-bold tracking-tight text-balance">
        {secao.titulo}
      </Titulo>
      <ConteudoSecao conteudo={secao.conteudo} />
    </section>
  );
}

function ConteudoSecao({ conteudo: c }: { conteudo: Conteudo }) {
  switch (c.tipo) {
    case 'vias':
      return (
        <>
          <p className="mt-3 max-w-2xl text-texto-suave">{c.intro}</p>
          {c.vias.length ? (
            // Bloco Inteiro Rule: a grade entra de uma vez, nunca card a card
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.vias.map((v) => (
                <Via key={v.slug} via={v} />
              ))}
            </div>
          ) : (
            <div className={`${folha} mt-8 p-8`}>
              <p className="text-h3 font-bold">{c.vazio.titulo}</p>
              <p className="mt-2 text-texto-suave">{c.vazio.texto}</p>
            </div>
          )}
        </>
      );
    case 'lista-pautada': {
      const Lista = c.numerada ? 'ol' : 'ul';
      return (
        <>
          {c.intro && <p className="mt-3 max-w-2xl text-texto-suave">{c.intro}</p>}
          <div className={`${folha} mt-8`}>
            <Lista className="divide-y divide-borda">
              {c.itens.map((item, i) => (
                <li key={item.nome} className="grid gap-1 px-5 py-5 sm:grid-cols-[4rem_1fr] sm:px-8">
                  <span aria-hidden="true" className="font-numeros text-pequeno text-texto-suave">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-h3 font-bold">{item.nome}</p>
                    <p className="mt-1 max-w-2xl text-texto-suave">{item.texto}</p>
                  </div>
                </li>
              ))}
            </Lista>
            {c.rodape && <p className="border-t border-borda px-5 py-4 font-numeros text-pequeno text-texto-suave sm:px-8">{c.rodape}</p>}
          </div>
        </>
      );
    }
    case 'contato':
      return (
        <div className={`${folha} mt-8 p-5 sm:p-8`}>
          <p className="text-texto-suave">{c.intro}</p>
          <ul className="mt-4 grid gap-1">
            {c.canais.map((l) => (
              <li key={l.href}>
                <Acao link={l} className={`${link} inline-flex min-h-alvo items-center break-all`} />
              </li>
            ))}
          </ul>
        </div>
      );
    case 'texto':
      return (
        <div className="mt-4 grid max-w-3xl gap-4">
          {c.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );
    case 'itens':
      return (
        <ul className="mt-4 grid max-w-3xl list-disc gap-2 pl-6 marker:text-texto-suave">
          {c.itens.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case 'telas':
      return (
        <>
          <ul className="mt-6 grid gap-6">
            {c.screenshots.filter((t) => t.dispositivo === 'computador').map((t) => (
              <li key={t.arquivo}>
                <Tela tela={t} className="w-full rounded-padrao border border-borda" />
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {c.screenshots.filter((t) => t.dispositivo === 'celular').map((t) => (
              <li key={t.arquivo}>
                <Tela tela={t} className="w-full rounded-padrao border border-borda" />
              </li>
            ))}
          </ul>
        </>
      );
    case 'acao':
      return (
        <div className="mt-6 flex flex-wrap gap-3">
          {c.links.map((l, i) => (
            <Acao key={l.href} link={l} className={i === 0 ? botaoPrimario : botaoSecundario} />
          ))}
        </div>
      );
  }
}
