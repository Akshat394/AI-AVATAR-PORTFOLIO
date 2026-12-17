import React from "react";
import { motion } from "framer-motion";
import { TECH_STACK } from "../data/portfolioData";

const Tech = () => {
  return (
    <section id="stack" className="py-20 px-5 sm:px-8 border-b border-white/[0.08]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between border-b border-white/[0.1] pb-5 mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-ink uppercase">
            Technical Stack
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            SYSTEMS TO CLOUD
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TECH_STACK.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/15 pt-4 hover:border-accent transition-colors"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
                {group.category}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-ink/85 hover:text-accent hover:translate-x-1 transition-all duration-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
