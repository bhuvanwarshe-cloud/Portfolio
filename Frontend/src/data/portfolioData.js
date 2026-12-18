// ─── Portfolio Data ───────────────────────────────────────────────
// Centralized, verified dataset for Bhuvan Warshe's portfolio
import { links } from './links';

export const personalInfo = {
  name: "Bhuvan Warshe",
  role: "Full Stack Developer",
  education: "B.Tech, Electronics & Telecommunication Engineering · YCCE, Nagpur",
  cgpa: "9.0 / 10",
  semester: "5th Semester · Expected 2028",
  tagline: "I build real systems, not just projects.",
  email: links.email,
  phone: links.phone,
  location: "Nagpur, Maharashtra, India",
  github: links.github,
  linkedin: links.linkedin,
  leetcode: links.leetcode,
  twitter: "https://twitter.com/bhuvanwarshe",
  resume: links.resume,
  resumeFilename: links.resumeFilename,
  avatar: null,
  bio: [
    "I'm Bhuvan Warshe — an Electronics & Telecommunication Engineering student at Yeshwantrao Chavan College of Engineering (YCCE), Nagpur (9.0/10 CGPA, 5th semester) with hands-on experience building full-stack and AI-enabled applications.",
    "Interested in applied AI, Generative AI, and scalable software architecture, my project work spans React/TypeScript web platforms, Python & FastAPI services, voice-assistant workflows, and data visualization pipelines. Seeking engineering & AI/ML opportunities where I can ship dependable, real-world systems.",
  ],
  stats: [
    { label: "CGPA (YCCE)", value: "9.0" },
    { label: "SIH Internal Qualifies", value: "2×" },
    { label: "Core Projects", value: "9" },
    { label: "Current Semester", value: "5th" },
  ],
};

export const resumeMetadata = {
  fileUrl: links.resume,
  fileName: links.resumeFilename,
  candidateName: "Bhuvan Warshe",
  degree: "B.Tech, Electronics & Telecommunication Engineering",
  institution: "Yeshwantrao Chavan College of Engineering (YCCE), Nagpur",
  graduation: "Expected 2028",
  cgpa: "9.0/10",
  semester: "Currently in 5th semester",
  location: "Nagpur, Maharashtra",
  focus: "Applied AI, Generative AI, Full-Stack Systems & API Services",
  achievements: [
    "Two-time participant in Smart India Hackathon (SIH).",
    "Cleared the college-level internal hackathon in both SIH attempts.",
  ],
};

