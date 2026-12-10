'use client';
import { useEffect, useRef, useState } from 'react';
import type * as Three from 'three';

type Cores = { fundo: string; texto: string; destaque: string } | undefined;

/**
 * Pilha de vias em 3D no hero (ADR 004, regra de carregamento):
 * - só computador (largura ≥ 1024, hover e ponteiro fino) e nunca com prefers-reduced-motion;
 * - three do npm por import dinâmico, depois que a página fica ociosa (não entra no LCP, sem CDN, CSP intacta);
 * - a pilha em DOM (children) é a reserva estática: fica até a cena estar pronta e volta se o WebGL faltar ou falhar;
 * - canvas aria-hidden, fora da ordem de foco, ao lado do texto (nunca atrás dele);
 * - pausa com a aba oculta ou fora da tela e descarta tudo ao desmontar.
 */
export function Pilha3D({ cores, children }: { cores: Cores[]; children: React.ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const pode =
      matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      temWebGL();
    if (!pode || !caixa.current) return;

    let cancelado = false;
    let desmontar = () => {};
    const iniciar = async () => {
      try {
        const THREE = await import('three');
        if (cancelado || !caixa.current) return;
        desmontar = montar(THREE, caixa.current, cores, (ok) => !cancelado && setPronto(ok));
      } catch {
        setPronto(false); // a reserva em DOM continua
      }
    };
    // Safari não tem requestIdleCallback: cai para um atraso curto
    const temOcioso = typeof window.requestIdleCallback === 'function';
    const ocioso = temOcioso ? window.requestIdleCallback(iniciar, { timeout: 2500 }) : globalThis.setTimeout(iniciar, 1200);
    return () => {
      cancelado = true;
      if (temOcioso) window.cancelIdleCallback(ocioso as number);
      else globalThis.clearTimeout(ocioso);
      desmontar();
    };
  }, [cores]);

  return (
    <div ref={caixa} className="relative h-full w-full" data-pilha-3d={pronto ? 'cena' : 'reserva'}>
      <div className={pronto ? 'invisible' : undefined}>{children}</div>
    </div>
  );
}

/** Testa o WebGL sem deixar erro no console quando ele não existe. */
function temWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function lerToken(nome: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${nome}`).trim();
}

function montar(THREE: typeof Three, caixa: HTMLDivElement, cores: Cores[], avisar: (pronto: boolean) => void): () => void {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.tabIndex = -1;
  canvas.dataset.pilha3d = '';
  canvas.className = 'pointer-events-none absolute inset-0 h-full w-full';
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 9.5);

  const geometrias: Three.BufferGeometry[] = [];
  const materiais: Three.MeshBasicMaterial[] = [];
  const plano = (w: number, h: number) => {
    const g = new THREE.PlaneGeometry(w, h);
    geometrias.push(g);
    return g;
  };
  const material = (cor: string) => {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(cor || '#000') });
    materiais.push(m);
    return m;
  };

  // Materiais que seguem o tema (claro, escuro e o botão de tema)
  const papel = material(lerToken('superficie'));
  const sombra = material(lerToken('borda'));
  const pauta = material(lerToken('borda'));
  const carimbo = material(lerToken('destaque'));
  const caneta = material(lerToken('primaria'));
  const atualizarTema = () => {
    papel.color.set(lerToken('superficie'));
    sombra.color.set(lerToken('borda'));
    pauta.color.set(lerToken('borda'));
    carimbo.color.set(lerToken('destaque'));
    caneta.color.set(lerToken('primaria'));
  };

  const pilha = new THREE.Group();
  const giros = [-0.11, 0.05, 0.16];
  for (let i = 0; i < 3; i++) {
    const via = new THREE.Group();
    const sombraVia = new THREE.Mesh(plano(2.6, 3.4), sombra);
    sombraVia.position.set(0.06, -0.1, -0.01);
    const folha = new THREE.Mesh(plano(2.6, 3.4), papel);
    const topo = new THREE.Mesh(plano(2.6, 0.85), cores[i] ? material(cores[i]!.fundo) : caneta);
    topo.position.set(0, 1.275, 0.005);
    via.add(sombraVia, folha, topo);
    for (let l = 0; l < 5; l++) {
      const linha = new THREE.Mesh(plano(2.1, 0.025), pauta);
      linha.position.set(0, 0.45 - l * 0.38, 0.006);
      via.add(linha);
    }
    const selo = new THREE.Mesh(plano(0.9, 0.3), carimbo);
    selo.position.set(0.65, -1.35, 0.007);
    selo.rotation.z = -0.12;
    via.add(selo);
    via.position.set(-0.7 + i * 0.75, 0.25 - i * 0.25, i * 0.25);
    via.rotation.z = giros[i];
    pilha.add(via);
  }
  cena.add(pilha);

  const redimensionar = () => {
    const { width, height } = caixa.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
  };

  // Reage leve ao ponteiro e à rolagem; só transform da cena, nada de texto
  const alvo = { x: 0, y: 0 };
  const aoMover = (e: PointerEvent) => {
    alvo.x = (e.clientX / innerWidth - 0.5) * 2;
    alvo.y = (e.clientY / innerHeight - 0.5) * 2;
  };

  let visivel = true;
  let quadro = 0;
  let rodando = false;
  const inicio = performance.now();
  const desenhar = () => {
    quadro = 0;
    if (!visivel || document.hidden) {
      rodando = false;
      return;
    }
    const t = (performance.now() - inicio) / 1000;
    pilha.rotation.y += (alvo.x * 0.28 - pilha.rotation.y) * 0.06;
    pilha.rotation.x += (alvo.y * 0.16 - pilha.rotation.x) * 0.06;
    pilha.position.y = Math.sin(t * 0.8) * 0.06 + Math.min(scrollY, 600) * 0.0012;
    renderer.render(cena, camera);
    quadro = requestAnimationFrame(desenhar);
  };
  const continuar = () => {
    if (!rodando && visivel && !document.hidden) {
      rodando = true;
      quadro = requestAnimationFrame(desenhar);
    }
  };

  const obsTela = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    continuar();
  });
  const obsTamanho = new ResizeObserver(redimensionar);
  const obsTema = new MutationObserver(atualizarTema);
  const temaSistema = matchMedia('(prefers-color-scheme: dark)');

  // Perda de contexto: volta para a reserva em DOM
  const aoPerderContexto = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(quadro);
    canvas.remove();
    avisar(false);
  };

  try {
    redimensionar();
    caixa.append(canvas);
    renderer.render(cena, camera);
  } catch {
    renderer.dispose();
    return () => {};
  }

  canvas.addEventListener('webglcontextlost', aoPerderContexto);
  addEventListener('pointermove', aoMover, { passive: true });
  document.addEventListener('visibilitychange', continuar);
  temaSistema.addEventListener('change', atualizarTema);
  obsTela.observe(caixa);
  obsTamanho.observe(caixa);
  obsTema.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
  continuar();
  avisar(true);

  return () => {
    cancelAnimationFrame(quadro);
    removeEventListener('pointermove', aoMover);
    document.removeEventListener('visibilitychange', continuar);
    temaSistema.removeEventListener('change', atualizarTema);
    canvas.removeEventListener('webglcontextlost', aoPerderContexto);
    obsTela.disconnect();
    obsTamanho.disconnect();
    obsTema.disconnect();
    geometrias.forEach((g) => g.dispose());
    materiais.forEach((m) => m.dispose());
    renderer.dispose();
    canvas.remove();
  };
}
