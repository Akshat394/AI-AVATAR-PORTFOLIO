import React from "react";

const ROW_ONE = [
  "3D GAUSSIAN SPLATTING",
  "4D RECONSTRUCTION",
  "NEURAL RENDERING",
  "SPATIAL INTELLIGENCE",
  "C++ / OPENGL ES 2.0",
  "APP-LESS AR/XR",
];

const ROW_TWO = [
  "PYTORCH & TENSORFLOW",
  "RLHF CODE EVALUATION",
  "CAMERA2 · JNI · NDK",
  "TYPESCRIPT & REACT",
  "FASTAPI & DOCKER",
  "AWS · GCP · AZURE",
];

const MarqueeTrack = ({ items, reverse = false, accentClass = "text-accent" }) => (
  <div className="flex overflow-hidden select-none group">
    <div
      className={`flex shrink-0 items-center gap-8 py-3 ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      } group-hover:[animation-play-state:paused]`}
    >
      {[...items, ...items, ...items].map((label, idx) => (
        <div key={idx} className="flex items-center gap-8 shrink-0">
          <span className="font-display font-bold text-sm sm:text-base tracking-wider text-ink/80 hover:text-ink transition-colors">
            {label}
          </span>
          <span className={`font-mono text-xs ${accentClass}`}>✦</span>
        </div>
      ))}
    </div>
  </div>
);

const KineticMarquee = () => {
  return (
    <div className="relative border-b border-white/[0.06] bg-surface/40 overflow-hidden">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-obsidian to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-obsidian to-transparent z-10" />

      <MarqueeTrack items={ROW_ONE} accentClass="text-accent-cyan" />
      <div className="border-t border-white/[0.05]">
        <MarqueeTrack items={ROW_TWO} reverse accentClass="text-accent-warm" />
      </div>
    </div>
  );
};

export default KineticMarquee;
