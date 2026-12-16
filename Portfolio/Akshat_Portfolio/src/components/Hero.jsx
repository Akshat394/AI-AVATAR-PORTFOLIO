import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import RiggedAvatar3D from "./RiggedAvatar3D";
import { Magnetic, RevealLine } from "./KineticPrimitives";

const CLIPS = [
  { id: "Wave", label: "WAVE" },
  { id: "Idle", label: "IDLE" },
  { id: "Idle Talking", label: "TALK" },
  { id: "Idle Look Around", label: "LOOK" },
  { id: "Celebration", label: "CELEBRATE" },
];

const Hero = ({ onOpenAI }) => {
  const [clip, setClip] = useState("Wave");

  return (
    <section
      id="top"
      className="relative pt-24 sm:pt-28 pb-10 px-5 sm:px-8 border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Massive Editorial Headline */}
          <div className="lg:col-span-7 pb-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.85 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-6"
            >
              AI ENGINEER (R&amp;D) @ FLAM — BENGALURU
            </motion.div>

            <h1 className="font-display font-bold text-5xl sm:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-[-0.04em] text-ink uppercase">
              <RevealLine delay={0.9}>Spatial</RevealLine>
              <RevealLine delay={1.0}>
                Vision <span className="text-accent">&amp;</span>
              </RevealLine>
              <RevealLine delay={1.1}>AI Systems.</RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-8 text-base sm:text-lg text-muted max-w-xl leading-relaxed"
            >
              {PROFILE.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.25 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-obsidian font-mono text-xs font-semibold uppercase tracking-widest hover:bg-accent hover:text-obsidian transition-colors"
                >
                  <span>Selected Work</span>
                  <FiArrowDownRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={onOpenAI}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-ink font-mono text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
                >
                  <span>Ask AI Twin</span>
                </button>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Rigged 3D Wolf-Fox Avatar Stage */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full border-l border-white/[0.08] pl-0 lg:pl-6">
              <RiggedAvatar3D
                clip={clip}
                trackCursor={true}
                heightClass="h-[420px] sm:h-[490px]"
                cameraPos={[0, 0.2, 3.05]}
                target={[0, 0.08, 0]}
                fov={38}
                scale={1.85}
                positionY={-0.95}
                baseYaw={Math.PI / 2}
              />

              {/* Animation Clip Switcher */}
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted whitespace-nowrap">
                  RIGGED WOLF · ORBIT
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  {CLIPS.map((c) => {
                    const active = clip === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setClip(c.id)}
                        className={`px-2 py-1 font-mono text-[10px] tracking-wider whitespace-nowrap transition-colors ${
                          active
                            ? "bg-accent text-obsidian font-semibold"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Stat Bar */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {stat.label}
              </div>
              <div className="mt-1 font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                {stat.value}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-accent">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