export const skills = [
  {
    category: "Programming & Core",
    icon: "💻",
    color: "#00d4ff",
    items: [
      { name: "Python", level: 88 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "C++", level: 80 },
      { name: "SQL", level: 84 },
      { name: "HTML5 / CSS3", level: 92 },
    ],
  },
  {
    category: "Frontend & UI",
    icon: "⚛️",
    color: "#38bdf8",
    items: [
      { name: "React.js", level: 90 },
      { name: "Vite / Next.js", level: 84 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Framer Motion", level: 78 },
      { name: "Recharts / CesiumJS", level: 74 },
      { name: "Responsive UX", level: 90 },
    ],
  },
  {
    category: "Backend & Applied AI",
    icon: "⚙️",
    color: "#ef4444",
    items: [
      { name: "Node.js & Express.js", level: 86 },
      { name: "FastAPI", level: 80 },
      { name: "REST APIs & WebSockets", level: 88 },
      { name: "Generative AI / LLMs", level: 82 },
      { name: "AI Agents & LiveKit", level: 78 },
      { name: "JWT / Auth & Security", level: 82 },
    ],
  },
  {
    category: "Databases & Cloud",
    icon: "🗄️",
    color: "#a855f7",
    items: [
      { name: "Supabase (Postgres/Auth)", level: 88 },
      { name: "PostgreSQL / SQLite", level: 84 },
      { name: "Render & Vercel", level: 85 },
      { name: "Git & GitHub", level: 92 },
      { name: "Pandas / Statsmodels", level: 74 },
      { name: "E&TC Fundamentals", level: 80 },
    ],
  },
];

export const featuredCaseStudies = [
  {
    id: "oceanstream",
    rank: "01",
    title: "OceanStream",
    subtitle: "Ocean Data Visualization & Scientific Computing",
    category: "Scientific Computing · 3D Visualization",
    color: "#06b6d4",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)",
    github: links.oceanstreamRepo,
    demo: links.oceanstreamDemo,
    tech: ["React", "CesiumJS", "Three.js", "FastAPI", "Python", "Zarr", "WebSockets", "Copernicus API"],
    problem:
      "Large-scale oceanographic datasets (Copernicus Marine physics/BGC grids and Argo/BGC-Argo float profiles) are multi-dimensional, slow to query directly from origin APIs, and difficult to explore interactively at global scale in a browser.",
    solution:
      "Engineered a tiered data-streaming and visualization platform with transparent dataset routing between forecast and multiyear archives, multi-tier caching (L1 RAM -> L2 Zarr on disk -> L3 origin fetch), and progressive WebSocket delivery into an interactive 3D ocean globe.",
    architecture:
      "React + CesiumJS / Three.js / Leaflet visualization frontend communicating over REST and WebSocket endpoints (/ocean/point, /ocean/snapshot, /ocean/timeline, /argo/nearest) with a FastAPI backend backed by L1 in-memory TTL cache and L2 Zarr stores (phy_data.zarr, bgc_data.zarr, argo_data.zarr).",
    contribution:
      "Contributed to the ocean-data exploration interface, API integration workflows for spatial point queries, depth profiles, and timeline visualizations, and deployment setup.",
    challenges:
      "Balancing responsive sub-second UX with heavy upstream Copernicus/Argo fetches by handling cache-miss states (FETCHING) asynchronously without blocking interactive requests, while coordinating 3D globe rendering layers.",
  },
  {
    id: "skill-bharat",
    rank: "02",
    title: "Skill Bharat — AI-LMIS",
    subtitle: "AI-Enabled Labour Market Intelligence System (SIH 2026 · PS 26246)",
    category: "AI / Data Analytics · MSDE",
    color: "#f97316",
    gradient: "linear-gradient(135deg, #f97316 0%, #10b981 100%)",
    github: links.skillBharatRepo,
    demo: links.skillBharatDemo,
    tech: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "Statsmodels", "Pandas", "NumPy", "SciPy", "React", "TypeScript", "Vite"],
    problem:
      "Skill-training capacity across districts often misaligns with shifting regional labour demand, leading to simultaneous skill shortages in high-growth occupations and oversupply in saturated trades.",
    solution:
      "Built a two-phase Labour Market Intelligence & decision-support system for Smart India Hackathon 2026 (PS 26246, MSDE) that computes weighted demand indices, generates 12-month Holt-Winters ETS forecasts, scores district/occupation gaps, and recommends deterministic training-seat adjustments.",
    architecture:
      "Phase 1 (Completed): Python/FastAPI backend, SQLite + SQLAlchemy schema, idempotent synthetic seed generator (4 pilot states, 24 districts, 10 sectors, 60 occupations), forecasting & alert pipelines, CSV exports, and pytest suite. Phase 2 (Frontend): React + TypeScript + Vite dashboard running in standalone mock/demo mode on Vercel (VITE_USE_MOCK) with i18n and Recharts visualizations; external PLFS/NCS/e-Shram source connectors are adapter stubs backed by synthetic data.",
    contribution:
      "Co-developed the full-stack architecture, data-pipeline documentation, and Phase 2 React/TypeScript dashboard integration for SIH 2026.",
    challenges:
      "Maintaining strict transparency between verified synthetic simulation data and real-world government data feeds while delivering actionable forecasting bounds (80% prediction intervals) and responsive district drilldowns.",
  },
  {
    id: "notepilot-ai",
    rank: "03",
    title: "NotePilot AI",
    subtitle: "AI Lecture Summarization & Knowledge Platform",
    category: "Applied AI · EdTech",
    color: "#38bdf8",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)",
    github: links.notepilotRepo,
    demo: links.notepilotDemo,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "Supabase", "OpenRouter AI"],
    problem:
      "Students spend hours manually transcribing lectures, organizing fragmented PDFs/videos, and converting raw material into structured revision notes, flashcards, and exam practice.",
    solution:
      "Designed a student-focused AI knowledge platform structured around a Transcript Acquisition Engine (TAE) and a Knowledge Engine that transform lecture recordings, PDFs, and chapters into structured smart notes, flashcards, mind maps, quizzes, and exam revision sheets.",
    architecture:
      "React + TypeScript + Vite + Tailwind/Shadcn UI frontend connected to an Express.js modular backend (acquisition, media, processors, repositories, prompts) with Supabase authentication/storage/migrations and AI service integrations (OpenRouter, Whisper, Hugging Face).",
    contribution:
      "Designed the Transcript Acquisition Engine (TAE) and Knowledge Engine architecture, built the React + TypeScript + Vite frontend, and integrated Supabase authentication (active development).",
    challenges:
      "Orchestrating multi-format educational inputs cleanly through a modular acquisition-to-knowledge pipeline while keeping auth, storage, and LLM prompt outputs consistent and fast for students.",
  },
];

