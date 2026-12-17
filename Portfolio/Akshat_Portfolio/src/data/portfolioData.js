export const PROFILE = {
  name: "Akshat Trivedi",
  handle: "@Akshat394",
  role: "AI Engineer (R&D) @ Flam",
  tagline:
    "Engineering 3D/4D reconstruction, Gaussian Splatting, neural rendering & production AI systems.",
  bio: "AI Engineer (R&D) at Flam (Bengaluru) exploring 3D/4D reconstruction, Gaussian Splatting, and neural rendering. B.Tech IT '26 (8.1 CGPA) bridging low-latency C++/OpenGL ES pipelines, deep learning research, and full-stack architecture.",
  location: "Bengaluru, India",
  availability: "AI Engineer (R&D) · Full-time @ Flam",
  email: "akshattrivedi394@gmail.com",
  phone: "+91 9119964903",
  education: {
    degree: "B.Tech in Information Technology",
    institution: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
    period: "2022 – 2026",
    cgpa: "8.1 / 10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Machine Learning",
      "Computer Vision",
    ],
  },
  stats: [
    { label: "Current Role", value: "AI Eng (R&D)", detail: "Full-time @ Flam" },
    { label: "Patents", value: "2 Granted", detail: "Deepfake & BLT-CNN DNA" },
    { label: "Research Focus", value: "3D/4D & 3DGS", detail: "Neural Rendering" },
    { label: "Shipped Systems", value: "16+", detail: "CV, AI, Mobile & Web" },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/Akshat394", handle: "Akshat394" },
    { label: "LinkedIn", url: "https://linkedin.com/in/akshat-trived1", handle: "akshat-trived1" },
    { label: "X / Twitter", url: "https://x.com/Akshat394", handle: "@Akshat394" },
    { label: "Instagram", url: "https://www.instagram.com/akshat_trivedi_/", handle: "@akshat_trivedi_" },
  ],
  codingHandles: [
    { label: "GitHub", url: "https://github.com/Akshat394", metric: "15+ Repos" },
    { label: "LeetCode", url: "https://leetcode.com/u/cannister2k22/", metric: "DSA & Algorithms" },
    { label: "HackerRank", url: "https://www.hackerrank.com/profile/2201640130012_IT", metric: "Problem Solving" },
  ],
  patents: [
    {
      title: "Dual-Path Deepfake Video Forgery Detection System",
      status: "Granted",
      detail: "ASCII-based preprocessing (-65% compute load) with spatial-temporal CNN fusion.",
    },
    {
      title: "Adaptive DNA Sequence Analysis Using Entropy-Driven Byte Latent Transformer (BLT) and CNN Fusion for Clinical Antibiotic Resistance Prediction",
      status: "Granted",
      detail: "Hybrid entropy-driven BLT + CNN architecture for clinical AMR prediction.",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Dec 2024 – Jan 2025",
    },
    {
      name: "Machine Learning Specialization",
      issuer: "Rinex Technologies",
      date: "Jun 2024 – Sept 2024",
    },
    {
      name: "Certified Java Developer – Expert",
      issuer: "CJDETM",
      date: "Feb 2025 – Mar 2025",
    },
  ],
};

export const PILLARS = [
  {
    id: "01",
    title: "AR / XR & Computer Vision",
    summary:
      "Real-time C++ vision pipelines, Camera2 + JNI + OpenGL ES 2.0 shaders, and matrix transformations under strict mobile latency budgets.",
    tags: ["C++", "OpenCV", "OpenGL ES", "JNI / NDK"],
  },
  {
    id: "02",
    title: "AI / ML & RLHF Systems",
    summary:
      "Dual-path deep learning architectures, LLM evaluation & reward modeling (RLHF), and LangChain/OpenAI production workflows.",
    tags: ["TensorFlow", "Python", "LangChain", "RLHF"],
  },
  {
    id: "03",
    title: "Full-Stack & Cloud Infra",
    summary:
      "TypeScript, React, Next.js, and Node.js applications backed by Dockerized AWS EC2, Lambda, S3, Kafka, and MongoDB/PostgreSQL.",
    tags: ["TypeScript", "React / Next.js", "AWS", "Docker"],
  },
  {
    id: "04",
    title: "Embedded & Edge Engineering",
    summary:
      "Hardware-software co-design with Arduino, 8051 microcontrollers, ultrasonic/servo control loops, and Android native NDK.",
    tags: ["Android", "Embedded C", "Arduino", "CMake"],
  },
];

