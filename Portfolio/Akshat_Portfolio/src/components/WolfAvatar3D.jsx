import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import wolfIdle from "../assets/wolf-idle.jpg";
import wolfCoding from "../assets/wolf-coding.jpg";
import wolfThinking from "../assets/wolf-thinking.jpg";

const POSE_IMAGES = {
  idle: { src: wolfIdle, label: "Standing · Chill" },
  coding: { src: wolfCoding, label: "Hacking · Coding </>" },
  thinking: { src: wolfThinking, label: "Deep Work · Thinking" },
};

/**
 * Interactive 2.5D Parallax & Breathing Avatar Stage using high-craft
 * character-sheet renders with cursor-driven 3D tilt and seamless pose transitions.
 */
const WolfAvatar3D = ({
  pose = "idle",
  trackCursor = true,
  heightClass = "h-[380px] sm:h-[430px]",
  showControlsHint = true,
  objectPosition = "center center",
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const current = POSE_IMAGES[pose] || POSE_IMAGES.idle;

  useEffect(() => {
    if (!trackCursor) return;
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({
        rx: -ny * 7,
        ry: nx * 10,
        mx: 50 + nx * 18,
        my: 50 + ny * 18,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [trackCursor]);

  return (
    <div
      className={`relative w-full ${heightClass} bg-[#0B0D11] flex items-center justify-center overflow-hidden select-none`}
      style={{ perspective: "1000px" }}
    >
      {/* Dynamic Cyan/Amber Rim Glow following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(56, 189, 248, 0.16), rgba(245, 158, 11, 0.06) 40%, transparent 72%)`,
        }}
      />

      {/* 2.5D Tilting + Breathing Character Container */}
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          y: [0, -6, 0],
        }}
        transition={{
          rotateX: { type: "spring", stiffness: 120, damping: 18 },
          rotateY: { type: "spring", stiffness: 120, damping: 18 },
          y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={pose}
            src={current.src}
            alt={`Akshat Wolf-Fox Avatar — ${current.label}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="h-full w-full object-contain pointer-events-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
            style={{
              objectPosition,
              maskImage:
                "radial-gradient(ellipse 88% 90% at 50% 48%, black 68%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 88% 90% at 50% 48%, black 68%, transparent 100%)",
            }}
          />
        </AnimatePresence>
      </motion.div>

      {showControlsHint && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/65 border border-white/10 font-mono text-[10px] text-muted backdrop-blur-md whitespace-nowrap">
          CURSOR PARALLAX · {current.label.toUpperCase()}
        </div>
      )}
    </div>
  );
};

export default WolfAvatar3D;
