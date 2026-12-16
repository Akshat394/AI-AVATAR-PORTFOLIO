import React, { useEffect, useRef } from "react";

/**
 * Full-bleed 60fps 3D Neural Point-Cloud / Gaussian Splatting backdrop.
 * Renders depth-projected anisotropic splats swirling in 3D space with cursor parallax.
 */
const NeuralBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const PALETTE = [
      "56, 189, 248", // Headphone Cyan
      "0, 229, 163",  // Signal Mint
      "245, 158, 11", // Amber Eye
      "148, 163, 184", // Slate Fur
    ];

    const COUNT = 110;
    const splats = Array.from({ length: COUNT }, (_, i) => {
      const angle = (i / COUNT) * Math.PI * 8;
      const radius = 0.18 + Math.random() * 0.72;
      return {
        x: Math.cos(angle) * radius,
        y: (Math.random() - 0.5) * 1.1,
        z: Math.sin(angle) * radius,
        speed: 0.12 + Math.random() * 0.25,
        size: 1.4 + Math.random() * 2.6,
        color: PALETTE[i % PALETTE.length],
        phase: Math.random() * Math.PI * 2,
      };
    });

    let start = performance.now();
    const render = (now) => {
      const t = (now - start) * 0.001;
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const fov = 420;
      const cosY = Math.cos(t * 0.14 + mouse.x * 0.35);
      const sinY = Math.sin(t * 0.14 + mouse.x * 0.35);

      const projected = [];
      for (const s of splats) {
        const rx = s.x * cosY - s.z * sinY;
        const rz = s.x * sinY + s.z * cosY + 1.55;
        const ry = s.y + Math.sin(t * s.speed * 3 + s.phase) * 0.04 + mouse.y * 0.18;

        if (rz <= 0.2) continue;
        const scale = fov / (rz * 240);
        const px = w * 0.5 + rx * w * 0.42 * scale;
        const py = h * 0.48 + ry * h * 0.42 * scale;
        const alpha = Math.max(0.08, Math.min(0.65, (1.9 - rz) * 0.42));

        projected.push({ px, py, r: s.size * scale, alpha, color: s.color, z: rz });
      }

      projected.sort((a, b) => b.z - a.z);

      for (const p of projected) {
        const grad = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, p.r * 3.2);
        grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
    />
  );
};

export default NeuralBackdrop;
