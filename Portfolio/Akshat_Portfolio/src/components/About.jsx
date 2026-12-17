import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { PILLARS, PROFILE } from "../data/portfolioData";
import githubAvatar from "../assets/github dp.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 px-5 sm:px-8 border-b border-white/[0.08]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Editorial Profile Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              ENGINEERING PROFILE
            </span>
            <h2 className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-ink uppercase">
              About
            </h2>

            <div className="mt-8 flex items-center gap-5">
              <img
                src={githubAvatar}
                alt={PROFILE.name}
                className="w-20 h-20 object-cover grayscale hover:grayscale-0 transition-all border border-white/15"
              />
              <div>
                <div className="font-display font-bold text-xl text-ink">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-xs text-accent mt-0.5">
                  {PROFILE.role}
                </div>
                <div className="font-mono text-xs text-muted mt-1">
                  {PROFILE.education.degree} · CGPA {PROFILE.education.cgpa}
                </div>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="border-t border-white/[0.1] pt-6 space-y-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                Education
              </div>
              <div className="text-sm text-ink font-medium">
                {PROFILE.education.institution}
              </div>
              <div className="font-mono text-xs text-muted mt-0.5">
                {PROFILE.education.period} · {PROFILE.education.coursework.slice(0, 3).join(", ")}
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-2">
                Granted Patents (0{PROFILE.patents.length})
              </div>
              <ul className="space-y-2.5">
                {PROFILE.patents.map((p) => (
                  <li key={p.title} className="text-xs leading-relaxed">
                    <div className="text-ink font-medium">{p.title}</div>
                    <div className="font-mono text-[11px] text-muted mt-0.5">
                      <span className="text-accent uppercase">{p.status}</span> · {p.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                Certifications
              </div>
              <ul className="space-y-1.5">
                {PROFILE.certifications.map((c) => (
                  <li key={c.name} className="flex justify-between gap-4 text-xs">
                    <span className="text-ink">{c.name}</span>
                    <span className="font-mono text-muted shrink-0">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                Coding Profiles
              </div>
              <div className="flex flex-wrap gap-5">
                {PROFILE.codingHandles.map((h) => (
                  <a
                    key={h.label}
                    href={h.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink hover:text-accent transition-colors"
                  >
                    <span>{h.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Capabilities & Disciplines */}
        <div className="lg:col-span-7 divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="py-7 group hover:pl-3 transition-all duration-300"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-accent">{pillar.id}</span>
                <h3 className="font-display font-bold text-2xl text-ink group-hover:text-accent transition-colors">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2.5 pl-8 text-sm text-muted leading-relaxed">
                {pillar.summary}
              </p>
              <div className="mt-3 pl-8 font-mono text-[11px] uppercase tracking-wider text-ink/70">
                {pillar.tags.join(" · ")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