export const EXPERIENCES = [
  {
    id: "flam-ft",
    index: "01",
    role: "AI Engineer (R&D) · Full-time",
    company: "Flam",
    period: "Jun 2026 – Present",
    type: "R&D · 3D/4D & Spatial AI",
    location: "Bengaluru, India · On-site",
    summary:
      "Developing and deploying AI-powered products across computer vision, generative AI, 3D/4D reconstruction, Gaussian Splatting, and neural rendering.",
    highlights: [
      "Working on advanced computer vision challenges including 3D/4D reconstruction, Gaussian Splatting, neural rendering, scene understanding, and spatial intelligence.",
      "Building scalable machine learning pipelines, real-time inference systems, and multimodal AI solutions for production environments.",
      "Designing, evaluating, and optimizing AI models for low-latency reliability and real-world deployment across Flam's AI and XR ecosystem.",
      "Collaborating with cross-functional product, engineering, and research teams to transform cutting-edge R&D into customer-facing features.",
    ],
    stack: ["PyTorch", "3DGS / 4D", "Neural Rendering", "Computer Vision", "Generative AI", "C++"],
  },
  {
    id: "flam",
    index: "02",
    role: "Software Engineer (R&D) Intern",
    company: "Flam",
    period: "Jan 2026 – Jun 2026",
    type: "R&D · AR / Computer Vision",
    location: "Bengaluru / Remote",
    summary:
      "Built next-generation app-less AR and mixed-reality infrastructure for immersive interactive experiences.",
    highlights: [
      "Prototyped computer vision and AR/XR concepts across Android, iOS, and Web for next-generation app-less AR infrastructure.",
      "Implemented performance-critical C++ and OpenCV components for vision and graphics pipelines with strict low-latency budgets.",
      "Applied geometry, linear algebra, and matrix-based transformations for real-time rendering under strict performance constraints.",
      "Collaborated with engineers to validate ideas, test algorithms, and integrate prototypes into SDK-ready workflows.",
    ],
    stack: ["C++", "OpenCV", "OpenGL ES", "JNI / NDK", "Linear Algebra", "WebXR"],
  },
  {
    id: "outlier",
    index: "03",
    role: "RLHF Code Specialist (Freelance)",
    company: "Outlier AI",
    period: "2024 – 2025",
    type: "AI Training & Evaluation",
    location: "Remote",
    summary:
      "Engineered Reinforcement Learning from Human Feedback (RLHF) workflows to improve LLM code generation quality and safety.",
    highlights: [
      "Designed and evaluated RLHF pipelines for LLM-based code assistants, focusing on prompt engineering and reward modeling.",
      "Automated Python-based data processing and evaluation scripts for human-in-the-loop code verification.",
      "Collaborated with distributed research teams to establish technical documentation and quality benchmarks for production LLMs.",
    ],
    stack: ["Python", "RLHF", "LLM Evaluation", "Prompt Engineering", "Git"],
  },
  {
    id: "ieee",
    index: "04",
    role: "Chairperson & Research Associate",
    company: "IEEE PSIT Student Branch",
    period: "2023 – 2024",
    type: "Leadership & Applied Research",
    location: "Kanpur, India",
    summary:
      "Led the IEEE Student Branch, directing applied AI/CV research, embedded hardware builds, and technical mentorship.",
    highlights: [
      "Architected a patent-granted dual-path Deepfake Detector with an ASCII preprocessing pipeline that reduced compute load by 65%.",
      "Engineered an Arduino-based real-time motion detection replica using ultrasonic sensors, servos, and embedded control logic.",
      "Organized hands-on workshops on AI/ML, IoT, and Python scripting while mentoring junior student researchers.",
    ],
    stack: ["Python", "TensorFlow", "Arduino", "Embedded C", "Research"],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "flamedge",
    index: "01",
    title: "FlamEdge",
    subtitle: "Real-Time Android Vision & OpenGL ES Pipeline",
    category: "AI / CV",
    metrics: ["Camera2 → JNI → C++", "OpenGL ES 2.0", "Zero-Copy Frame Viewer"],
    problem:
      "Mobile computer vision apps often stall the UI thread when passing high-FPS camera frames between Java/Kotlin and native C++ filters.",
    solution:
      "Built an end-to-end native Android pipeline streaming Camera2 buffers via JNI into C++ OpenCV for real-time edge detection, rendered directly via OpenGL ES 2.0 shaders with a TypeScript web viewer for frame sharing.",
    tags: ["Android", "C++", "OpenCV", "OpenGL ES 2.0", "JNI", "TypeScript"],
    github: "https://github.com/Akshat394/FlamEdge",
    accent: "accent",
  },
  {
    id: "deepfake",
    index: "02",
    title: "Deepfake Detector",
    subtitle: "Patent-Granted Dual-Path Video Forgery System",
    category: "AI / CV",
    metrics: ["Patent Granted", "-65% Compute Load", "AWS EC2 + Lambda"],
    problem:
      "Frame-by-frame deepfake video inference is computationally expensive and struggles to scale on standard cloud budgets.",
    solution:
      "Designed a patent-granted hybrid dual-path detection architecture with a novel ASCII-based preprocessing stage that cut computational load by 65%, trained on DFDC & VGG16 datasets and deployed with Docker, Flask, AWS EC2, Lambda, and S3.",
    tags: ["Python", "TensorFlow", "OpenCV", "Docker", "AWS", "Flask"],
    github: "https://github.com/Akshat394/DEEPFAKE-DETECTOR",
    accent: "accent-cyan",
  },
  {
    id: "blt-cnn",
    index: "03",
    title: "BLT-CNN DNA Fusion",
    subtitle: "Patent-Granted Clinical Antibiotic Resistance Predictor",
    category: "AI / CV",
    metrics: ["Patent Granted", "Entropy-Driven BLT", "CNN Fusion"],
    problem:
      "Fixed-tokenization genomic models struggle with variable-information regions in raw DNA sequences when predicting clinical antibiotic resistance.",
    solution:
      "Co-invented an adaptive DNA sequence analysis architecture fusing an Entropy-Driven Byte Latent Transformer (BLT) with Convolutional Neural Networks (CNN) to dynamically allocate compute and accurately predict clinical antimicrobial resistance.",
    tags: ["Python", "PyTorch", "Byte Latent Transformer", "CNN", "Bioinformatics"],
    github: "https://github.com/Akshat394",
    accent: "accent",
  },
  {
    id: "jobpilot",
    index: "04",
    title: "JobPilot",
    subtitle: "Autonomous Job Discovery, Fact-Verified Tailoring & 9-Point ATS Linter",
    category: "AI / CV",
    metrics: ["Greenhouse / Lever / Ashby", "BM25 + LLM Tailor", "9-Pt ATS Linter"],
    problem:
      "Manual job hunting wastes hours tailoring resumes per JD, while naive AI resume tools hallucinate unverified metrics and break ATS PDF parsing.",
    solution:
      "Built an end-to-end Python/SQLite pipeline that ingests public ATS boards, ranks matches via BM25/TF-IDF & policy filters, tailors bullets strictly from verified fact files, renders single-page PDFs via Playwright with a 9-point ATS linter, and automates or assists applications via GitHub Actions.",
    tags: ["Python", "Playwright", "SQLite", "BM25 / TF-IDF", "Gemini / Groq", "GitHub Actions"],
    github: "https://github.com/Akshat394",
    accent: "accent",
  },
  {
    id: "smart-retail",
    index: "05",
    title: "Smart Retail 360",
    subtitle: "AI Supply Chain & Digital Twin Orchestration",
    category: "Full-Stack",
    metrics: ["Digital Twin Sim", "IoT Telemetry", "Omnichannel Ops"],
    problem:
      "Fragmented retail supply chains lack unified visibility across inventory, sustainability metrics, and autonomous last-mile routing.",
    solution:
      "Engineered a full-stack orchestration platform combining React/TypeScript dashboards, Node.js services, ML demand forecasting, IoT telemetry, and containerized digital twin simulations.",
    tags: ["TypeScript", "React", "Node.js", "AI/ML", "IoT", "Docker"],
    github: "https://github.com/Akshat394/Smart-Retail-360",
    accent: "accent-warm",
  },
  {
    id: "crisp",
    index: "06",
    title: "Crisp AI Interviewer",
    subtitle: "Real-Time Adaptive Technical Interview Platform",
    category: "Full-Stack",
    metrics: ["Adaptive LLM", "State Persistence", "Live Eval"],
    problem:
      "Static interview prep tools fail to simulate dynamic follow-up questioning and structured rubric feedback.",
    solution:
      "Built an interactive AI interview simulator using React, Redux, Ant Design, and OpenAI APIs with persistent session state and real-time response evaluation.",
    tags: ["React", "Redux", "OpenAI API", "Ant Design", "TypeScript"],
    github: "https://github.com/Akshat394/CRISP-AI-iNTERVIEWER",
    accent: "accent",
  },
];

