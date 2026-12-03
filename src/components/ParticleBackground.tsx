import { useEffect, useRef } from 'react';

interface ParticleBackgroundProps {
  /** Cor das partículas em formato rgba, ex: '106, 183, 255' (sem o alpha) */
  colorRgb?: string;
  /** Quantidade de partículas — mantenha baixo, isso roda em várias seções ao mesmo tempo */
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  baseOpacity: number;
  speedX: number;
  speedY: number;
  phase: number;
}

/**
 * Fundo de partículas flutuantes em <canvas>, leve o suficiente para existir
 * em várias seções simultaneamente (ao contrário de recriar cenas Three.js
 * por seção, que pesaria muito o site inteiro).
 *
 * A animação só roda enquanto a seção está visível na tela (IntersectionObserver),
 * e é desativada por completo se o usuário tiver prefers-reduced-motion ativado.
 */
export default function ParticleBackground({
  colorRgb = '106, 183, 255',
  density = 36,
  className = '',
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    function criarParticulas() {
      if (!canvas) return;
      particlesRef.current = Array.from({ length: density }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.7,
        speedX: (Math.random() - 0.5) * 0.32,
        speedY: (Math.random() - 0.5) * 0.32,
        baseOpacity: Math.random() * 0.4 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function desenharFrameEstatico() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${p.baseOpacity})`;
        ctx.fill();
      });
    }

    function animar(time: number) {
      if (!canvas || !ctx || !isVisibleRef.current) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Brilho pulsante suave (shimmer) — cada partícula pulsa fora de
        // sincronia com as outras, graças à fase aleatória individual.
        const shimmer = Math.sin(time * 0.0015 + p.phase) * 0.25 + 0.75;
        const raioAtual = p.radius * (0.85 + shimmer * 0.3);

        ctx.beginPath();
        ctx.arc(p.x, p.y, raioAtual, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${p.baseOpacity * shimmer})`;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animar);
    }

    resize();
    criarParticulas();

    if (prefersReduced) {
      desenharFrameEstatico();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      criarParticulas();
      if (prefersReduced) desenharFrameEstatico();
    });
    resizeObserver.observe(container);

    // A animação só roda com a seção em tela — evita gastar CPU/bateria
    // com dezenas de canvases animando fora da viewport ao mesmo tempo.
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !prefersReduced) {
          animationRef.current = requestAnimationFrame(animar);
        } else if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colorRgb, density]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
// Antryon - Identificacao: fundo visual com particulas reutilizavel.
