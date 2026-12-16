# Akshat Trivedi — AI Engineer (R&D) & Spatial Vision Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/React-18-121212?style=flat-square&logo=react&logoColor=FF4500" alt="React 18"/>
  <img src="https://img.shields.io/badge/Three.js-R3F-121212?style=flat-square&logo=threedotjs&logoColor=EAEAE6" alt="Three.js"/>
  <img src="https://img.shields.io/badge/Framer%20Motion-9-121212?style=flat-square&logo=framer&logoColor=FF4500" alt="Framer Motion"/>
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3-121212?style=flat-square&logo=tailwindcss&logoColor=EAEAE6" alt="Tailwind CSS"/>
</div>

> **Live Portfolio:** [ai-avatar-portfolio-six.vercel.app](https://ai-avatar-portfolio-six.vercel.app/)

A Swiss-Editorial developer portfolio featuring a **rigged 3D Wolf-Fox character** (`avatar.glb`) with real-time skeletal animations, an interactive **AI Twin** with male voice synthesis (TTS) and microphone speech recognition (STT), and a keyboard-first `⌘K` command palette.

---

## ✨ Key Features

- **Rigged 3D Wolf-Fox Avatar (`RiggedAvatar3D.jsx`):**
  - Custom `SkinnedMesh` character rigged with motion-captured clips (`Idle`, `Idle Talking`, `Idle Look Around`, `Celebration`) + a periodic 10-second overhead `Wave` cycle.
  - Uses `SkeletonUtils.clone()` so the Hero stage and AI Twin Drawer run independent 3D rigs simultaneously without scene reparenting conflicts.
  - Smooth cursor-tracking yaw and `OrbitControls` interaction.
- **Interactive AI Twin (`AIAvatarDrawer.jsx`):**
  - Grounded conversational Q&A covering Flam R&D (3D/4D reconstruction, Gaussian Splatting, neural rendering), flagship projects, experience, and contact info.
  - **Male Voice TTS (`speechSynthesis`)** synced to `Idle Talking` animations, plus **Microphone STT (`SpeechRecognition`)** for hands-free voice questions.
- **Awwwards Swiss-Editorial UI:**
  - `#0A0A0A` obsidian canvas, `#EAEAE6` warm off-white type, `#FF4500` International Orange accents, `Space Grotesk` + `Inter` + `JetBrains Mono`.
  - Curtain `Preloader`, `ScrollProgressBar`, `Magnetic` CTAs, `ScrambleText` nav links, `NoiseOverlay`, scroll-scrubbed editorial statement band, index-style **Selected Work** accordion, and a `⌘K` **Command Palette**.

---

## 📁 Repository Structure

```text
├── Portfolio/Akshat_Portfolio/     # Main React + Vite + Three.js frontend (Vercel root)
│   ├── public/
│   │   └── avatar.glb              # Rigged 3D Wolf-Fox GLB with skeletal animations
│   └── src/
│       ├── components/
│       │   ├── AIAvatarDrawer.jsx  # 3D Wolf Twin drawer with Voice TTS & Mic STT
│       │   ├── RiggedAvatar3D.jsx  # AnimationMixer + SkeletonUtils 3D controller
│       │   ├── Hero.jsx            # Editorial Hero + pose switcher
│       │   ├── KineticMarquee.jsx  # Scroll-scrubbed statement + R&D focus ledger
│       │   ├── KineticPrimitives.jsx # ScrollProgressBar, Magnetic, RevealLine, ScrambleText, NoiseOverlay
│       │   ├── Works.jsx           # Index-style Selected Work accordion + filterable archive
│       │   ├── Experience.jsx      # Sticky-column Career Ledger
│       │   ├── About.jsx           # Profile, education, certifications & pillars
│       │   ├── Tech.jsx            # 4-column Technical Stack
│       │   ├── CommandPalette.jsx  # ⌘K / Ctrl+K quick navigation
│       │   ├── Navbar.jsx          # Fixed header with live IST clock
│       │   ├── Preloader.jsx       # Curtain reveal preloader
│       │   ├── CustomCursor.jsx    # Magnetic trailing ring cursor
│       │   ├── Contact.jsx         # Copy-to-clipboard + EmailJS form
│       │   └── Footer.jsx
│       ├── data/
│       │   └── portfolioData.js    # Unified portfolio content
│       └── utils/
│           └── aiAssistant.js      # Conversational AI Twin response engine
├── app.py                          # Optional Flask + Gemini /chat backend
├── portfolio_data.json             # Legacy Flask backend data
└── requirements.txt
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
