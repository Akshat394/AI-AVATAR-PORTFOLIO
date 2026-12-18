import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from "../data/portfolioData";
import MiniWebGLField from "./MiniWebGLField";

const PROJECT_VARIANTS = {
  flamedge: "lattice",
  deepfake: "sphere",
  "blt-cnn": "helix",
  jobpilot: "orbital",
  "smart-retail": "lattice",
  crisp: "sphere",
};

const CATEGORIES = ["All", "AI / CV", "Full-Stack", "Systems & Mobile"];

const Works = () => {
  const [expandedId, setExpandedId] = useState(FEATURED_PROJECTS[0].id);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredArchive = useMemo(() => {
    if (activeFilter === "All") return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="work" className="scroll-mt-16 py-24 px-5 sm:px-8 border-b border-white/[0.08]">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-white/[0.12] pb-6 mb-4">
          <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.03em] text-ink uppercase">
            Selected Work
          </h2>
          <span className="font-mono text-xs text-accent tracking-widest">
            (0{FEATURED_PROJECTS.length})
          </span>
        </div>

        {/* Index-Style Interactive Rows */}
        <div className="divide-y divide-white/[0.1] border-b border-white/[0.1]">
          {FEATURED_PROJECTS.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <div key={project.id} className="group">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  className="w-full py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left transition-all"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors ${
                        isOpen ? "text-accent" : "text-muted group-hover:text-accent"
                      }`}
                    >
                      {project.index}
                    </span>
                    <span
                      className={`font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-3 ${
                        isOpen ? "text-accent translate-x-2" : "text-ink"
                      }`}
                    >
                      {project.title}
                    </span>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pl-9 md:pl-0">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted">
                      {project.category} · {project.metrics[0]}
                    </span>
                    <span
                      className={`font-mono text-sm transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-accent" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      ↗
                    </span>
                  </div>
                </button>

                {/* Expandable Architectural Breakdown */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 pt-2 pl-9 sm:pl-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-4">
                          <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                            Challenge
                          </div>
                          <p className="text-sm text-muted leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div className="lg:col-span-5">
                          <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-2">
                            Architecture &amp; Outcome
                          </div>
                          <p className="text-sm text-ink/90 leading-relaxed">
                            {project.solution}
                          </p>
                        </div>

                        <div className="lg:col-span-3 flex flex-col justify-between gap-4">
                          <div className="border border-white/[0.08] bg-[#08080A] p-2">
                            <MiniWebGLField
                              variant={PROJECT_VARIANTS[project.id] || "orbital"}
                              heightClass="h-28"
                            />
                          </div>

                          <div>
                            <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                              Stack
                            </div>
                            <div className="font-mono text-xs text-ink/80 leading-relaxed">
                              {project.tags.join(" · ")}
                            </div>
                          </div>

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent hover:underline"
                          >
                            <span>View Repository</span>
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Archive Index Table */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.1]">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                ARCHIVE INDEX
              </span>
              <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-ink uppercase tracking-tight">
                Additional Systems ({filteredArchive.length})
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3 py-1 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                      active
                        ? "bg-ink text-obsidian border-ink font-semibold"
                        : "border-white/15 text-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {filteredArchive.map((item) => (
              <a
                key={item.name}
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-white/[0.02] px-2 -mx-2 transition-colors"
              >
                <div className="md:col-span-4 font-display font-semibold text-base text-ink group-hover:text-accent transition-colors">
                  {item.name}
                </div>
                <div className="md:col-span-5 text-xs text-muted truncate">
                  {item.description}
                </div>
                <div className="md:col-span-2 font-mono text-[11px] uppercase text-muted">
                  {item.category}
                </div>
                <div className="md:col-span-1 flex justify-end text-muted group-hover:text-accent">
                  <FiArrowUpRight className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;
