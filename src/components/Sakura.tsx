import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  hue: number;
}

export default function Sakura({ density = 22 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let petals: Petal[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (anywhere: boolean): Petal => ({
      x: Math.random() * canvas.width,
      y: anywhere ? Math.random() * canvas.height : -20 * dpr,
      size: (4 + Math.random() * 7) * dpr,
      speedY: (0.25 + Math.random() * 0.6) * dpr,
      sway: (12 + Math.random() * 26) * dpr,
      swaySpeed: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.25 + Math.random() * 0.45,
      hue: 335 + Math.random() * 15,
    });

    petals = Array.from({ length: density }, () => spawn(true));

    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        const x = p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway;
        if (p.y > canvas.height + 30 * dpr) petals[i] = spawn(false);

        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = `hsl(${p.hue} 85% 82%)`;
        ctx.beginPath();
        // petal shape: two quadratic curves with a notch
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.4, p.size * 0.55, p.size * 0.5);
        ctx.quadraticCurveTo(p.size * 0.25, p.size, 0, p.size * 0.75);
        ctx.quadraticCurveTo(-p.size * 0.25, p.size, -p.size * 0.55, p.size * 0.5);
        ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.4, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return <canvas ref={ref} className="sakura-canvas" aria-hidden="true" />;
}
