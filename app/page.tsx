"use client";
import ParticleBackground from "../components/ParticleBackground";
import { useEffect, useRef } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let animationFrameId: number;

    let particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const numParticles = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    // init particles
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // bounce on edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // draw particle
        ctx.fillStyle = "rgba(150,150,150,0.4)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

      {/* Particle Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 -z-10"
      />

      {/* Main Content */}
      <main className="max-w-3xl w-full px-8 py-20 flex flex-col items-start gap-10 relative z-10">

        <h1 className="text-4xl font-bold text-black dark:text-white">
          CPISolution — Research Hub
        </h1>

        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-7">
          Exploring breakthroughs in Artificial Intelligence, Genetics, Stem Cell 
          Research, Cell Reprogramming, and Emerging Science.
        </p>

        {/* Links */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-4">
          <a href="/ai" className="px-6 py-3 rounded-lg bg-black text-white dark:bg-white dark:text-black font-medium hover:opacity-80 transition">
            AI Research
          </a>
          <a href="/genetics" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Genetics
          </a>
          <a href="/health" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Stem Cells
          </a>
          <a href="/cell" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Cell Reprogramming
          </a>
          <a href="/Sciencenews" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Science News
          </a>
          <a href="/Da" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Daily Activity
          </a>
          <a href="/Contactus" className="px-6 py-3 rounded-lg border border-zinc-400 dark:border-zinc-600 text-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition">
            Contact Us
          </a>
        </div>

        <p className="pt-10 text-sm text-zinc-500 dark:text-zinc-600">
          Built with Next.js, Tailwind CSS, and modern web technologies.
        </p>

      </main>
    </div>
  );
}