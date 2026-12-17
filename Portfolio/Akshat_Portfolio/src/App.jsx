import React, { useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import KineticMarquee from "./components/KineticMarquee";
import FourDLab from "./components/FourDLab";
import Works from "./components/Works";
import Experience from "./components/Experience";
import About from "./components/About";
import Tech from "./components/Tech";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import AIAvatarDrawer from "./components/AIAvatarDrawer";
import TerminalModal from "./components/TerminalModal";
import RecruiterBriefModal from "./components/RecruiterBriefModal";
import CustomCursor from "./components/CustomCursor";
import { NoiseOverlay, ScrollProgressBar } from "./components/KineticPrimitives";
import { PROFILE } from "./data/portfolioData";

const App = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setToast(`Copied ${PROFILE.email} to clipboard`);
    setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-ink">
      <NoiseOverlay />
      <ScrollProgressBar />
      <Preloader />
      <CustomCursor />

      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenAI={() => setAiOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
      />

      <main>
        <Hero onOpenAI={() => setAiOpen(true)} />
        <KineticMarquee />
        <FourDLab />
        <Works />
        <Experience />
        <About />
        <Tech />
        <Contact />
      </main>

      <Footer />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenAI={() => setAiOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      <AIAvatarDrawer isOpen={aiOpen} onClose={() => setAiOpen(false)} />
      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <RecruiterBriefModal isOpen={briefOpen} onClose={() => setBriefOpen(false)} />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-surface border border-accent font-mono text-xs text-accent">
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
