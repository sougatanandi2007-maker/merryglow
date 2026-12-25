import React, { useEffect, useRef } from 'react';
import { SnowIntensity } from '../types/gift';

interface SnowfallProps {
  intensity: SnowIntensity;
  reducedMotion?: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayOffset: number;
  isGolden: boolean;
}

const INTENSITY_COUNTS: Record<Exclude<SnowIntensity, 'off'>, { mobile: number; desktop: number; speedMult: number }> = {
  gentle: { mobile: 24, desktop: 42, speedMult: 0.72 },
  classic: { mobile: 45, desktop: 78, speedMult: 1 },
  heavy: { mobile: 75, desktop: 125, speedMult: 1.35 },
};

export const Snowfall: React.FC<SnowfallProps> = ({
  intensity,
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (intensity === 'off' || reducedMotion) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const cfg = INTENSITY_COUNTS[intensity];
    const flakeCount = width < 640 ? cfg.mobile : cfg.desktop;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: idx % 6 === 0 ? Math.random() * 2.2 + 1.8 : Math.random() * 2.1 + 0.9,
      speedY: (Math.random() * 0.65 + 0.35) * cfg.speedMult,
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: idx % 6 === 0 ? Math.random() * 0.38 + 0.22 : Math.random() * 0.55 + 0.25,
      swayOffset: Math.random() * Math.PI * 2,
      isGolden: idx % 6 === 0,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(tick + flake.swayOffset) * 0.28;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        if (flake.isGolden) {
          ctx.fillStyle = `rgba(243, 200, 113, ${flake.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(243, 200, 113, 0.55)';
        } else {
          ctx.fillStyle = `rgba(253, 248, 238, ${flake.opacity})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      ctx.shadowBlur = 0;
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    window.addEventListener('resize', setCanvasSize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [intensity, reducedMotion]);

  if (intensity === 'off' || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
};