export const architectureSystems = [
  {
    id: "oceanstream",
    name: "OceanStream",
    badge: "Scientific Data Pipeline",
    color: "#06b6d4",
    repo: links.oceanstreamRepo,
    summary:
      "Three-tier caching & dataset-routing architecture serving global ocean physics and biogeochemical variables over REST & WebSockets.",
    layers: [
      {
        stage: "01 · Client Visualization",
        title: "3D Ocean Globe & Spatial Explorer",
        status: "implemented",
        tech: "React · CesiumJS · Three.js · Leaflet · Chart.js",
        details: "Interactive globe/map viewport, click-to-query ocean coordinates, depth profiles, and time-series charts.",
      },
      {
        stage: "02 · API & Streaming Gateway",
        title: "FastAPI REST & Progressive WebSocket",
        status: "implemented",
        tech: "FastAPI · Uvicorn · WebSockets (/ocean/point, /snapshot, /timeline, /argo/*)",
        details: "Handles spatial bounding boxes, Argo nearest-float lookups, and non-blocking FETCHING -> streamed updates.",
      },
      {
        stage: "03 · Cache & Storage Hierarchy",
        title: "L1 RAM Cache → L2 Zarr Disk Stores",
        status: "implemented",
        tech: "In-Memory TTL (5 min, <1ms) · Zarr (phy_data, bgc_data, argo_data)",
        details: "Serves cached physics, BGC, and Argo profiles at 5–25ms from local Zarr stores before hitting origin APIs.",
      },
      {
        stage: "04 · Origin Routing",
        title: "Copernicus Marine & Argo Dataset Router",
        status: "implemented",
        tech: "copernicusmarine · argopy · erddapy · xarray",
        details: "Transparently routes recent dates to Analysis/Forecast products and older dates (>~13 months) to Multiyear archives.",
      },
    ],
  },
  {
    id: "skill-bharat",
    name: "Skill Bharat — AI-LMIS",
    badge: "SIH 2026 · PS 26246",
    color: "#f97316",
    repo: links.skillBharatRepo,
    summary:
      "Decoupled two-phase labour market intelligence architecture separating the FastAPI forecasting backend from the React/TS dashboard.",
    layers: [
      {
        stage: "01 · Phase 2 Dashboard UI",
        title: "Skill India Analytics Frontend",
        status: "demo",
        tech: "React · TypeScript · Vite · Recharts · i18next",
        details: "Interactive Overview, Gaps, Alerts, Recommendations, and State/District drilldowns. Runs in standalone mock mode (VITE_USE_MOCK) on Vercel.",
      },
      {
        stage: "02 · Phase 1 API & Auth",
        title: "FastAPI Modular Router & PIN Gate",
        status: "implemented",
        tech: "FastAPI · JWT Bearer Auth · Streaming CSV Exports",
        details: "Completed REST endpoints (/api/summary, /api/gaps, /api/forecast, /api/alerts, /api/recommendations) tested via pytest.",
      },
      {
        stage: "03 · Forecasting & Gap Engines",
        title: "Demand Index, Holt-Winters & Seat Engine",
        status: "implemented",
        tech: "Statsmodels ETS · Pandas · NumPy · SciPy · SQLite/SQLAlchemy",
        details: "12-month forecasts with 80% intervals, 0–100 severity scoring, early-warning alerts, and deterministic seat reallocation rules.",
      },
      {
        stage: "04 · External Data Connectors",
        title: "PLFS, NCS, e-Shram & PMKVY Adapters",
        status: "planned",
        tech: "Modular Connector Interfaces · Synthetic Simulation Seed",
        details: "Currently backed by an idempotent synthetic seed generator (4 states, 24 districts, 60 occupations); live official government feeds are planned.",
      },
    ],
  },
  {
    id: "notepilot-ai",
    name: "NotePilot AI",
    badge: "TAE + Knowledge Engine",
    color: "#38bdf8",
    repo: links.notepilotRepo,
    summary:
      "Modular lecture-acquisition and structured knowledge-generation architecture (actively under development).",
    layers: [
      {
        stage: "01 · Frontend Workspace",
        title: "React + TypeScript Study Studio",
        status: "implemented",
        tech: "React · TypeScript · Vite · Tailwind CSS · Shadcn UI",
        details: "Student interface with Supabase authentication, lecture upload/input flows, smart notes, flashcards, mind maps, and quizzes.",
      },
      {
        stage: "02 · Transcript Acquisition Engine (TAE)",
        title: "Media & Source Ingestion Pipeline",
        status: "demo",
        tech: "Express.js · backend/src/acquisition & media · Whisper",
        details: "Extracts and normalizes transcripts from lecture audio, video, and document sources for downstream processing.",
      },
      {
        stage: "03 · Knowledge Engine",
        title: "Structured Learning Generator",
        status: "demo",
        tech: "backend/src/processors · OpenRouter · Hugging Face",
        details: "Transforms raw transcripts via curated prompt templates into structured notes, flashcards, quizzes, and exam revision sheets.",
      },
      {
        stage: "04 · Persistence Layer",
        title: "Supabase Postgres & Migrations",
        status: "implemented",
        tech: "Supabase Auth · PostgreSQL · Storage · SQL Migrations",
        details: "Manages authenticated user sessions, uploaded study assets, and persisted generated study modules.",
      },
    ],
  },
  {
    id: "bucky-ai",
    name: "BUCKY AI",
    badge: "Real-Time Voice Agent",
    color: "#00d4ff",
    repo: links.buckyRepo,
    summary:
      "Low-latency WebRTC voice-to-voice assistant architecture bridging a Next.js UI with a Python LiveKit + Gemini Realtime agent.",
    layers: [
      {
        stage: "01 · Voice Client UI",
        title: "Next.js + LiveKit React Interface",
        status: "implemented",
        tech: "Next.js 15 · React 19 · TypeScript · @livekit/components-react",
        details: "Deployed on Vercel; provides one-click 'Talk to BUCKY' session controls and real-time audio visualization.",
      },
      {
        stage: "02 · Realtime Transport",
        title: "LiveKit Cloud WebRTC / WebSocket",
        status: "implemented",
        tech: "LiveKit Agents · LiveKit Server SDK",
        details: "Streams bidirectional low-latency audio with interruptible barge-in response handling.",
      },
      {
        stage: "03 · Cognitive Voice Agent",
        title: "Python Agent + Gemini Realtime",
        status: "implemented",
        tech: "Python (Bucky_Backend/agent2.py) · Google Gemini Realtime · Render",
        details: "Orchestrates speech-to-speech reasoning, system prompts, and low-latency response generation.",
      },
      {
        stage: "04 · Memory & Tool Execution",
        title: "Mem0 Memory & Action Tools",
        status: "implemented",
        tech: "Mem0 (Conmemory.py) · Google Search · Weather · Windows Control (local)",
        details: "Persists conversational context across sessions and invokes web/weather tools (desktop control available in local mode).",
      },
    ],
  },
];

