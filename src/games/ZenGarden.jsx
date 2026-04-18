
import React, { useRef, useEffect } from "react";

const ZenGarden = () => {
  const canvasRef = useRef(null);
  const pathsRef = useRef([]);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 820;
    canvas.height = 560;

    const sandColor = "#e8d9c2";
    const rakeColor = "#8d6f4e";

    const drawBackground = () => {
      ctx.fillStyle = sandColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Tiny sand texture
      ctx.fillStyle = "rgba(0,0,0,0.04)";
      for (let i = 0; i < 800; i++) {
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1.5, 1.5);
      }
    };

    const drawAllPaths = () => {
      ctx.strokeStyle = rakeColor;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowBlur = 8;
      ctx.shadowColor = rakeColor;

      pathsRef.current.forEach((path) => {
        if (path.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(path[i].x, path[i].y);
        }
        ctx.stroke();
      });
      ctx.shadowBlur = 0;
    };

    const redraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackground();
      drawAllPaths();
    };

    let currentPath = [];

    const onMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      currentPath = [{ x: e.clientX - rect.left, y: e.clientY - rect.top }];
      isDraggingRef.current = true;
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      currentPath.push({ x, y });

      // Live preview
      redraw();
      ctx.strokeStyle = rakeColor;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.shadowBlur = 8;
      ctx.shadowColor = rakeColor;
      ctx.beginPath();
      ctx.moveTo(currentPath[0].x, currentPath[0].y);
      for (let i = 1; i < currentPath.length; i++) {
        ctx.lineTo(currentPath[i].x, currentPath[i].y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const onMouseUp = () => {
      if (currentPath.length > 3) {
        pathsRef.current.push([...currentPath]);
      }
      currentPath = [];
      isDraggingRef.current = false;
      redraw();
    };

    drawBackground();

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 flex w-full max-w-[820px] items-center justify-between">
        <h2 className="text-4xl font-bold text-amber-600">Zen Garden</h2>
        <button
          onClick={() => {
            pathsRef.current = [];
            const ctx = canvasRef.current.getContext("2d");
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            // redraw background only
            const sandColor = "#e8d9c2";
            ctx.fillStyle = sandColor;
            ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          }}
          className="rounded-2xl bg-amber-100 px-6 py-3 text-sm font-medium text-amber-700 hover:bg-amber-200"
        >
          Clear Sand
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="rounded-3xl border-8 border-amber-300/40 shadow-2xl cursor-grab active:cursor-grabbing"
      />

      <p className="mt-6 max-w-md text-center text-sm text-gray-400">
        Drag your mouse to rake the sand. One of the most satisfying ways to instantly feel calm.
      </p>
    </div>
  );
};

export default ZenGarden;