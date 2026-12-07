
import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
}

const ROYAL_COLORS = ['#F6E3A1', '#D4AF37', '#F59E0B', '#EA580C', '#FDE68A'];

interface FireworksBackdropProps {
  intensity?: 'subtle' | 'celebration';
  className?: string;
  active?: boolean;
}

export const FireworksBackdrop: React.FC<FireworksBackdropProps> = ({
  intensity = 'subtle',
  className = '',
  active = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let secondBurstTimeout: number | undefined; let thirdBurstTimeout: number | undefined;

    const particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (cx?: number, cy?: number) => {
      if (width <= 0 || height <= 0) return;

      const x = cx ?? width * (0.14 + Math.random() * 0.72);
      const y = cy ?? height * (0.12 + Math.random() * 0.45);

      const count = intensity === 'celebration' ? 76 : 32;
      const baseColor =
        ROYAL_COLORS[Math.floor(Math.random() * ROYAL_COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle =
          (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;

        const speed =
          (intensity === 'celebration' ? 2.2 : 1.1) +
          Math.random() * 2.4;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: intensity === 'celebration' ? 0.008 + Math.random() * 0.008 : 0.011 + Math.random() * 0.01,
          radius: intensity === 'celebration' ? 1.6 + Math.random() * 2.2 : 1.3 + Math.random() * 1.8,
          color: i % 3 === 0 ? '#F6E3A1' : baseColor,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Initial golden celebration when the invitation button is clicked.
    spawnBurst(width * 0.25, height * 0.26);
    spawnBurst(width * 0.75, height * 0.24);

    secondBurstTimeout = window.setTimeout(() => {
      spawnBurst(width * 0.5, height * 0.3);
      spawnBurst(width * 0.82, height * 0.38);
    }, 260);

    thirdBurstTimeout = window.setTimeout(() => {
      spawnBurst(width * 0.5, height * 0.18);
    }, 620);

    const spawnIntervalMs = intensity === 'celebration' ? 850 : 1550;

    const intervalId = window.setInterval(() => {
      spawnBurst();
    }, spawnIntervalMs);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.028;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = intensity === 'celebration' ? 12 : 5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
      window.clearTimeout(secondBurstTimeout);
      window.clearTimeout(thirdBurstTimeout);
      window.removeEventListener('resize', resize);
    };
  }, [active, intensity, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
