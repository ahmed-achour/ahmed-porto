
import React, { useRef, useEffect, useState } from "react";

const BubblePopper = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const bubblesRef = useRef([]);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 820;
    canvas.height = 560;

    let lastSpawn = Date.now();

    const spawnBubble = () => {
      bubblesRef.current.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 40,
        r: 18 + Math.random() * 28,
        vx: (Math.random() - 0.5) * 3,
        vy: -3.5 - Math.random() * 4,
        hue: 170 + Math.random() * 80,
      });
    };

    const createPopParticles = (x, y, hue) => {
      for (let i = 0; i < 28; i++) {
        const angle = Math.random() * Math.PI * 2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * (5 + Math.random() * 9),
          vy: Math.sin(angle) * (5 + Math.random() * 9),
          life: 1,
          hue,
        });
      }
    };

    const draw = () => {
      // Calm gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(1, "#1e2937");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update & draw bubbles
      for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
        const b = bubblesRef.current[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy -= 0.08; // gentle rise

        ctx.save();
        ctx.shadowBlur = 25;
        ctx.shadowColor = `hsl(${b.hue}, 85%, 75%)`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${b.hue}, 85%, 75%)`;
        ctx.fill();
        // Inner highlight
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (b.y < -50) bubblesRef.current.splice(i, 1);
      }

      // Particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.028;
        p.vy += 0.3; // gravity

        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = `hsl(${p.hue}, 90%, 80%)`;
        ctx.fillRect(p.x, p.y, 5, 5);
        ctx.restore();

        if (p.life <= 0) particlesRef.current.splice(i, 1);
      }

      // Spawn new bubbles
      if (Date.now() - lastSpawn > 180) {
        spawnBubble();
        if (Math.random() > 0.6) spawnBubble();
        lastSpawn = Date.now();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
        const b = bubblesRef.current[i];
        const dx = mx - b.x;
        const dy = my - b.y;
        if (dx * dx + dy * dy < b.r * b.r) {
          setScore((s) => s + Math.round(b.r));
          createPopParticles(b.x, b.y, b.hue);
          bubblesRef.current.splice(i, 1);
          return;
        }
      }
    };

    // Initial bubbles
    for (let i = 0; i < 8; i++) spawnBubble();

    canvas.addEventListener("click", handleClick);
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex w-full max-w-[820px] items-center justify-between">
        <h2 className="text-4xl font-bold text-cyan-300">Bubble Popper</h2>
        <div className="flex items-center gap-6">
          <div className="rounded-2xl bg-white/10 px-7 py-2 font-mono text-3xl font-semibold text-white">
            {score}
          </div>
          <button
            onClick={() => {
              setScore(0);
              bubblesRef.current = [];
              particlesRef.current = [];
            }}
            className="rounded-2xl bg-white/10 px-6 py-3 text-sm font-medium hover:bg-white/20"
          >
            Reset
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="rounded-3xl border-8 border-cyan-300/30 shadow-2xl"
        style={{ maxWidth: "100%", height: "auto" }}
      />

      <p className="mt-6 max-w-md text-center text-sm text-gray-400">
        Click the bubbles. The more you pop, the calmer you feel. Perfect 30-second break.
      </p>
    </div>
  );
};

export default BubblePopper;