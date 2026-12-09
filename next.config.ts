import type { NextConfig } from 'next';

// ADR 008: site 100% estático no GitHub Pages. No Pages o endereço é /portfolio; local fica vazio.
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: base,
  assetPrefix: base || undefined,
  trailingSlash: true,
  // O Pages não otimiza imagens; os screenshots já saem prontos em AVIF/WebP (E1-07)
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
