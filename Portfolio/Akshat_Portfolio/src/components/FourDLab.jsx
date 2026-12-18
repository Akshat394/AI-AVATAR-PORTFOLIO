import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { FiPause, FiPlay } from "react-icons/fi";

const MODES = [
  { id: "clifford", label: "CLIFFORD 4D" },
  { id: "tesseract", label: "TESSERACT" },
  { id: "waveform", label: "4D SPLAT WAVE" },
];

// 16 vertices of a 4D hypercube [-1, 1]^4
const TESSERACT_VERTICES = Array.from({ length: 16 }, (_, i) => [
  i & 1 ? 1 : -1,
  i & 2 ? 1 : -1,
  i & 4 ? 1 : -1,
  i & 8 ? 1 : -1,
]);

// 32 edges connecting vertices differing by 1 bit
const TESSERACT_EDGES = [];
for (let i = 0; i < 16; i++) {
  for (let bit = 0; bit < 4; bit++) {
    const j = i ^ (1 << bit);
    if (i < j) TESSERACT_EDGES.push([i, j]);
  }
}

// 1,600 points sampled on a 4D Clifford Torus on S^3 subset of R^4
const SPLAT_COUNT = 1600;
const CLIFFORD_DATA = Array.from({ length: SPLAT_COUNT }, (_, i) => {
  const cols = 40;
  const rows = 40;
  const iu = i % cols;
  const iv = Math.floor(i / cols);
  const u = (iu / cols) * Math.PI * 2;
  const v = (iv / rows) * Math.PI * 2;
  return {
    u,
    v,
    x: Math.cos(u) * 0.72,
    y: Math.sin(u) * 0.72,
    z: Math.cos(v) * 0.72,
    w: Math.sin(v) * 0.72,
  };
});

/**
 * Soft radial Gaussian splat sprite texture for additive-blended WebGL points.
 */
