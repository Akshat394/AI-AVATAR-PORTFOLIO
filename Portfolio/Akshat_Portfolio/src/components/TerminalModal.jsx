import React, { useEffect, useRef, useState } from "react";
import { FiTerminal, FiX } from "react-icons/fi";
import { EXPERIENCES, FEATURED_PROJECTS, PROFILE } from "../data/portfolioData";

const HELP_TEXT = [
  "Available commands:",
  "  whoami           — Profile & current role at Flam",
  "  ls projects      — List flagship engineering systems",
  "  cat patents.txt  — View 2 granted patents",
  "  cat jobpilot.md  — JobPilot autonomous pipeline specs",
  "  cat flam.log     — R&D experience @ Flam",
  "  contact          — Email, phone & GitHub/LinkedIn",
  "  clear            — Clear terminal output",
];

const TerminalModal = ({ isOpen, onClose }) => {
  const [lines, setLines] = useState([
    { type: "sys", text: "AKSHAT_OS v2.6 — Interactive Portfolio Shell" },
    { type: "sys", text: "Type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const runCommand = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    setHistory((prev) => [cmd, ...prev]);
    setHistIdx(-1);

    if (lower === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let out = [];
    if (lower === "help") {
      out = HELP_TEXT;
    } else if (lower === "whoami") {
      out = [
        `${PROFILE.name} (${PROFILE.handle})`,
        `${PROFILE.role} · ${PROFILE.location}`,
        `Education: ${PROFILE.education.degree} (${PROFILE.education.cgpa})`,
        `Focus: 3D/4D Reconstruction, Gaussian Splatting, Neural Rendering, Low-Latency C++/OpenGL ES`,
      ];
    } else if (lower === "ls projects" || lower === "ls") {
      out = FEATURED_PROJECTS.map(
        (p) => `${p.index}  ${p.title.padEnd(20, " ")} [${p.metrics[0]}]  -> ${p.github}`
      );
    } else if (lower === "cat patents.txt" || lower === "patents") {
      out = PROFILE.patents.map(
        (p, i) => `[0${i + 1}] (${p.status.toUpperCase()}) ${p.title}\n     ${p.detail}`
      );
    } else if (lower === "cat jobpilot.md" || lower === "jobpilot") {
      out = [
        "# JobPilot — Autonomous Job Discovery & ATS Linter",
        "1. Discover : Greenhouse, Lever, Ashby -> SQLite (data/state.sqlite)",
        "2. Rank     : BM25/TF-IDF + policy filters (policies.yaml)",
        "3. Tailor   : Verified fact-only LLM rewriting (Gemini / Groq)",
        "4. Render   : Playwright HTML->PDF + 9-point ATS linter",
        "5. Apply    : Auto-submit or assist packet + GitHub Actions cron",
      ];
    } else if (lower === "cat flam.log" || lower === "flam") {
      out = [
        `[${EXPERIENCES[0].period}] ${EXPERIENCES[0].role} @ Flam`,
        ...EXPERIENCES[0].highlights.map((h) => `  • ${h}`),
      ];
    } else if (lower === "contact") {
      out = [
        `Email   : ${PROFILE.email}`,
        `Phone   : ${PROFILE.phone}`,
        `GitHub  : https://github.com/Akshat394`,
        `LinkedIn: https://linkedin.com/in/akshat-trived1`,
      ];
    } else {
      out = [`zsh: command not found: ${cmd}. Type 'help' for commands.`];
    }

    setLines((prev) => [
      ...prev,
      { type: "cmd", text: `$ ${cmd}` },
      ...out.map((text) => ({ type: "out", text })),
    ]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0B0B0B] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="px-4 py-3 bg-surface border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-ink">
            <FiTerminal className="w-3.5 h-3.5 text-accent" />
            <span>akshat@flam-rd: ~/portfolio</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-muted hover:text-ink transition-colors"
            aria-label="Close terminal"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Output Buffer */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5 leading-relaxed">
          {lines.map((l, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap ${
                l.type === "cmd"
                  ? "text-accent pt-1"
                  : l.type === "sys"
                  ? "text-muted"
                  : "text-ink/90"
              }`}
            >
              {l.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Quick Command Pills */}
        <div className="px-4 py-2 border-t border-white/[0.08] flex flex-wrap gap-1.5 bg-surface/50">
          {["whoami", "ls projects", "cat patents.txt", "cat jobpilot.md", "contact"].map(
            (cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2 py-0.5 bg-obsidian border border-white/10 font-mono text-[10px] text-muted hover:text-accent hover:border-accent transition-colors"
              >
                {cmd}
              </button>
            )
          )}
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="px-4 py-3 border-t border-white/10 bg-surface flex items-center gap-2 font-mono text-xs"
        >
          <span className="text-accent">$</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, cat jobpilot.md)..."
            className="flex-1 bg-transparent text-ink placeholder:text-muted/50 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
};

export default TerminalModal;
