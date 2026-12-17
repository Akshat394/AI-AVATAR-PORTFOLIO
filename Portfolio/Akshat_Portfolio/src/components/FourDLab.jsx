import React, { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";

const MODES = [
  { id: "hybrid", label: "HYBRID 4D" },
  { id: "splat", label: "4D SPLAT FIELD" },
  { id: "tesseract", label: "TESSERACT XW/YW" },
];

// Generate 16 vertices of a 4D hypercube (tesseract) in [-1, 1]^4
const TESSERACT_VERTICES = Array.from({ length: 16 }, (_, i) => [
  i & 1 ? 1 : -1,
  i & 2 ? 1 : -1,
  i & 4 ? 1 : -1,
  i & 8 ? 1 : -1,
]);

// Connect vertices that differ in exactly 1 bit (32 edges)
const TESSERACT_EDGES = [];
for (let i = 0; i < 16; i++) {
  for (let bit = 0; bit < 4; bit++) {
    const j = i ^ (1 << bit);
    if (i < j) TESSERACT_EDGES.push([i, j]);
  }
}

// Generate 260 4D Gaussian splat centroids (x, y, z, w)
const SPLAT_POINTS = Array.from({ length: 260 }, (_, i) => {
  const u = (i / 260) * Math.PI * 2;
  const v = ((i * 7) % 260) / 260 * Math.PI;
  const r = 0.85 + 0.32 * Math.sin(u * 3);
  return {
    x: r * Math.sin(v) * Math.cos(u),
    y: r * Math.cos(v),
    z: r * Math.sin(v) * Math.sin(u),
    w: Math.cos(u * 2 + v),
    phase: i * 0.13,
    isAccent: i % 9 === 0,
  };
});

/**
 * Rotate a 4D point [x, y, z, w] in XW, YW, and XZ planes,
 * then stereographically project 4D -> 3D -> 2D.
 */
function project4DTo2D(x, y, z, w, aXW, aYW, aXZ, width, height, scale) {
  // XW rotation (4th dimension)
  const cosXW = Math.cos(aXW);
  const sinXW = Math.sin(aXW);
  const x1 = x * cosXW - w * sinXW;
  const w1 = x * sinXW + w * cosXW;

  // YW rotation (4th dimension)
  const cosYW = Math.cos(aYW);
  const sinYW = Math.sin(aYW);
  const y2 = y * cosYW - w1 * sinYW;
  const w2 = y * sinYW + w1 * cosYW;

  // XZ 3D yaw
  const cosXZ = Math.cos(aXZ);
  const sinXZ = Math.sin(aXZ);
  const x3 = x1 * cosXZ - z * sinXZ;
  const z3 = x1 * sinXZ + z * cosXZ;

  // 4D -> 3D perspective projection
  const dist4 = 2.6;
  const factor4 = 1 / (dist4 - w2);
  const px3 = x3 * factor4;
  const py3 = y2 * factor4;
  const pz3 = z3 * factor4;

  // 3D -> 2D perspective projection
  const dist3 = 3.2;
  const factor3 = 1 / (dist3 - pz3);
  const sx = width * 0.5 + px3 * factor3 * scale;
  const sy = height * 0.5 + py3 * factor3 * scale;

  return { sx, sy, wDepth: w2, zDepth: pz3, scale: factor4 * factor3 };
}

const FourDLab = () => {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("hybrid");
  const [playing, setPlaying] = useState(true);
  const [timeT, setTimeT] = useState(0.25);

  const stateRef = useRef({
    mode: "hybrid",
    playing: true,
    t: 0.25,
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
  });

  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    stateRef.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let last = performance.now();

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const render = (now) => {
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;

      const s = stateRef.current;
      if (s.playing) {
        s.t = (s.t + dt * 0.14) % 1;
        setTimeT(s.t);
      }

      s.mx += (s.tx - s.mx) * 0.08;
      s.my += (s.ty - s.my) * 0.08;

      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const angleXW = s.t * Math.PI * 2 + s.mx * 0.9;
      const angleYW = s.t * Math.PI * 1.5 + s.my * 0.9;
      const angleXZ = s.t * Math.PI + s.mx * 0.5;
      const scale = Math.min(w, h) * 1.45;

      // 1. Render 4D Gaussian Splat Deformation Field
      if (s.mode === "hybrid" || s.mode === "splat") {
        const projectedSplats = SPLAT_POINTS.map((pt) => {
          const wave = Math.sin(s.t * Math.PI * 2 + pt.phase) * 0.22;
          const p = project4DTo2D(
            pt.x * (1 + wave * 0.35),
            pt.y * (1 - wave * 0.25),
            pt.z,
            pt.w + wave,
            angleXW,
            angleYW,
            angleXZ,
            w,
            h,
            scale
          );
          return { ...p, isAccent: pt.isAccent };
        });

        projectedSplats.sort((a, b) => a.zDepth - b.zDepth);

        for (const sp of projectedSplats) {
          const radius = Math.max(1.5, sp.scale * 16);
          const alpha = Math.max(0.12, Math.min(0.75, (sp.wDepth + 1.4) * 0.28));
          const rgb = sp.isAccent ? "255, 69, 0" : "234, 234, 230";

          const grad = ctx.createRadialGradient(sp.sx, sp.sy, 0, sp.sx, sp.sy, radius * 2.2);
          grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sp.sx, sp.sy, radius * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Render 4D Tesseract Wireframe Projection
      if (s.mode === "hybrid" || s.mode === "tesseract") {
        const projectedVerts = TESSERACT_VERTICES.map(([vx, vy, vz, vw]) =>
          project4DTo2D(vx * 0.72, vy * 0.72, vz * 0.72, vw * 0.72, angleXW, angleYW, angleXZ, w, h, scale)
        );

        for (const [i, j] of TESSERACT_EDGES) {
          const a = projectedVerts[i];
          const b = projectedVerts[j];
          const avgW = (a.wDepth + b.wDepth) * 0.5;
          const isOuter = avgW > 0;
          ctx.strokeStyle = isOuter
            ? "rgba(255, 69, 0, 0.72)"
            : "rgba(234, 234, 230, 0.28)";
          ctx.lineWidth = isOuter ? 1.4 : 0.9;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        for (const v of projectedVerts) {
          ctx.fillStyle = v.wDepth > 0 ? "#FF4500" : "#EAEAE6";
          ctx.beginPath();
          ctx.arc(v.sx, v.sy, v.wDepth > 0 ? 3 : 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleSliderChange = (e) => {
    const val = parseFloat(e.target.value);
    setPlaying(false);
    setTimeT(val);
    stateRef.current.t = val;
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    stateRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  return (
    <section id="lab-4d" className="py-20 px-5 sm:px-8 border-b border-white/[0.08] bg-obsidian">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Controls & Domain Context */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              4D SPATIO-TEMPORAL LAB
            </span>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ink uppercase">
              4D Field &amp; Projection
            </h2>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              Real-time stereographic projection of a rotating 4D Tesseract (<code className="text-ink font-mono">x, y, z, w</code>) coupled with a spatio-temporal Gaussian splat deformation field—scrub <code className="text-accent font-mono">Δt</code> or move your cursor to rotate through the 4th dimension.
            </p>
          </div>

          {/* Mode Selector */}
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-wider border transition-colors ${
                    active
                      ? "bg-ink text-obsidian border-ink font-semibold"
                      : "border-white/15 text-muted hover:text-ink"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Time (t / w) Scrubber */}
          <div className="p-4 bg-surface border border-white/10 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-muted">TIME / W-AXIS (Δt)</span>
              <span className="text-accent tabular-nums">{timeT.toFixed(3)}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="p-2 border border-white/15 text-ink hover:border-accent hover:text-accent transition-colors"
                aria-label={playing ? "Pause 4D simulation" : "Play 4D simulation"}
              >
                {playing ? <FiPause className="w-3.5 h-3.5" /> : <FiPlay className="w-3.5 h-3.5" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.002"
                value={timeT}
                onChange={handleSliderChange}
                className="w-full accent-[#FF4500] cursor-pointer"
                aria-label="Scrub 4D time dimension"
              />
            </div>
          </div>
        </div>

        {/* Right Interactive 4D Canvas */}
        <div className="lg:col-span-7">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              stateRef.current.tx = 0;
              stateRef.current.ty = 0;
            }}
            className="relative w-full h-[340px] sm:h-[400px] bg-surface/60 border border-white/[0.1] overflow-hidden cursor-crosshair"
          >
            <canvas ref={canvasRef} className="w-full h-full block" />

            <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 border border-white/10 font-mono text-[10px] text-ink pointer-events-none">
              4D → 3D → 2D · XW / YW ROTATION
            </div>
            <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/70 border border-white/10 font-mono text-[10px] text-accent pointer-events-none">
              260 SPLATS · 16 VERTICES · 60 FPS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FourDLab;
