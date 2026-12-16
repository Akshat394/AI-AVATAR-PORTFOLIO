import React, { useEffect, useRef, useState } from "react";

/**
 * Interactive 60fps Spatial Vision & Edge-Detection Particle Mesh.
 * Reacts to cursor position with real-time vector connections and telemetry.
 */
const SpatialCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [coords, setCoords] = useState({ x: "0.50", y: "0.50" });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const COUNT = 44;
    const nodes = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0012,
      vy: (Math.random() - 0.5) * 0.0012,
      r: 1.5 + Math.random() * 1.5,
    }));

    const render = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x * w;
      const my = mouseRef.current.y * h;

      // Update nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0.04 || n.x > 0.96) n.vx *= -1;
        if (n.y < 0.04 || n.y > 0.96) n.vy *= -1;

        if (mouseRef.current.active) {
          const dx = n.x * w - mx;
          const dy = n.y * h - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 1) {
            n.x += (dx / dist) * 0.0015;
            n.y += (dy / dist) * 0.0015;
          }
        }
      }

      // Draw edge-detection connections
      for (let i = 0; i < COUNT; i++) {
        const a = nodes[i];
        const ax = a.x * w;
        const ay = a.y * h;

        for (let j = i + 1; j < COUNT; j++) {
          const b = nodes[j];
          const bx = b.x * w;
          const by = b.y * h;
          const dist = Math.hypot(ax - bx, ay - by);

          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.28;
            ctx.strokeStyle = `rgba(0, 229, 163, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        // Connect to cursor reticle
        if (mouseRef.current.active) {
          const dMouse = Math.hypot(ax - mx, ay - my);
          if (dMouse < 130) {
            const alpha = (1 - dMouse / 130) * 0.55;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // Draw vertices
      for (const n of nodes) {
        ctx.fillStyle = "rgba(243, 244, 246, 0.85)";
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw cursor reticle
      if (mouseRef.current.active) {
        ctx.strokeStyle = "rgba(0, 229, 163, 0.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mx, my, 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseRef.current = { x, y, active: true };
    setCoords({ x: x.toFixed(2), y: y.toFixed(2) });
  };

  const handleLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full h-[340px] sm:h-[380px] rounded-2xl bg-surface border border-white/10 overflow-hidden group cursor-crosshair"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Top HUD Bar */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/60 border border-white/10 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-[11px] text-ink">SPATIAL_MESH.CV</span>
        </div>
        <div className="px-2.5 py-1 rounded-md bg-black/60 border border-white/10 backdrop-blur-md font-mono text-[11px] text-muted">
          VEC [{coords.x}, {coords.y}]
        </div>
      </div>

      {/* Bottom HUD Bar */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <span className="font-mono text-[11px] text-muted bg-black/60 px-2.5 py-1 rounded-md border border-white/10">
          MOVE CURSOR TO INTERACT
        </span>
        <span className="font-mono text-[11px] text-accent bg-black/60 px-2.5 py-1 rounded-md border border-accent/20">
          60 FPS · C++/GL
        </span>
      </div>
    </div>
  );
};

export default SpatialCanvas;
