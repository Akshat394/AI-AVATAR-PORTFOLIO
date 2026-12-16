import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FOCUS_DOMAINS = [
  {
    index: "01",
    title: "3D / 4D Reconstruction",
    detail: "Gaussian Splatting, neural rendering & spatial geometry pipelines.",
  },
  {
    index: "02",
    title: "Low-Latency Vision",
    detail: "Native C++, OpenCV, JNI/NDK & OpenGL ES 2.0 real-time shaders.",
  },
  {
    index: "03",
    title: "Applied AI Systems",
    detail: "Dual-path deepfake detection, RLHF evaluation & production APIs.",
  },
];

/**
 * Scroll-scrubbed editorial typographic band + 3-column Swiss research ledger.
 * Replaces generic auto-scrolling keyword tickers with scroll-linked motion.
 */
const KineticMarquee = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={containerRef}
      className="relative border-b border-white/[0.08] bg-obsidian overflow-hidden"
    >
      {/* Scroll-Scrubbed Oversized Display Statement */}
      <div className="py-10 sm:py-14 border-b border-white/[0.08] overflow-hidden select-none">
        <motion.div
          style={{ x: xShift }}
          className="whitespace-nowrap font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] uppercase flex items-baseline gap-8"
        >
          <span className="text-ink">FROM SILICON TO SPATIAL</span>
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "1px rgba(234, 234, 230, 0.28)" }}
          >
            REAL-TIME RENDERING
          </span>
          <span className="text-accent">01 — 03</span>
          <span className="text-ink">RESEARCH TO PRODUCTION</span>
        </motion.div>
      </div>

      {/* 3-Column Swiss Research Ledger */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
        {FOCUS_DOMAINS.map((item) => (
          <div
            key={item.index}
            className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 group"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-accent">{item.index}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted group-hover:text-ink transition-colors">
                R&amp;D FOCUS
              </span>
            </div>
            <h3 className="mt-2 font-display font-semibold text-lg text-ink group-hover:text-accent transition-colors">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KineticMarquee;
