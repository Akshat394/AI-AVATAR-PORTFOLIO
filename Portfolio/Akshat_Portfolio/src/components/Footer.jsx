import React from "react";
import { PROFILE } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="border-t border-white/[0.06] py-8 px-4 sm:px-6 bg-obsidian">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} · Engineered with React, Three.js &amp; Tailwind
        </div>
        <div className="flex items-center gap-4">
          <span>Press ⌘K for quick actions</span>
          <a href="#top" className="text-ink hover:text-accent transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
