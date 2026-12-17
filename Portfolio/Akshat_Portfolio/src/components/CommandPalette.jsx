import React, { useEffect, useMemo, useState } from "react";
import {
  FiArrowRight,
  FiCode,
  FiCopy,
  FiCpu,
  FiExternalLink,
  FiSearch,
  FiTerminal,
  FiX,
} from "react-icons/fi";
import { FEATURED_PROJECTS, PROFILE } from "../data/portfolioData";

const CommandPalette = ({
  isOpen,
  onClose,
  onOpenAI,
  onOpenTerminal,
  onOpenBrief,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = useMemo(
    () => [
      {
        group: "Actions",
        label: "Launch 3D AI Wolf Twin (Voice + STT)",
        hint: "Interactive Q&A",
        icon: FiCpu,
        action: () => {
          onClose();
          onOpenAI();
        },
      },
      {
        group: "Actions",
        label: "Open Developer CLI Terminal",
        hint: ">_ Shell",
        icon: FiTerminal,
        action: () => {
          onClose();
          onOpenTerminal?.();
        },
      },
      {
        group: "Actions",
        label: "Open 30-Second Recruiter Brief",
        hint: "TL;DR",
        icon: FiCopy,
        action: () => {
          onClose();
          onOpenBrief?.();
        },
      },
      {
        group: "Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        icon: FiCopy,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        group: "Navigation",
        label: "Go to 4D Spatio-Temporal Lab",
        hint: "#lab-4d",
        icon: FiArrowRight,
        action: () => {
          onClose();
          document.getElementById("lab-4d")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        group: "Navigation",
        label: "Go to About & Engineering DNA",
        hint: "#about",
        icon: FiArrowRight,
        action: () => {
          onClose();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        group: "Navigation",
        label: "Go to Experience Ledger",
        hint: "#experience",
        icon: FiArrowRight,
        action: () => {
          onClose();
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        group: "Navigation",
        label: "Go to Featured Systems & Archive",
        hint: "#work",
        icon: FiArrowRight,
        action: () => {
          onClose();
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        group: "Navigation",
        label: "Go to Tech Stack Matrix",
        hint: "#stack",
        icon: FiTerminal,
        action: () => {
          onClose();
          document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      ...FEATURED_PROJECTS.map((p) => ({
        group: "Projects",
        label: `${p.title} — ${p.subtitle}`,
        hint: "GitHub",
        icon: FiCode,
        action: () => {
          window.open(p.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      ...PROFILE.socials.slice(0, 2).map((s) => ({
        group: "Links",
        label: `Open ${s.label} (${s.handle})`,
        hint: "External",
        icon: FiExternalLink,
        action: () => {
          window.open(s.url, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ],
    [onClose, onCopyEmail, onOpenAI, onOpenTerminal, onOpenBrief]
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl glass-panel shadow-card overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <FiSearch className="w-4 h-4 text-accent shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-muted hover:text-ink"
            aria-label="Close command palette"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted font-mono">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === selectedIndex;
              return (
                <button
                  key={`${item.group}-${item.label}`}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.action}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                    active ? "bg-accent/15 text-ink" : "text-muted hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? "text-accent" : "text-muted"
                      }`}
                    />
                    <span className="text-sm truncate">{item.label}</span>
                  </div>
                  <span className="ml-3 shrink-0 font-mono text-[11px] px-2 py-0.5 rounded bg-black/40 border border-white/10 text-muted">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-muted bg-black/30">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
