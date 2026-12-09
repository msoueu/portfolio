import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Emylaine Felix · Portfólio',
  description: 'Sites sob medida com foco em UI/UX.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="bg-fundo text-texto antialiased">{children}</body>
    </html>
  );
}
