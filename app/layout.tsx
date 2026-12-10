import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { scriptTema } from '@/components/BotaoTema';
import { TransicaoNavegacao } from '@/components/TransicaoNavegacao';
import { jsonLdPessoa, metadataBase } from '@/lib/seo';
import './globals.css';

// O <main id="conteudo"> fica no RenderPagina, depois do cabeçalho (o skip link pula a navegação).
// Direção Talão de Pedido: impresso do talão, numeração e caneta (3 famílias, guardrail 16).
// Fontes no próprio repositório (app/fonts, OFL, latin + latin-ext): o build não depende do Google (ADR 006).
const impresso = localFont({ src: './fonts/schibsted-grotesk.woff2', weight: '400 700', display: 'swap', variable: '--fonte-impresso', adjustFontFallback: 'Arial' });
const numeros = localFont({ src: './fonts/martian-mono.woff2', weight: '400', display: 'swap', variable: '--fonte-numeros', preload: false, adjustFontFallback: false });
const caneta = localFont({ src: './fonts/reenie-beanie.woff2', weight: '400', display: 'swap', variable: '--fonte-caneta', preload: false, adjustFontFallback: false });

// ADR 008: o Pages não deixa configurar cabeçalhos, então a CSP vai por <meta>.
// form-action 'none': o contato só abre o WhatsApp pelo JavaScript (ADR 005). frame-ancestors não vale em <meta>.
const CSP = "base-uri 'self'; object-src 'none'; form-action 'none'";

export const metadata: Metadata = metadataBase();

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6eee4' },
    { media: '(prefers-color-scheme: dark)', color: '#1d1220' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${impresso.variable} ${numeros.variable} ${caneta.variable}`}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPessoa()) }} />
      </head>
      <body id="topo" className="bg-fundo font-impresso text-corpo text-texto antialiased">
        {/* Guardrail 3: primeiro Tab da página pula a navegação (padrão da confeitaria) */}
        <a
          href="#conteudo"
          className="sr-only z-[60] rounded-padrao bg-primaria font-medium text-sobre-primaria focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-alvo focus:items-center focus:px-5"
        >
          Pular para o conteúdo
        </a>
        {children}
        <TransicaoNavegacao />
      </body>
    </html>
  );
}
