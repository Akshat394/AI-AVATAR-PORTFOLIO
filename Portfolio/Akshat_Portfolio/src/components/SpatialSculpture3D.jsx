import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const SpatialCore = ({ mode = "splat" }) => {
  const pointsRef = useRef();
  const wireRef = useRef();
  const ringRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Generate 2,400 3D points distributed on a deformed torus-knot / neural manifold
  const { positions, colors } = useMemo(() => {
    const count = 2400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cWhite = new THREE.Color("#EAEAE6");
    const cOrange = new THREE.Color("#FF4500");
    const cAsh = new THREE.Color("#7A7A76");

    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2 * 3;
      const p = 2;
      const q = 3;
      const r = 0.85 + 0.35 * Math.cos(q * t);
      const jitter = (Math.random() - 0.5) * 0.22;
      const x = (r * Math.cos(p * t)) + jitter;
      const y = (0.45 * Math.sin(q * t)) + (Math.random() - 0.5) * 0.22;
      const z = (r * Math.sin(p * t)) + (Math.random() - 0.5) * 0.22;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const mix = i % 7 === 0 ? cOrange : i % 3 === 0 ? cWhite : cAsh;
      col[i * 3] = mix.r;
      col[i * 3 + 1] = mix.g;
      col[i * 3 + 2] = mix.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const speed = mode === "orbit" ? 0.55 : 0.22;

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * speed;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        mouse.current.y * 0.35 + Math.sin(t * 0.4) * 0.1,
        delta * 3
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -mouse.current.x * 0.25,
        delta * 3
      );
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18;
      wireRef.current.rotation.x += delta * 0.1;
      const s = 1 + Math.sin(t * 1.4) * 0.03;
      wireRef.current.scale.set(s, s, s);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
      ringRef.current.rotation.x = Math.PI / 2.4 + mouse.current.y * 0.2;
    }
  });

  return (
    <group>
      {/* 3D Point Cloud Manifold */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={mode === "wire" ? 0.018 : 0.032}
          vertexColors
          transparent
          opacity={mode === "wire" ? 0.45 : 0.9}
          sizeAttenuation
        />
      </points>

      {/* Geodesic Wireframe Core */}
      <mesh ref={wireRef} visible={mode !== "splat"}>
        <icosahedronGeometry args={[0.72, 2]} />
        <meshBasicMaterial color="#FF4500" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbital Telemetry Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.42, 0.005, 8, 96]} />
        <meshBasicMaterial color="#EAEAE6" transparent opacity={0.28} />
      </mesh>
    </group>
  );
};

const SpatialSculpture3D = ({ mode = "splat", heightClass = "h-[420px] sm:h-[500px]" }) => {
  return (
    <div className={`relative w-full ${heightClass} cursor-grab active:cursor-grabbing`}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0.2, 3.3], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <SpatialCore mode={mode} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

export default SpatialSculpture3D;
