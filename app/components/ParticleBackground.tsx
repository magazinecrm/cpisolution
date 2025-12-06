"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
};

type ShiningStar = {
  x: number;
  y: number;
  size: number;
  pulse: number;
  pulseSpeed: number;
};

const PARTICLE_COUNT = 150;
const SHINING_STARS = 7;

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const shiningStarsRef = useRef<ShiningStar[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const initParticles = () => {
      const { width, height } = canvas.getBoundingClientRect();

      particlesRef.current = Array.from({ length: PARTICLE_COUNT }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: 2 + Math.random() * 6,
      }));

      // ⭐ BIG, strong blinking stars
      shiningStarsRef.current = Array.from({ length: SHINING_STARS }).map(
        () => ({
          x: Math.random() * width,
          y: Math.random() * height * 0.7,
          size: 10 + Math.random() * 12,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.03 + Math.random() * 0.04, // MUCH faster blinking
        })
      );
    };

    initParticles();

    const render = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      const shiningStars = shiningStarsRef.current;

      // normal small particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.shadowBlur = p.size * 2;
        ctx.shadowColor = "white";

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.fill();

        ctx.shadowBlur = 0;
      }

      // ⭐ SUPER visible blinking stars
     // ⭐ SUPER visible blinking stars
for (const star of shiningStars) {
  star.pulse += star.pulseSpeed;

  // Very strong blinking
  const base = Math.abs(Math.sin(star.pulse));
  const intensity = 0.4 + base * 0.6; // 40% → 100% brightness

  ctx.shadowBlur = star.size * 8;
  ctx.shadowColor = `rgba(255,255,255,${intensity})`;

  ctx.beginPath();
  ctx.arc(star.x, star.y, star.size * (1 + base * 0.4), 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,255,255,${intensity})`;
  ctx.fill();

  // sparkle cross
  ctx.strokeStyle = `rgba(255,255,255,${intensity})`;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(star.x - star.size * 2.5, star.y);
  ctx.lineTo(star.x + star.size * 2.5, star.y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(star.x, star.y - star.size * 2.5);
  ctx.lineTo(star.x, star.y + star.size * 2.5);
  ctx.stroke();
}
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

return (
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <canvas ref={canvasRef} className="h-full w-full" />
    
    {/* Softer overlay so stars become visible */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b 
      from-black/10 via-transparent to-black/20" />
  </div>
);
}

export default ParticleBackground;