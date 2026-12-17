import React, { useEffect, useState } from "react";
import { FiMenu, FiTerminal, FiX } from "react-icons/fi";
import { ScrambleText } from "./KineticPrimitives";

const NAV_ITEMS = [
  { id: "work", label: "WORK" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "about", label: "ABOUT" },
  { id: "contact", label: "CONTACT" },
];

const Navbar = ({ onOpenPalette, onOpenAI, onOpenTerminal, onOpenBrief }) => {
  const [time, setTime] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setTime(now);
      } catch {
        setTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll-spy active section indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Brand */}
        <a
          href="#top"
          className="font-display font-bold text-sm tracking-tight text-ink hover:text-accent transition-colors whitespace-nowrap"
          onClick={() => setMobileOpen(false)}
        >
          AKSHAT TRIVEDI<span className="text-accent">®</span>
        </a>

        {/* Center Live Clock */}
        <div className="hidden xl:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>BLR, IN · {time || "--:--:--"} IST</span>
        </div>

        {/* Right Links */}
        <div className="flex items-center gap-5">
          <ul className="hidden md:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`inline-flex items-center gap-1.5 font-mono text-xs tracking-wider transition-colors whitespace-nowrap ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                    <ScrambleText text={item.label} />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBrief}
              className="hidden sm:inline-flex font-mono text-[11px] tracking-wider px-2.5 py-1.5 border border-white/15 text-muted hover:text-ink hover:border-white/40 transition-colors whitespace-nowrap"
              title="30-Second Recruiter Brief"
            >
              BRIEF
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider px-2.5 py-1.5 border border-white/15 text-muted hover:text-accent hover:border-accent transition-colors whitespace-nowrap"
              title="Open Interactive Terminal"
            >
              <FiTerminal className="w-3 h-3" />
              <span>CLI</span>
            </button>

            <button
              type="button"
              onClick={onOpenAI}
              className="font-mono text-xs tracking-wider px-3 py-1.5 border border-accent text-accent hover:bg-accent hover:text-obsidian transition-colors whitespace-nowrap"
            >
              AI TWIN
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden sm:inline-flex font-mono text-xs tracking-wider px-2.5 py-1.5 border border-white/15 text-muted hover:text-ink hover:border-white/40 transition-colors whitespace-nowrap"
              title="Command Palette (Cmd+K)"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="md:hidden p-1.5 text-ink"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-obsidian px-5 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs tracking-widest text-muted hover:text-ink py-1"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/[0.08] flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="font-mono text-xs px-3 py-1.5 border border-white/15 text-muted"
            >
              BRIEF
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTerminal();
              }}
              className="font-mono text-xs px-3 py-1.5 border border-white/15 text-muted"
            >
              &gt;_ CLI
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
