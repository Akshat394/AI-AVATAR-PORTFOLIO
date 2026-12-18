import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

let cachedSprite = null;
function getGaussianSprite() {
  if (cachedSprite) return cachedSprite;
  const size = 48;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.65)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  cachedSprite = new THREE.CanvasTexture(canvas);
  return cachedSprite;
}

const FieldGeometry = ({ variant = "orbital" }) => {
  const groupRef = useRef();
  const pointsRef = useRef();
  const sprite = useMemo(() => getGaussianSprite(), []);

  const { positions, colors, count } = useMemo(() => {
    const n = 420;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const cOrange = new THREE.Color("#FF4500");
    const cCyan = new THREE.Color("#38BDF8");
    const cWhite = new THREE.Color("#EAEAE6");
    const tmp = new THREE.Color();

    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      let x = 0;
      let y = 0;
      let z = 0;

      if (variant === "helix") {
        // Double-helix DNA / BLT-CNN fusion topology
        const strand = i % 2 === 0 ? 1 : -1;
        const angle = (i / n) * Math.PI * 6;
        x = Math.cos(angle) * 0.65 * strand;
        y = (i / n - 0.5) * 2.1;
        z = Math.sin(angle) * 0.65 * strand;
      } else if (variant === "lattice") {
        // Spatial vision / neural cube lattice
        const side = 7;
        const idx = i % (side * side * side);
        const ix = idx % side;
        const iy = Math.floor(idx / side) % side;
        const iz = Math.floor(idx / (side * side));
        x = (ix / (side - 1) - 0.5) * 1.45;
        y = (iy / (side - 1) - 0.5) * 1.45;
        z = (iz / (side - 1) - 0.5) * 1.45;
      } else if (variant === "sphere") {
        // Fibonacci signal sphere
        const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = 1.05;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.cos(phi);
        z = r * Math.sin(phi) * Math.sin(theta);
      } else {
        // Orbital torus-knot ring
        const p = 2;
        const q = 3;
        const r = 0.72 + 0.28 * Math.cos(q * t);
        x = r * Math.cos(p * t);
        y = 0.35 * Math.sin(q * t);
        z = r * Math.sin(p * t);
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      if (i % 7 === 0) tmp.copy(cOrange);
      else if (i % 3 === 0) tmp.copy(cCyan);
      else tmp.copy(cWhite);

      col[i * 3] = tmp.r;
      col[i * 3 + 1] = tmp.g;
      col[i * 3 + 2] = tmp.b;
    }

    return { positions: pos, colors: col, count: n };
  }, [variant]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = Math.sin(t * 0.45) * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          map={sprite}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[1.22, 0.005, 8, 64]} />
        <meshBasicMaterial color="#EAEAE6" transparent opacity={0.18} />
      </mesh>
    </group>
  );
};

/**
 * Compact, uncluttered additive-blended WebGL 3D micro-visualizer.
 */
const MiniWebGLField = ({ variant = "orbital", heightClass = "h-40" }) => {
  return (
    <div className={`relative w-full ${heightClass} pointer-events-none select-none`}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.3, 2.9], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <FieldGeometry variant={variant} />
      </Canvas>
    </div>
  );
};

export default MiniWebGLField;
