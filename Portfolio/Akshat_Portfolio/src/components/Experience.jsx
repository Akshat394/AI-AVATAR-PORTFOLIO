import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolioData";
import MiniWebGLField from "./MiniWebGLField";

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-5 sm:px-8 border-b border-white/[0.08]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              CAREER LEDGER (0{EXPERIENCES.length})
            </span>
            <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-ink uppercase">
              Experience
            </h2>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-sm">
              From app-less AR &amp; 3D/4D neural rendering at Flam to RLHF code evaluation and IEEE research leadership.
            </p>

            {/* Minimal Sticky Spatial Orbital Field */}
            <div className="mt-8 hidden lg:block border border-white/[0.08] bg-[#08080A] p-3 max-w-xs">
              <MiniWebGLField variant="orbital" heightClass="h-44" />
              <div className="mt-2 pt-2 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-muted">
                <span>R&amp;D TELEMETRY</span>
                <span className="text-accent">LIVE 3D</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hairline-Ruled Entries */}
        <div className="lg:col-span-8 divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-9 first:pt-8 last:pb-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-accent">{exp.index}</span>
                  <h3 className="font-display font-bold text-2xl text-ink">
                    {exp.company}
                  </h3>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {exp.period}
                </span>
              </div>

              <div className="mt-1 pl-8 font-mono text-xs text-ink/80">
                {exp.role} · <span className="text-muted">{exp.location}</span>
              </div>

              <p className="mt-4 pl-8 text-sm text-ink/90 leading-relaxed">
                {exp.summary}
              </p>

              <ul className="mt-4 pl-8 space-y-2">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm text-muted leading-relaxed flex gap-3">
                    <span className="text-accent font-mono text-xs mt-1">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pl-8 font-mono text-[11px] uppercase tracking-wider text-muted">
                {exp.stack.join(" · ")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
