import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PIPELINES = [
  {
    id: "spatial",
    index: "01",
    tab: "3DGS & 4D Reconstruction",
    summary: "App-less spatial capture & neural rendering pipeline explored at Flam R&D.",
    metric: "60 FPS · WebXR / Native",
    nodes: [
      { step: "01", label: "Multi-View Input", sub: "RGB + Pose" },
      { step: "02", label: "Camera Calibration", sub: "Linear Algebra / SfM" },
      { step: "03", label: "Gaussian Splatting", sub: "3D / 4D Radiance" },
      { step: "04", label: "Real-Time Rasterizer", sub: "Mobile & Web" },
    ],
  },
  {
    id: "vision",
    index: "02",
    tab: "C++ / OpenGL ES Vision",
    summary: "Low-latency native Android & cross-platform computer vision architecture.",
    metric: "<16ms Frame Budget",
    nodes: [
      { step: "01", label: "Camera2 Buffer", sub: "YUV_420_888" },
      { step: "02", label: "JNI / NDK Bridge", sub: "Zero-Copy Ptr" },
      { step: "03", label: "C++ OpenCV", sub: "Edge & Matrix Ops" },
      { step: "04", label: "OpenGL ES 2.0", sub: "GPU Fragment Shader" },
    ],
  },
  {
    id: "ai",
    index: "03",
    tab: "Deepfake & BLT-CNN Patents",
    summary: "Patent-granted dual-path forgery detection & adaptive DNA sequence analysis.",
    metric: "2 Granted Patents · -65% Compute",
    nodes: [
      { step: "01", label: "Video Ingestion", sub: "DFDC / VGG16" },
      { step: "02", label: "ASCII Preprocess", sub: "-65% Compute" },
      { step: "03", label: "Dual-Path CNN", sub: "Spatial + Temporal" },
      { step: "04", label: "AWS Inference", sub: "Docker · Lambda · S3" },
    ],
  },
  {
    id: "jobpilot",
    index: "04",
    tab: "JobPilot Autonomous",
    summary: "Fact-verified job discovery, BM25 ranking, Playwright PDF & 9-point ATS linting.",
    metric: "9-Pt ATS Linter · Zero Hallucination",
    nodes: [
      { step: "01", label: "ATS Ingestion", sub: "Greenhouse · Lever · Ashby" },
      { step: "02", label: "BM25 & Policies", sub: "SQLite Dedupe + Rank" },
      { step: "03", label: "Fact-Only Tailor", sub: "Gemini / Groq Fallback" },
      { step: "04", label: "Render & Apply", sub: "Playwright PDF + 9-Pt Lint" },
    ],
  },
];

const KineticMarquee = () => {
  const [activeId, setActiveId] = useState(PIPELINES[0].id);
  const current = PIPELINES.find((p) => p.id === activeId) || PIPELINES[0];

  return (
    <section className="border-b border-white/[0.08] bg-obsidian py-14 px-5 sm:px-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header + Pipeline Selector Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              ARCHITECTURE PIPELINES
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {PIPELINES.map((p) => {
              const active = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`px-3.5 py-1.5 font-mono text-xs border transition-colors ${
                    active
                      ? "bg-ink text-obsidian border-ink font-semibold"
                      : "bg-transparent border-white/15 text-muted hover:text-ink hover:border-white/30"
                  }`}
                >
                  {p.index} / {p.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pipeline Flow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="pt-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <p className="text-sm text-muted">{current.summary}</p>
              <span className="font-mono text-xs text-accent shrink-0">
                {current.metric}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
              {current.nodes.map((node, idx) => (
                <motion.div
                  key={node.step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className="bg-obsidian p-5 group hover:bg-surface transition-colors"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                    <span className="text-accent">STAGE {node.step}</span>
                    {idx < current.nodes.length - 1 && (
                      <span className="text-white/25 group-hover:text-accent transition-colors">
                        →
                      </span>
                    )}
                  </div>
                  <div className="mt-3 font-display font-semibold text-base text-ink">
                    {node.label}
                  </div>
                  <div className="mt-1 font-mono text-xs text-muted">
                    {node.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default KineticMarquee;
