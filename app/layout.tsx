import type { Metadata } from 'next';
import './globals.css';

// ADR 008: o Pages não deixa configurar cabeçalhos, então a CSP vai por <meta>.
// form-action 'none': o contato só abre o WhatsApp pelo JavaScript (ADR 005). frame-ancestors não vale em <meta>.
const CSP = "base-uri 'self'; object-src 'none'; form-action 'none'";

export const metadata: Metadata = {
  title: 'Emylaine Felix · Portfólio',
  description: 'Sites sob medida com foco em UI/UX.',
  referrer: 'strict-origin-when-cross-origin',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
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
