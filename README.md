# Akshat Trivedi — AI Engineer (R&D) & Spatial Vision Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/React-18-121212?style=flat-square&logo=react&logoColor=FF4500" alt="React 18"/>
  <img src="https://img.shields.io/badge/Three.js-R3F-121212?style=flat-square&logo=threedotjs&logoColor=EAEAE6" alt="Three.js"/>
  <img src="https://img.shields.io/badge/Framer%20Motion-9-121212?style=flat-square&logo=framer&logoColor=FF4500" alt="Framer Motion"/>
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3-121212?style=flat-square&logo=tailwindcss&logoColor=EAEAE6" alt="Tailwind CSS"/>
</div>

> **Live Portfolio:** [ai-avatar-portfolio-six.vercel.app](https://ai-avatar-portfolio-six.vercel.app/)

A Swiss-Editorial developer portfolio featuring a **rigged 3D Wolf-Fox character** (`avatar.glb`) with real-time skeletal animations, an interactive **AI Twin** with male voice synthesis (TTS) and microphone speech recognition (STT), a **4D Spatio-Temporal Lab** (`ℝ⁴ → ℝ³` Clifford Torus & Tesseract), and a keyboard-first `⌘K` command palette.

---

## ✨ Key Features

- **Rigged 3D Wolf-Fox Avatar (`RiggedAvatar3D.jsx`):**
  - Custom `SkinnedMesh` character running motion-captured clips (`Idle`, `Idle Talking`, `Idle Look Around`, `Celebration`) + a periodic 10-second overhead `Wave` cycle.
  - Uses `SkeletonUtils.clone()` so the Hero stage and AI Twin Drawer run independent 3D rigs simultaneously.
- **4D Spatio-Temporal Lab (`FourDLab.jsx`):**
  - Real-time WebGL stereographic projection (`ℝ⁴ → ℝ³`) of a **4D Clifford Torus**, **Tesseract**, and **4D Splat Wave** with 1,600 additive Gaussian splats and interactive `Δt` scrubbing.
- **Interactive AI Twin (`AIAvatarDrawer.jsx`):**
  - Grounded conversational Q&A covering Flam R&D, two granted patents, JobPilot, and flagship systems.
  - **Male Voice TTS (`speechSynthesis`)** synced to `Idle Talking` animations, plus **Microphone STT (`SpeechRecognition`)**.
- **Developer Tools & Motion:**
  - `CLI` Interactive Terminal (`TerminalModal.jsx`), `BRIEF` 30-Second Recruiter Snapshot (`RecruiterBriefModal.jsx`), `⌘K` Command Palette, Architecture Pipelines explorer, and subtle WebGL Gaussian splat visualizers (`MiniWebGLField.jsx`).

---

## 📁 Repository Structure

```text
├── Portfolio/Akshat_Portfolio/       # Production Vite + React + Three.js app (Vercel Root)
│   ├── public/
│   │   └── avatar.glb                # Rigged 3D Wolf-Fox GLB with skeletal animations
│   └── src/
│       ├── assets/
│       │   ├── github dp.jpg
│       │   └── logo.png
│       ├── components/
│       │   ├── AIAvatarDrawer.jsx    # 3D Wolf Twin drawer with Male TTS & Mic STT
│       │   ├── RiggedAvatar3D.jsx    # AnimationMixer + SkeletonUtils 3D controller
│       │   ├── FourDLab.jsx          # WebGL 4D Clifford Torus, Tesseract & Splat Wave
│       │   ├── MiniWebGLField.jsx    # Additive Gaussian splat micro-visualizers
│       │   ├── Hero.jsx              # Editorial Hero + pose switcher
│       │   ├── KineticMarquee.jsx    # Interactive Architecture Pipelines explorer
│       │   ├── KineticPrimitives.jsx # ScrollProgressBar, Magnetic, RevealLine, ScrambleText, NoiseOverlay
│       │   ├── Works.jsx             # Index-style Selected Work accordion + filterable archive
│       │   ├── Experience.jsx        # Sticky-column Career Ledger
│       │   ├── About.jsx             # Profile, Granted Patents, Certifications & Pillars
│       │   ├── Tech.jsx              # 4-column Technical Stack
│       │   ├── TerminalModal.jsx     # Interactive Developer CLI shell
│       │   ├── RecruiterBriefModal.jsx # 30-Second Executive Snapshot
│       │   ├── CommandPalette.jsx    # ⌘K / Ctrl+K quick navigation
│       │   ├── Navbar.jsx            # Scroll-spy header with live IST clock
│       │   ├── Preloader.jsx         # Curtain reveal preloader
│       │   ├── CustomCursor.jsx      # Magnetic trailing ring cursor
│       │   ├── Contact.jsx           # Copy-to-clipboard + EmailJS form
│       │   └── Footer.jsx
│       ├── data/
│       │   └── portfolioData.js      # Unified portfolio content & granted patents
│       └── utils/
│           └── aiAssistant.js        # Conversational AI Twin response engine
├── .gitignore
├── LICENSE
├── SECURITY.md
└── README.md
```

---

## 🚀 Local Development

```bash
cd Portfolio/Akshat_Portfolio
npm install
npm run dev
```

To create a production build:

```bash
cd Portfolio/Akshat_Portfolio
npm run build
```

---

## 📬 Contact

- **Email:** [akshattrivedi394@gmail.com](mailto:akshattrivedi394@gmail.com)
- **GitHub:** [@Akshat394](https://github.com/Akshat394)
- **LinkedIn:** [linkedin.com/in/akshat-trived1](https://linkedin.com/in/akshat-trived1)
