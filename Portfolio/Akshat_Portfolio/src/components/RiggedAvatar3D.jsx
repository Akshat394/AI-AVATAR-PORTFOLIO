import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import * as THREE from "three";

/**
 * Plays real motion-captured skeletal animations bundled in /avatar.glb:
 * - 'Idle'
 * - 'Idle Look Around'
 * - 'Idle Talking'
 * - 'Celebration'
 * - 'Wave': Periodically raises hand overhead (using 'Celebration') for 2.6s every 10s,
 *   then relaxes smoothly into 'Idle' for the remaining 7.4s.
 *
 * Uses SkeletonUtils.clone() so multiple canvases (Hero + AI Twin Drawer) each get
 * an independent SkinnedMesh instance without reparenting/stealing the cached scene.
 */
const WolfRiggedModel = ({
  clip = "Wave",
  trackCursor = true,
  scale = 1.85,
  positionY = -0.95,
  baseYaw = Math.PI / 2,
}) => {
  const groupRef = useRef();
  const { scene, animations } = useGLTF("/avatar.glb");

  // Independent skeleton clone per mounted RiggedAvatar3D instance
  const clonedScene = useMemo(() => cloneSkeleton(scene), [scene]);
  const { actions, names } = useAnimations(animations, groupRef);
  const mouse = useRef({ x: 0, y: 0 });
  const prevAction = useRef(null);
  const [waveActive, setWaveActive] = useState(true);

  const rightForeArm = useMemo(
    () => clonedScene.getObjectByName("mixamorigRightForeArm"),
    [clonedScene]
  );

  useEffect(() => {
    if (!trackCursor) return;
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [trackCursor]);

  // Periodic 10-second wave timer: wave for 2.6s, relax in Idle for 7.4s
  useEffect(() => {
    if (clip !== "Wave") {
      setWaveActive(false);
      return;
    }

    let relaxTimeout;
    const triggerWave = () => {
      setWaveActive(true);
      relaxTimeout = setTimeout(() => setWaveActive(false), 2600);
    };

    triggerWave();
    const interval = setInterval(triggerWave, 10000);

    return () => {
      clearInterval(interval);
      if (relaxTimeout) clearTimeout(relaxTimeout);
    };
  }, [clip]);

  // Smoothly crossfade between bundled GLB animation clips
  useEffect(() => {
    if (!actions || !names.length) return;
    const resolvedClip =
      clip === "Wave" ? (waveActive ? "Celebration" : "Idle") : clip;
    const targetName = names.includes(resolvedClip) ? resolvedClip : names[0];
    const nextAction = actions[targetName];
    if (!nextAction) return;

    if (prevAction.current && prevAction.current !== nextAction) {
      prevAction.current.fadeOut(0.45);
    }

    nextAction.reset().fadeIn(0.45).play();
    prevAction.current = nextAction;

    return () => {
      nextAction.fadeOut(0.35);
    };
  }, [clip, waveActive, actions, names]);

  // Subtle cursor-following yaw + gentle hand wave when overhead
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetYaw = baseYaw + (trackCursor ? mouse.current.x * 0.25 : 0);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetYaw,
        Math.min(delta, 0.05) * 4
      );
    }

    if (clip === "Wave" && waveActive && rightForeArm) {
      rightForeArm.rotation.z += Math.sin(t * 7.5) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, positionY, 0]} scale={scale}>
      <primitive object={clonedScene} />
    </group>
  );
};

class AvatarErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full flex items-center justify-center font-mono text-xs text-muted">
          WebGL 3D context unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

const RiggedAvatar3D = ({
  clip = "Wave",
  trackCursor = true,
  heightClass = "h-[440px] sm:h-[510px]",
  cameraPos = [0, 0.15, 3.05],
  target = [0, 0.08, 0],
  fov = 38,
  scale = 1.85,
  positionY = -0.95,
  baseYaw = Math.PI / 2,
}) => {
  return (
    <div className={`relative w-full ${heightClass} cursor-grab active:cursor-grabbing`}>
      <AvatarErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: cameraPos, fov }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.15} />
          <directionalLight position={[2.5, 4, 3.5]} intensity={1.85} color="#ffffff" />
          <directionalLight position={[-3, 2, -2]} intensity={1.1} color="#ff4500" />
          <pointLight position={[0, 1.8, 2.5]} intensity={0.9} color="#38bdf8" />

          <Suspense fallback={null}>
            <WolfRiggedModel
              clip={clip}
              trackCursor={trackCursor}
              scale={scale}
              positionY={positionY}
              baseYaw={baseYaw}
            />
            <ContactShadows
              position={[0, positionY + 0.01, 0]}
              opacity={0.55}
              scale={3.5}
              blur={2.2}
              far={2}
              color="#000000"
            />
          </Suspense>

          <OrbitControls
            target={target}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.85}
          />
        </Canvas>
      </AvatarErrorBoundary>
    </div>
  );
};

useGLTF.preload("/avatar.glb");

export default RiggedAvatar3D;
