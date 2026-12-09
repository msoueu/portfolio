import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Emylaine Felix · Portfólio',
  description: 'Sites sob medida com foco em UI/UX.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="bg-fundo text-texto antialiased">
        {/* Guardrail 3: primeiro Tab da página pula a navegação (padrão da confeitaria) */}
        <a
          href="#conteudo"
          className="sr-only z-[60] rounded-full bg-destaque px-5 py-3 font-semibold text-fundo focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
