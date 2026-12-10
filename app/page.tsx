// Amostra mínima da direção Talão de Pedido, só para validar tokens e fontes (E2-09).
// A home de verdade nasce do PortfolioDirector na Etapa 3 (ADR 001).
export default function Home() {
  return (
    <div className="grid min-h-dvh place-items-center p-8">
      <div className="rounded-padrao border border-borda bg-superficie p-8">
        <p className="font-numeros text-pequeno text-texto-suave">Nº 0001</p>
        <h1 className="mt-2 text-h1 font-bold tracking-tight">Portfólio em construção</h1>
        <p className="mt-4 font-caneta text-h1 text-primaria">quase pronto</p>
      </div>
    </div>
  );
}
