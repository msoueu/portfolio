'use client';
import { useEffect } from 'react';

/**
 * Movimento do talão (E2-07), como na confeitaria: GSAP + ScrollTrigger com a rolagem nativa.
 * - Só transform e opacity (guardrail 19); grade entra como bloco inteiro (guardrail 21).
 * - Import dinâmico (guardrail 22): o GSAP não pesa a primeira carga.
 * - prefers-reduced-motion: nada roda, tudo fica no estado final (guardrail 8). Sem JS, idem.
 */
export function Movimento() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let desfazer = () => {};
    let cancelado = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelado) return;
      gsap.registerPlugin(ScrollTrigger);

      // Só anima o que existe na página (a pilha e o traço só estão na home): nada de aviso do GSAP no console
      const todos = (seletor: string) => gsap.utils.toArray<HTMLElement>(seletor);
      const ctx = gsap.context(() => {
        // Hero: a folha entra e as vias de trás se abrem em leque
        const folha = todos('[data-hero-folha]');
        if (folha.length) gsap.from(folha, { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' });
        const vias = todos('[data-hero-via]');
        if (vias.length) gsap.from(vias, { y: 40, rotate: 0, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.1 });

        // Traço de caneta que se desenha sob "seu negócio aqui"
        todos('[data-traco]').forEach((el) => {
          const p = el as unknown as SVGPathElement;
          const tamanho = p.getTotalLength();
          gsap.fromTo(p, { strokeDasharray: tamanho, strokeDashoffset: tamanho }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', delay: 0.5 });
        });

        // Nº que conta até o próximo pedido (o número certo já está no HTML e para o leitor de tela)
        todos('[data-contador]').forEach((el) => {
          const fim = Number(el.dataset.contador);
          const n = { v: 1 };
          gsap.to(n, { v: fim, duration: 0.9, ease: 'power1.out', snap: { v: 1 }, onUpdate: () => (el.textContent = `Nº ${String(n.v).padStart(4, '0')}`) });
        });

        // Blocos que entram uma vez ao aparecer, e o carimbo que bate depois
        todos('[data-revelar]').forEach((bloco) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: bloco, start: 'top 85%', once: true } });
          tl.from(bloco, { y: 24, opacity: 0, duration: 0.6, ease: 'power3.out' });
          const carimbos = bloco.querySelectorAll('[data-carimbo]');
          if (carimbos.length) tl.from(carimbos, { scale: 1.6, rotate: -14, opacity: 0, duration: 0.35, ease: 'back.out(2)', stagger: 0.1 }, '-=0.1');
        });
      });
      desfazer = () => ctx.revert();
    })();

    return () => {
      cancelado = true;
      desfazer();
    };
  }, []);

  return null;
}
