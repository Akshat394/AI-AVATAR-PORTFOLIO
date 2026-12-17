import { PROFILE, EXPERIENCES } from "../data/portfolioData";

/**
 * Generates conversational, grounded responses about Akshat Trivedi
 * designed to read cleanly and sound natural when spoken aloud.
 */
export async function askAkshatAI(query) {
  const q = query.toLowerCase().trim();

  if (window.location.port === "5000") {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        if (data.reply) return data.reply;
      }
    } catch {
      // Fallback cleanly to local grounded engine
    }
  }

  await new Promise((r) => setTimeout(r, 280));

  if (q.includes("flamedge") || q.includes("edge") || q.includes("opengl") || q.includes("jni")) {
    return `**FlamEdge** is a real-time Android edge detection pipeline I engineered. It streams Camera2 frames through JNI into native C++ OpenCV for edge detection, then renders them straight to the screen via OpenGL ES 2.0 shaders, paired with a lightweight TypeScript web viewer for sharing processed frames in real time.`;
  }

  if (q.includes("flam") || q.includes("intern") || q.includes("current") || q.includes("ar") || q.includes("xr") || q.includes("gaussian") || q.includes("3d")) {
    const flamFt = EXPERIENCES[0];
    return `At **Flam** in Bengaluru, I work full-time as an **${flamFt.role}**, focusing on **3D and 4D reconstruction**, **Gaussian Splatting**, **neural rendering**, and spatial intelligence. Before going full-time, I interned with Flam's R&D team building low-latency C++, OpenCV, and OpenGL ES pipelines for app-less AR across Android, iOS, and Web.`;
  }

  if (q.includes("jobpilot") || q.includes("ats") || q.includes("job") || q.includes("tailor")) {
    return `**JobPilot** is an autonomous job discovery and application engine I built in Python. It pulls postings from Greenhouse, Lever, and Ashby into SQLite, ranks matches with BM25 and policy filters, tailors bullets strictly from verified fact files using Gemini or Groq, renders single-page PDFs with Playwright, and validates them with a 9-point ATS linter before applying or emailing an assist packet.`;
  }

  if (q.includes("dna") || q.includes("blt") || q.includes("antibiotic") || q.includes("fusion")) {
    return `My second granted patent is on **Adaptive DNA Sequence Analysis Using Entropy-Driven Byte Latent Transformer (BLT) and CNN Fusion for Clinical Antibiotic Resistance Prediction**. It pairs entropy-driven byte-level patching with convolutional fusion to predict clinical antimicrobial resistance without fixed tokenization bottlenecks.`;
  }

  if (q.includes("deepfake") || q.includes("65%")) {
    return `My **Deepfake Detector** is a patent-granted dual-path video forgery detection system. The key breakthrough was a novel ASCII-based preprocessing technique that cut computational load by **65%**. I trained it on DFDC and VGG16 datasets and deployed it with Docker and Flask on AWS EC2, Lambda, and S3.`;
  }

  if (q.includes("patent")) {
    return `I hold **two granted patents**: the first for a **Dual-Path Deepfake Video Forgery Detection System** that cuts compute load by 65% using ASCII preprocessing, and the second for **Adaptive DNA Sequence Analysis Using Entropy-Driven Byte Latent Transformer (BLT) and CNN Fusion** for clinical antibiotic resistance prediction.`;
  }

  if (q.includes("project") || q.includes("build") || q.includes("work") || q.includes("portfolio")) {
    return `My flagship systems include **FlamEdge** for real-time Android OpenGL ES vision, my two patent-granted AI systems—the **Deepfake Detector** (-65% compute) and **BLT-CNN DNA Fusion** for clinical antibiotic resistance prediction—alongside **Smart Retail 360** and **Crisp AI Interviewer**.`;
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language") || q.includes("python") || q.includes("c++")) {
    return `My core stack spans **Python, C++, and TypeScript**. On the AI and spatial vision side, I work heavily with **PyTorch, TensorFlow, 3D Gaussian Splatting, OpenCV, and OpenGL ES 2.0**, and for web and cloud I ship with **React, Next.js, FastAPI, Docker, AWS, GCP, and Azure**.`;
  }

  if (q.includes("experience") || q.includes("outlier") || q.includes("ieee") || q.includes("rlhf")) {
    return `I'm currently an **AI Engineer in R&D at Flam**, after interning there on app-less AR infrastructure. Previously, I worked as an **RLHF Code Specialist** at **Outlier AI** evaluating LLM code assistants, and served as **Chairperson** of the **IEEE PSIT Student Branch** where I led applied AI and embedded hardware research.`;
  }

  if (q.includes("education") || q.includes("college") || q.includes("cgpa") || q.includes("cert")) {
    return `I'm completing my **B.Tech in Information Technology** at PSIT Kanpur with an **8.1 CGPA**, and I hold certifications as an **AWS Certified Cloud Practitioner**, a **Machine Learning Specialist**, and a **Certified Java Developer**.`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("phone")) {
    return `You can reach me anytime at **${PROFILE.email}** or **${PROFILE.phone}**, or connect with me on **LinkedIn** and **GitHub** under **Akshat394**. Always happy to chat about spatial computing, AI systems, or engineering collaborations.`;
  }

  return `Hey! I'm Akshat's AI Twin. Feel free to ask me—by typing or using the mic—about my R&D work at **Flam**, **FlamEdge**, my patent-pending **Deepfake Detector**, or my tech stack.`;
}

export const SUGGESTED_PROMPTS = [
  "What do you do at Flam?",
  "Tell me about Deepfake Detector",
  "What's your core tech stack?",
  "How can I contact or hire you?",
];