export const journeyMilestones = [
  {
    period: "2024 — Present (Expected 2028)",
    badge: "Education",
    title: "B.Tech in Electronics & Telecommunication Engineering",
    organization: "Yeshwantrao Chavan College of Engineering (YCCE), Nagpur",
    color: "#00d4ff",
    description:
      "Currently in 5th semester maintaining a 9.0/10 CGPA. Building strong engineering and problem-solving fundamentals while bridging E&TC hardware intuition with full-stack software and applied AI.",
    tags: ["9.0 / 10 CGPA", "5th Semester", "E&TC Engineering"],
  },
  {
    period: "Full-Stack Foundations",
    badge: "Core Systems",
    title: "CampusFlow & CircuitForge — Academic & Hardware Collaboration",
    organization: "End-to-End Web Platforms",
    color: "#a855f7",
    description:
      "Built role-based academic and electronics project portals (Admin, Teacher, Student workflows, teacher-invitation flows, deliverables tracking) using React, TypeScript, Node.js, Express, PostgreSQL, and Supabase.",
    tags: ["React", "Express.js", "Supabase", "Vercel & Render"],
  },
  {
    period: "Applied AI & Agents",
    badge: "AI Systems",
    title: "BUCKY AI & NotePilot AI — Voice Agents & Learning Pipelines",
    organization: "Generative AI Engineering",
    color: "#38bdf8",
    description:
      "Built BUCKY AI (Python + LiveKit + Gemini Realtime + Mem0 voice assistant deployed on Render/Vercel) and designed NotePilot AI's Transcript Acquisition Engine (TAE) and Knowledge Engine architecture.",
    tags: ["Python", "LiveKit", "Gemini Realtime", "OpenRouter AI"],
  },
  {
    period: "Smart India Hackathon (2× Attempts)",
    badge: "Hackathon Milestone",
    title: "Two-Time SIH Participant & 2× Internal Hackathon Qualifier",
    organization: "Smart India Hackathon (SIH)",
    color: "#f97316",
    description:
      "Cleared the college-level internal hackathon in both SIH attempts. Built MUSE AI (SIH1648 — AI Museum Concierge & Ticketing) and Skill Bharat AI-LMIS (SIH 2026 PS 26246 · MSDE forecasting & seat-allocation system).",
    tags: ["SIH Qualifier (2×)", "SIH26246 · MSDE", "FastAPI & Statsmodels"],
  },
  {
    period: "Scientific Computing & DSA",
    badge: "Continuous Growth",
    title: "OceanStream & Daily Algorithmic Problem Solving",
    organization: "Scientific Visualization & LeetCode / GitHub",
    color: "#10b981",
    description:
      "Contributed to OceanStream (Copernicus Marine + Argo floats + tiered RAM/Zarr caching + 3D Cesium globe) while continuously sharpening DSA in Python/C++ on LeetCode and shipping on GitHub.",
    tags: ["OceanStream", "Zarr & WebSockets", "DSA (Python / C++)"],
  },
];