function createGaussianSprite() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.28, "rgba(255,255,255,0.75)");
  grad.addColorStop(0.65, "rgba(255,255,255,0.18)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Rotate 4D point (x,y,z,w) in XW and YW planes, then stereographically project 4D -> 3D.
 */
function project4DTo3D(x, y, z, w, aXW, aYW, dist4 = 2.2) {
  const cosXW = Math.cos(aXW);
  const sinXW = Math.sin(aXW);
  const x1 = x * cosXW - w * sinXW;
  const w1 = x * sinXW + w * cosXW;

  const cosYW = Math.cos(aYW);
  const sinYW = Math.sin(aYW);
  const y2 = y * cosYW - w1 * sinYW;
  const w2 = y * sinYW + w1 * cosYW;

  const factor = 1.45 / Math.max(0.45, dist4 - w2);
  return {
    px: x1 * factor,
    py: y2 * factor,
    pz: z * factor,
    wDepth: w2,
  };
}

const FourDScene = ({ mode, playing, timeRef, onTimeTick }) => {
  const groupRef = useRef();
  const pointsRef = useRef();
  const linesRef = useRef();
  const nodeMeshesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  const splatTex = useMemo(() => createGaussianSprite(), []);

  // Pre-allocated typed arrays for 60fps zero-GC updates
  const { splatPositions, splatColors, edgePositions, edgeColors } = useMemo(
    () => ({
      splatPositions: new Float32Array(SPLAT_COUNT * 3),
      splatColors: new Float32Array(SPLAT_COUNT * 3),
      edgePositions: new Float32Array(TESSERACT_EDGES.length * 6),
      edgeColors: new Float32Array(TESSERACT_EDGES.length * 6),
    }),
    []
  );

  const cOrange = useMemo(() => new THREE.Color("#FF4500"), []);
  const cCyan = useMemo(() => new THREE.Color("#38BDF8"), []);
  const cWhite = useMemo(() => new THREE.Color("#EAEAE6"), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (playing) {
      timeRef.current = (timeRef.current + dt * 0.12) % 1;
      onTimeTick(timeRef.current);
    }

    const t = timeRef.current;
    const aXW = t * Math.PI * 2 + mouseRef.current.x * 0.55;
    const aYW = t * Math.PI * 2 * 0.75 + mouseRef.current.y * 0.55;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.18;
    }

    // 1. Update 1,600 4D Gaussian Splats (Clifford Torus or 4D Waveform)
    if (pointsRef.current && (mode === "clifford" || mode === "waveform")) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const colAttr = pointsRef.current.geometry.attributes.color;

      for (let i = 0; i < SPLAT_COUNT; i++) {
        const d = CLIFFORD_DATA[i];
        let x = d.x;
        let y = d.y;
        let z = d.z;
        let w = d.w;

        if (mode === "waveform") {
          const grid = 40;
          const gx = ((i % grid) / (grid - 1) - 0.5) * 2.2;
          const gz = (Math.floor(i / grid) / (grid - 1) - 0.5) * 2.2;
          const r = Math.hypot(gx, gz);
          const wave = Math.sin(r * 4.5 - t * Math.PI * 4) * 0.42;
          x = gx;
          y = wave;
          z = gz;
          w = Math.cos(r * 4.5 - t * Math.PI * 4) * 0.65;
        }

        const p = project4DTo3D(x, y, z, w, aXW, aYW, mode === "waveform" ? 2.5 : 2.15);
        posAttr.array[i * 3] = p.px;
        posAttr.array[i * 3 + 1] = p.py;
        posAttr.array[i * 3 + 2] = p.pz;

        // Color-grade by 4th-dimension W-depth: Cyan (-W) -> White (0) -> Orange (+W)
        const normW = THREE.MathUtils.clamp((p.wDepth + 0.9) / 1.8, 0, 1);
        if (normW < 0.5) {
          tempColor.lerpColors(cCyan, cWhite, normW * 2);
        } else {
          tempColor.lerpColors(cWhite, cOrange, (normW - 0.5) * 2);
        }
        colAttr.array[i * 3] = tempColor.r;
        colAttr.array[i * 3 + 1] = tempColor.g;
        colAttr.array[i * 3 + 2] = tempColor.b;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    // 2. Update 4D Tesseract Wireframe & Vertex Nodes
    if (linesRef.current && (mode === "clifford" || mode === "tesseract")) {
      const tScale = mode === "tesseract" ? 0.92 : 0.72;
      const projVerts = TESSERACT_VERTICES.map(([vx, vy, vz, vw]) =>
        project4DTo3D(vx * tScale, vy * tScale, vz * tScale, vw * tScale, aXW, aYW, 2.35)
      );

      const linePos = linesRef.current.geometry.attributes.position;
      const lineCol = linesRef.current.geometry.attributes.color;

      for (let e = 0; e < TESSERACT_EDGES.length; e++) {
        const [i, j] = TESSERACT_EDGES[e];
        const a = projVerts[i];
        const b = projVerts[j];

        linePos.array[e * 6] = a.px;
        linePos.array[e * 6 + 1] = a.py;
        linePos.array[e * 6 + 2] = a.pz;
        linePos.array[e * 6 + 3] = b.px;
        linePos.array[e * 6 + 4] = b.py;
        linePos.array[e * 6 + 5] = b.pz;

        const avgW = THREE.MathUtils.clamp(((a.wDepth + b.wDepth) * 0.5 + 0.8) / 1.6, 0, 1);
        tempColor.lerpColors(cWhite, cOrange, avgW);
        const dim = mode === "clifford" ? 0.45 : 1.0;

        lineCol.array[e * 6] = tempColor.r * dim;
        lineCol.array[e * 6 + 1] = tempColor.g * dim;
        lineCol.array[e * 6 + 2] = tempColor.b * dim;
        lineCol.array[e * 6 + 3] = tempColor.r * dim;
        lineCol.array[e * 6 + 4] = tempColor.g * dim;
        lineCol.array[e * 6 + 5] = tempColor.b * dim;
      }

      linePos.needsUpdate = true;
      lineCol.needsUpdate = true;

      // Update vertex spheres
      for (let v = 0; v < 16; v++) {
        const mesh = nodeMeshesRef.current[v];
        if (!mesh) continue;
        const pv = projVerts[v];
        mesh.position.set(pv.px, pv.py, pv.pz);
        const s = pv.wDepth > 0 ? 1.2 : 0.75;
        mesh.scale.setScalar(s);
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1,600 Additive Gaussian Splats */}
      <points ref={pointsRef} visible={mode === "clifford" || mode === "waveform"}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={SPLAT_COUNT}
            array={splatPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={SPLAT_COUNT}
            array={splatColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={mode === "waveform" ? 0.085 : 0.075}
          map={splatTex}
          vertexColors
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* 4D Tesseract Wireframe */}
      <lineSegments ref={linesRef} visible={mode === "clifford" || mode === "tesseract"}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={TESSERACT_EDGES.length * 2}
            array={edgePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={TESSERACT_EDGES.length * 2}
            array={edgeColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={mode === "tesseract" ? 0.95 : 0.4} />
      </lineSegments>

      {/* 16 Tesseract Vertex Nodes (Pure Tesseract Mode) */}
      {mode === "tesseract" &&
        TESSERACT_VERTICES.map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              nodeMeshesRef.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color={idx >= 8 ? "#FF4500" : "#EAEAE6"} />
          </mesh>
        ))}
    </group>
  );
};

const FourDLab = () => {
  const [mode, setMode] = useState("clifford");
  const [playing, setPlaying] = useState(true);
  const [timeT, setTimeT] = useState(0.25);
  const timeRef = useRef(0.25);
  const lastUiSync = useRef(0);

  const handleTimeTick = (t) => {
    const now = performance.now();
    if (now - lastUiSync.current > 45) {
      lastUiSync.current = now;
      setTimeT(t);
    }
  };

  const handleSliderChange = (e) => {
    const val = parseFloat(e.target.value);
    setPlaying(false);
    timeRef.current = val;
    setTimeT(val);
  };

  const angleXW = Math.round(timeT * 360);
  const angleYW = Math.round(timeT * 270);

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
              Interactive WebGL stereographic projection (<code className="text-ink font-mono">ℝ⁴ → ℝ³</code>) of a <span className="text-ink font-medium">4D Clifford Torus</span> and <span className="text-ink font-medium">Tesseract</span> rendered with 1,600 additive Gaussian splats color-graded along the 4th dimension (<code className="text-accent font-mono">w</code>). Drag to orbit or scrub <code className="text-accent font-mono">Δt</code>.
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
              <span className="text-muted">W-ROTATION (Δt)</span>
              <span className="text-accent tabular-nums">
                θ_XW {angleXW}° · θ_YW {angleYW}°
              </span>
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

        {/* Right Interactive WebGL 4D Viewport */}
        <div className="lg:col-span-7">
          <div className="relative w-full h-[380px] sm:h-[440px] bg-[#08080A] border border-white/[0.1] overflow-hidden cursor-grab active:cursor-grabbing">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 1.1, 3.3], fov: 42 }} gl={{ antialias: true, alpha: true }}>
              <FourDScene
                mode={mode}
                playing={playing}
                timeRef={timeRef}
                onTimeTick={handleTimeTick}
              />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>

            <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/75 border border-white/10 font-mono text-[10px] text-ink pointer-events-none">
              WEBGL 4D MANIFOLD · DRAG TO ORBIT
            </div>
            <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/75 border border-white/10 font-mono text-[10px] text-accent pointer-events-none">
              1,600 GAUSSIAN SPLATS · ℝ⁴ → ℝ³
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FourDLab;
