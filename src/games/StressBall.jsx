
import React, { useRef, useEffect, useState } from "react";

const StressBall = () => {
  const canvasRef = useRef(null);
  const [squeezeCount, setSqueezeCount] = useState(0);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 420;
    canvas.height = 420;

    let raf = null;
    let squishAnimProgress = 0;
    let isSqueezing = false;

    const drawBall = (squishFactor = 1) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft background
      ctx.fillStyle = "#ecfdf5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, squishFactor);

      ctx.shadowBlur = 35;
      ctx.shadowColor = "#10b981";
      ctx.beginPath();
      ctx.arc(0, 0, 125, 0, Math.PI * 2);
      ctx.fillStyle = "#10b981";
      ctx.fill();

      // Gloss
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(-38, -45, 48, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const animateParticles = () => {
      ctx.save();
      particlesRef.current.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35; // gravity
        p.life -= 0.022;

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 7, 7);
      });
      ctx.restore();

      // Clean up dead particles
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
    };

    const gameLoop = () => {
      drawBall(isSqueezing ? 0.65 + Math.sin(squishAnimProgress) * 0.15 : 1);
      animateParticles();

      if (isSqueezing) {
        squishAnimProgress += 0.22;
        if (squishAnimProgress > Math.PI) isSqueezing = false;
      }

      raf = requestAnimationFrame(gameLoop);
    };

    const squeeze = () => {
      setSqueezeCount((c) => c + 1);
      isSqueezing = true;
      squishAnimProgress = 0;

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      for (let i = 0; i < 42; i++) {
        const angle = Math.random() * Math.PI * 2;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * (7 + Math.random() * 11),
          vy: Math.sin(angle) * (7 + Math.random() * 11) - 9,
          life: 1.2,
          color: `hsl(${100 + Math.random() * 40}, 95%, 65%)`,
        });
      }
    };

    const onClick = () => squeeze();

    drawBall();
    gameLoop();

    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-emerald-500 mb-6">Stress Ball</h2>
      <div className="mb-3 text-2xl font-mono text-emerald-600">Squeezed {squeezeCount} times</div>

      <canvas
        ref={canvasRef}
        className="rounded-3xl border-8 border-emerald-300/40 shadow-2xl cursor-pointer active:scale-95 transition-transform"
      />

      <p className="mt-6 max-w-xs text-center text-sm text-gray-400">
        Click the ball as hard as you want. Watch the stress literally fly away.
      </p>
    </div>
  );
};

export default StressBall;