export const projects = [
  {
    id: "oceanstream",
    title: "OceanStream",
    subtitle: "Ocean Data Visualization & Scientific Computing",
    description:
      "A high-performance ocean-data visualization and exploration platform engineered for large-scale oceanographic datasets, integrating Copernicus Marine routing, Argo/BGC-Argo floats, tiered RAM/Zarr caching, and progressive WebSocket streaming.",
    tech: ["React", "CesiumJS", "Three.js", "FastAPI", "Zarr", "WebSockets"],
    color: "#06b6d4",
    secondaryColor: "#0284c7",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 55%, #0f172a 100%)",
    github: links.oceanstreamRepo,
    demo: links.oceanstreamDemo,
    featured: true,
    category: "Ocean Data / Scientific",
    filterGroup: "data-ai",
    visualType: "ocean",
    icon: "🌊",
    status: "live",
    highlights: [
      "Transparent Copernicus Marine dataset routing across forecast and multiyear historical archives",
      "Core Argo and BGC-Argo float profile integration (temperature, salinity, currents, sea level, oxygen, chlorophyll)",
      "Three-tier caching architecture: L1 RAM (<1ms) -> L2 Zarr on disk (5-25ms) -> L3 origin fetch",
      "Progressive WebSocket streaming with spatial point queries, bounding-box snapshots, and timelines",
    ],
  },
  {
    id: "skill-bharat",
    title: "Skill Bharat — AI-LMIS",
    subtitle: "AI-Enabled Labour Market Intelligence System",
    description:
      "Smart India Hackathon 2026 (SIH26246 · MSDE) decision-support platform connecting labour-market demand signals with skill-training supply to forecast 12-month gaps, detect shortages/oversupply, and guide training-seat allocation.",
    tech: ["Python", "FastAPI", "SQLite", "SQLAlchemy", "Statsmodels", "Pandas", "React", "TypeScript", "Vite"],
    color: "#f97316",
    secondaryColor: "#10b981",
    gradient: "linear-gradient(135deg, #f97316 0%, #0ea5e9 55%, #10b981 100%)",
    github: links.skillBharatRepo,
    demo: links.skillBharatDemo,
    featured: true,
    category: "AI / Data Analytics · SIH26246",
    filterGroup: "data-ai",
    visualType: "workforce",
    icon: "📊",
    status: "live",
    metaBadge: "SIH 2026 · MSDE",
    highlights: [
      "Demand index pipeline, Holt-Winters 12-month forecasting (Statsmodels/SciPy), and district/occupation gap scoring",
      "Early-warning shortage/oversupply alerts and deterministic training-seat allocation recommendations",
      "REST API with FastAPI, SQLite + SQLAlchemy, CSV exports, and PIN-gated demo authentication",
    ],
    implementationStatus: {
      completed:
        "Phase 1 backend & analytics engine (FastAPI, SQLite/SQLAlchemy, synthetic data pipeline across 4 pilot states & 24 districts, Holt-Winters forecasting, alerts, seat recommendations, pytest suite) and Phase 2 React/Vite/TypeScript dashboard UI.",
      partial:
        "Deployed Vercel frontend runs in standalone mock/demo mode (VITE_USE_MOCK) when not paired with a live FastAPI backend instance.",
      planned:
        "External government source connectors (PLFS, NCS, e-Shram, PMKVY) are modular adapter interfaces backed by synthetic simulation data rather than live official feeds.",
    },
  },
  {
    id: "notepilot-ai",
    title: "NotePilot AI",
    subtitle: "AI Lecture Summarization & Study Platform",
    description:
      "AI-powered student lecture summarization and knowledge management platform (In Progress) with a Transcript Acquisition Engine (TAE) and Knowledge Engine transforming lectures, PDFs, and videos into notes, flashcards, mind maps, and quizzes.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase", "OpenRouter AI"],
    color: "#38bdf8",
    secondaryColor: "#8b5cf6",
    gradient: "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)",
    github: links.notepilotRepo,
    demo: links.notepilotDemo,
    featured: true,
    category: "AI / EdTech",
    filterGroup: "data-ai",
    visualType: "notes",
    icon: "📝",
    status: "live",
    highlights: [
      "Designed Transcript Acquisition Engine (TAE) and Knowledge Engine pipeline",
      "Built React, Vite, and TypeScript frontend with Supabase authentication",
      "Generates smart notes, flashcard decks, mind maps, quizzes, and exam revision sheets",
    ],
  },
  {
    id: "bucky-ai",
    title: "BUCKY AI",
    subtitle: "Real-Time Voice AI Assistant",
    description:
      "Python-based voice AI assistant powered by LiveKit Agents and Google Gemini Realtime, featuring low-latency speech-to-speech interaction, interruptible barge-in responses, Mem0 persistent memory, and tool calling.",
    tech: ["Python", "LiveKit", "Gemini Realtime", "Next.js", "TypeScript", "Mem0", "Render"],
    color: "#00d4ff",
    secondaryColor: "#3b82f6",
    gradient: "linear-gradient(135deg, #00d4ff 0%, #2563eb 100%)",
    github: links.buckyRepo,
    demo: links.buckyDemo,
    featured: true,
    category: "AI / Voice",
    filterGroup: "data-ai",
    visualType: "voice",
    icon: "🦾",
    status: "live",
    highlights: [
      "Python voice-assistant prototype using LiveKit with backend deployed on Render",
      "Low-latency WebRTC speech-to-speech conversations via Gemini Realtime",
      "Long-term conversational memory via Mem0 and web/weather tool execution",
    ],
  },
  {
    id: "campusflow",
    title: "CampusFlow",
    subtitle: "Full-Stack Academic Management Platform",
    description:
      "Role-based college platform connecting students, teachers, and administrators with separate workflows, teacher-invitation functionality, AI-assisted evaluation via OpenRouter, and Supabase + PostgreSQL deployed on Vercel and Render.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Supabase", "PostgreSQL"],
    color: "#a855f7",
    secondaryColor: "#7c3aed",
    gradient: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)",
    github: links.campusflowRepo,
    demo: links.campusflow,
    featured: true,
    category: "Full Stack",
    filterGroup: "fullstack",
    visualType: "campus",
    icon: "🎓",
    status: "live",
    highlights: [
      "Separate Admin, Teacher, and Student role-based workflows",
      "Implemented teacher-invitation onboarding functionality",
      "Deployed full-stack architecture across Vercel and Render with Supabase",
    ],
  },
  {
    id: "muse-ai",
    title: "MUSE AI",
    subtitle: "Museum Discovery & Cultural Travel Platform",
    description:
      "AI-concierge web platform and museum ticketing assistant (SIH1648) helping visitors discover museums, plan cultural journeys, check ticket availability, and complete bookings.",
    tech: ["React", "TypeScript", "Node.js", "Express", "Gemini AI", "Supabase", "Razorpay"],
    color: "#f59e0b",
    secondaryColor: "#ec4899",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
    github: links.museRepo,
    demo: null,
    featured: false,
    category: "AI / Ticketing",
    filterGroup: "data-ai",
    visualType: "muse",
    icon: "🏛️",
    status: "live",
    highlights: [
      "Conversational AI museum discovery, comparison, and cultural itinerary planning",
      "End-to-end ticket availability, Razorpay payment flow, and digital QR ticket generation",
      "Built with Gemini AI, MCP trip tools, Express, and Supabase",
    ],
  },
  {
    id: "circuitforge",
    title: "CircuitForge",
    subtitle: "Electronics Project Collaboration & Submission Platform",
    description:
      "Electronics project collaboration and submission platform for engineering students—streamlining project intake, student-admin review workflows, progress tracking, and deliverable handoff with React, Express, and Supabase.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase", "JWT"],
    color: "#10b981",
    secondaryColor: "#00d4ff",
    gradient: "linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)",
    github: links.circuitforgeRepo,
    demo: links.circuitforgeDemo,
    featured: false,
    category: "Full Stack / Hardware",
    filterGroup: "fullstack",
    visualType: "circuit",
    icon: "⚡",
    status: "live",
    highlights: [
      "Student portal for electronics project submissions, authentication, and status tracking",
      "Admin review workflow for managing submissions, deliverables, and progress updates",
      "Express REST API with Multer file handling, JWT auth, and Supabase backend services",
    ],
  },
  {
    id: "cricpulsex",
    title: "CricPulseX",
    subtitle: "Real-Time Cricket Analytics Platform",
    description:
      "A real-time cricket analytics platform delivering live scores, player statistics, match insights, and data-rich dashboard visualizations powered by responsive APIs and WebSockets.",
    tech: ["React", "Node.js", "Express", "Cricket API", "WebSockets"],
    color: "#00d4ff",
    secondaryColor: "#0ea5e9",
    gradient: "linear-gradient(135deg, #00d4ff 0%, #0ea5e9 100%)",
    github: links.cricpulsexRepo,
    demo: null,
    featured: false,
    category: "Full Stack",
    filterGroup: "fullstack",
    visualType: "pulse",
    icon: "🏏",
    status: "live",
  },
  {
    id: "shield",
    title: "SHIELD",
    subtitle: "AI Developer Security & Code Intelligence",
    description:
      "An upcoming AI-powered developer security and code intelligence concept designed to scan repositories for vulnerabilities, suggest hardened patterns, and surface real-time codebase threat insights.",
    tech: ["React", "Python", "FastAPI", "OpenAI", "Docker"],
    color: "#ef4444",
    secondaryColor: "#dc2626",
    gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    github: null,
    demo: null,
    featured: false,
    category: "AI / Security",
    filterGroup: "data-ai",
    visualType: "shield",
    icon: "🛡️",
    status: "future",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Activity", href: "#activity" },
  { label: "Journey", href: "#journey" },
  { label: "Résumé", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "GitHub", href: links.github, icon: "github" },
  { label: "LinkedIn", href: links.linkedin, icon: "linkedin" },
  { label: "LeetCode", href: links.leetcode, icon: "leetcode" },
  { label: "Email", href: links.mailto, icon: "mail" },
];

