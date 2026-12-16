import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let raf;

    const step = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => setDone(true), 140);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col justify-between p-6 sm:p-10 border-b border-white/10"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
            <span>AKSHAT TRIVEDI®</span>
            <span>BENGALURU, IN</span>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                AI ENGINEER (R&amp;D) · SPATIAL VISION
              </div>
              <div className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-ink">
                INITIALIZING PORTFOLIO
              </div>
            </div>
            <div className="font-display font-bold text-5xl sm:text-7xl tabular-nums text-ink">
              {String(progress).padStart(2, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
