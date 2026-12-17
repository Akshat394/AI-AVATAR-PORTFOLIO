import React, { useEffect, useState } from "react";
import { FiCheck, FiCopy, FiFileText, FiX } from "react-icons/fi";
import { FEATURED_PROJECTS, PROFILE } from "../data/portfolioData";

const RecruiterBriefModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleCopySummary = () => {
    const text = [
      `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})`,
      `Education: ${PROFILE.education.degree}, PSIT Kanpur (${PROFILE.education.period}) · CGPA ${PROFILE.education.cgpa}`,
      `Granted Patents (2):`,
      ...PROFILE.patents.map((p) => `- ${p.title}`),
      `Flagship Systems: ${FEATURED_PROJECTS.map((p) => p.title).join(", ")}`,
      `Contact: ${PROFILE.email} | ${PROFILE.phone} | github.com/Akshat394 | linkedin.com/in/akshat-trived1`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-obsidian border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-surface border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FiFileText className="w-4 h-4 text-accent" />
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-ink">
                30-Second Recruiter Brief
              </h3>
              <p className="font-mono text-[11px] text-muted">
                Executive Snapshot · Verified Facts
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-accent text-accent font-mono text-[11px] hover:bg-accent hover:text-obsidian transition-colors"
            >
              {copied ? (
                <>
                  <FiCheck className="w-3.5 h-3.5" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <FiCopy className="w-3.5 h-3.5" />
                  <span>COPY BRIEF</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-muted hover:text-ink transition-colors"
              aria-label="Close brief"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-white/10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                CURRENT ROLE
              </div>
              <div className="mt-1 font-display font-bold text-base text-ink">
                {PROFILE.role}
              </div>
              <div className="font-mono text-xs text-muted mt-0.5">
                {PROFILE.location} · 3D/4D &amp; Spatial AI
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                EDUCATION
              </div>
              <div className="mt-1 font-display font-bold text-base text-ink">
                B.Tech IT &apos;26 · {PROFILE.education.cgpa}
              </div>
              <div className="font-mono text-xs text-muted mt-0.5">
                PSIT Kanpur ({PROFILE.education.period})
              </div>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">
              GRANTED PATENTS (02)
            </div>
            <ul className="space-y-2">
              {PROFILE.patents.map((p) => (
                <li key={p.title} className="text-xs text-ink/90 leading-relaxed">
                  • <span className="font-medium text-ink">{p.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
              FLAGSHIP SYSTEMS (0{FEATURED_PROJECTS.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FEATURED_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3 bg-surface border border-white/10"
                >
                  <div className="font-display font-semibold text-sm text-ink">
                    {proj.title}
                  </div>
                  <div className="font-mono text-[11px] text-accent mt-0.5">
                    {proj.metrics[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
            <span>{PROFILE.email}</span>
            <span>{PROFILE.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterBriefModal;