export const ARCHIVE_PROJECTS = [
  {
    name: "Air CTRL",
    category: "AI / CV",
    description:
      "Real-time hand gesture recognition system using CNNs, MediaPipe, and OpenCV with a Flask inference API and automated Linux training pipeline.",
    tags: ["Python", "TensorFlow", "MediaPipe", "OpenCV", "Flask"],
    github: "https://github.com/Akshat394",
  },
  {
    name: "Resume GPT",
    category: "Full-Stack",
    description:
      "AI-powered resume builder and ATS analyzer leveraging OpenAI API and LangChain with instant PDF export.",
    tags: ["TypeScript", "React", "Node.js", "LangChain", "OpenAI"],
    github: "https://github.com/Akshat394/resume-gpt",
  },
  {
    name: "Fair Play App",
    category: "Systems & Mobile",
    description:
      "React Native anti-doping education app with TensorFlow models, AWS-backed inference, and real-time gamified quiz modules.",
    tags: ["React Native", "TensorFlow", "AWS", "Node.js"],
    github: "https://github.com/Akshat394/FairPlayAPP",
  },
  {
    name: "Squid Game Doll Motion System",
    category: "Systems & Mobile",
    description:
      "Arduino-based embedded real-time motion detection replica using ultrasonic sensors, servos, and audio control logic.",
    tags: ["Arduino", "Embedded C", "Sensors", "Real-Time"],
    github: "https://github.com/Akshat394/Squid-Game-Doll-Embedded-Real-Time-Motion-Detection-System",
  },
  {
    name: "Smart-City-Traveller",
    category: "Systems & Mobile",
    description:
      "AI-assisted Android city explorer using Foursquare Places API v3, Google Maps, and zero-typing city autocomplete.",
    tags: ["Android", "Java", "Google Maps", "Foursquare"],
    github: "https://github.com/Akshat394/Smart-City-Traveller",
  },
  {
    name: "Pulsesenti Sentiment Dashboard",
    category: "Full-Stack",
    description:
      "TypeScript & React analytics dashboard for live social media sentiment tracking, anomaly detection, and alerting.",
    tags: ["TypeScript", "React", "Data Viz"],
    github: "https://github.com/Akshat394/Pulsesenti_sentiment_analysis_dashboard",
  },
  {
    name: "Studio AI",
    category: "Full-Stack",
    description:
      "TypeScript web application for AI-driven content creation and generative design workflow automation.",
    tags: ["TypeScript", "React", "Generative AI"],
    github: "https://github.com/Akshat394/StudioAI",
  },
  {
    name: "Facebook Social Analyzer",
    category: "AI / CV",
    description:
      "Python graph-analytics toolkit for extracting and visualizing social network connections and community clusters.",
    tags: ["Python", "Social Graph", "Analytics"],
    github: "https://github.com/Akshat394/Facebook-Social-Analyzer",
  },
  {
    name: "Mercari Japan Scraper v2",
    category: "AI / CV",
    description:
      "Python-based automated shopping assistant for Mercari Japan with intelligent product recommendations.",
    tags: ["Python", "Web Scraping", "Automation"],
    github: "https://github.com/Akshat394/Mercari-japan-scraper-v2",
  },
  {
    name: "P2P Book Exchange App",
    category: "Full-Stack",
    description:
      "Next.js & MongoDB community book-sharing platform with responsive UI and RESTful APIs.",
    tags: ["Next.js", "React", "MongoDB"],
    github: "https://github.com/Akshat394/p2p-book-exchange-app",
  },
  {
    name: "PSIT Virtual Labs",
    category: "Full-Stack",
    description:
      "Interactive browser-based simulation platform for Computer Science and Electrical Engineering curricula.",
    tags: ["HTML", "CSS", "JavaScript", "Simulations"],
    github: "https://github.com/Akshat394/PSIT-VIRTUAL-LABS",
  },
];

export const TECH_STACK = [
  {
    category: "Languages",
    items: ["Python 3.x", "C++", "C", "TypeScript", "JavaScript (ES6+)", "Go", "Java", "Scala", "SQL", "Bash"],
  },
  {
    category: "AI, ML & Spatial Vision",
    items: ["PyTorch", "TensorFlow", "3D Gaussian Splatting", "OpenCV", "MediaPipe", "CNNs", "EfficientNet", "LangChain", "OpenAI API", "Scikit-learn"],
  },
  {
    category: "Graphics, Mobile & Embedded",
    items: ["OpenGL ES 2.0", "JNI / NDK", "Camera2 API", "GLSurfaceView", "Three.js", "Android", "React Native", "Arduino", "Embedded C", "CMake"],
  },
  {
    category: "Web, Cloud & Big Data",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "GraphQL", "Tailwind CSS", "AWS", "GCP", "Azure", "Docker", "Nginx", "Redis", "Kafka", "MongoDB"],
  },
];
