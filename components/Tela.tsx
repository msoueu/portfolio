import { asset } from '@/lib/asset';
import type { Screenshot } from '@/lib/tipos';

const tamanho = { computador: { width: 1440, height: 900 }, celular: { width: 780, height: 1688 } };

/** Screenshot otimizado (E1-07): AVIF com WebP de reserva. */
export function Tela({ tela, className = '', prioridade = false }: { tela: Screenshot; className?: string; prioridade?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={asset(`/${tela.arquivo}.avif`)} />
      <img src={asset(`/${tela.arquivo}.webp`)} alt={tela.alt} {...tamanho[tela.dispositivo]} loading={prioridade ? 'eager' : 'lazy'} decoding="async" className={className} />
    </picture>
  );
}
