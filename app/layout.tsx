import type { Metadata, Viewport } from 'next';
import { Martian_Mono, Reenie_Beanie, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

// Direção Talão de Pedido: impresso do talão, numeração e caneta (3 famílias, guardrail 16)
const impresso = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '700'], display: 'swap', variable: '--fonte-impresso' });
const numeros = Martian_Mono({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--fonte-numeros', preload: false });
const caneta = Reenie_Beanie({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--fonte-caneta', preload: false });

// ADR 008: o Pages não deixa configurar cabeçalhos, então a CSP vai por <meta>.
// form-action 'none': o contato só abre o WhatsApp pelo JavaScript (ADR 005). frame-ancestors não vale em <meta>.
const CSP = "base-uri 'self'; object-src 'none'; form-action 'none'";

export const metadata: Metadata = {
  title: 'Emylaine Felix · Portfólio',
  description: 'Sites sob medida com foco em UI/UX.',
  referrer: 'strict-origin-when-cross-origin',
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f5' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1530' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${impresso.variable} ${numeros.variable} ${caneta.variable}`}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body className="bg-fundo font-impresso text-corpo text-texto antialiased">
        {/* Guardrail 3: primeiro Tab da página pula a navegação (padrão da confeitaria) */}
        <a
          href="#conteudo"
          className="sr-only z-[60] rounded-padrao bg-primaria font-medium text-sobre-primaria focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-alvo focus:items-center focus:px-5"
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