export const mindsetValues = [
  {
    icon: "🛡️",
    title: "Discipline",
    subtitle: "Captain America",
    description: "No shortcuts. No excuses. Code written with intention, tested with rigor, delivered with pride.",
    color: "#00d4ff",
    accent: "cap",
  },
  {
    icon: "⚡",
    title: "Innovation",
    subtitle: "Tony Stark",
    description: "Push boundaries. Think three moves ahead. Build systems that didn't exist yesterday.",
    color: "#ef4444",
    accent: "stark",
  },
  {
    icon: "🔄",
    title: "Consistency",
    subtitle: "The Foundation",
    description: "Greatness isn't a moment. It's showing up every day, shipping every week, improving every sprint.",
    color: "#a855f7",
    accent: "neutral",
  },
  {
    icon: "🏗️",
    title: "Builder Mindset",
    subtitle: "Real Execution",
    description: "I don't just plan. I prototype, iterate, and ship. Ideas without execution are just dreams.",
    color: "#f59e0b",
    accent: "neutral",
  },
];

export const codeSnippet = `// Bhuvan's developer philosophy 🚀
const developer = {
  name: "Bhuvan Warshe",
  background: "B.Tech E&TC · YCCE (9.0 CGPA)",
  stack: ["Python", "React", "TypeScript", "FastAPI"],
  currentlyBuilding: "AI & full-stack systems",
  philosophy: "Build it right, not just fast",
  
  async solve(problem) {
    const plan = this.architect(problem);
    const code = await this.build(plan);
    const result = this.ship(code.tested());
    return result; // always production-ready
  },
  
  values: {
    code: "clean & purposeful",
    systems: "scalable & resilient",
    mindset: "Tony's innovation + Cap's discipline",
  }
};

developer.solve("your next big challenge");
`;
