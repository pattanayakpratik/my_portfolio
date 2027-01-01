/**
 * Single source of truth for all personal content on the portfolio.
 * Update values here and every section of the site picks them up.
 */

export const profile = {
  name: "Pratik Pattanayak",
  firstName: "Pratik",
  role: "Backend & AI Engineer",
  location: "Mumbai, India",
  email: "mr.pratikpattanayak@gmail.com",
  resume: "/Pratik_Pattanayak_Resume.pdf",
  summary:
    "Junior Software Developer at Dirtcube Interactive, building backend systems, analytics dashboards, and Generative AI integrations with TypeScript, Python, and PostgreSQL.",
  socials: {
    github: "https://github.com/pattanayakpratik",
    linkedin: "https://www.linkedin.com/in/pattanayakpratik",
    leetcode: "https://leetcode.com/u/pattanayakpratik/",
  },
} as const;

/** The project count must match featuredProjects + otherProjects (checked in tests). */
export const stats = [
  { value: "8.65", label: "B.Sc. IT CGPI" },
  { value: "AWS", label: "ML & AI training" },
  { value: "15", label: "GitHub projects" },
] as const;

/** Logos shown in the scrolling tech marquee (files live in /public/svg/tech). */
export const techStack = [
  { name: "Python", icon: "python" },
  { name: "Flask", icon: "flask" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Next.js", icon: "next" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Supabase", icon: "supabase" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Gemini", icon: "gemini" },
  { name: "TensorFlow", icon: "tensorflow" },
  { name: "scikit-learn", icon: "scikitlearn" },
  { name: "Pandas", icon: "pandas" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "React", icon: "react" },
  { name: "Flutter", icon: "flutter" },
  { name: "Dart", icon: "dart" },
  { name: "Java", icon: "java" },
  { name: "C++", icon: "cplusplus" },
  { name: "C#", icon: "csharp" },
  { name: ".NET", icon: "dotnet" },
  { name: "Bash", icon: "bash" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "AWS", icon: "aws" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Postman", icon: "postman" },
  { name: "LeetCode", icon: "leetcode" },
] as const;

export interface Experience {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  points: { title: string; text: string }[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    role: "Junior Software Developer",
    company: "Dirtcube Interactive",
    period: "Jul 2026 — Present",
    current: true,
    points: [
      {
        title: "Analytics Dashboard",
        text: "Designed and built most of the internal analytics dashboard for riff, a platform for making and playing AI-generated games. It covers growth, retention cohorts, funnels, revenue, and costs, using Next.js, TypeScript, and PostgreSQL.",
      },
      {
        title: "SQL Performance & Caching",
        text: "Moved heavy analytics into SQL-native aggregations and rollup tables with a dedicated database pool and a shared Redis cache, so long date ranges that used to time out now load reliably.",
      },
      {
        title: "Push Notifications & Event Pipeline",
        text: "Built most of the push notification engine, with segmented campaigns and automated engagement messages, and helped replace a third-party analytics tool with an in-house event pipeline across web, server, and mobile.",
      },
      {
        title: "AI Marketing Studio",
        text: "Contributed LLM agents that propose Meta, Google, and Reddit ad actions for a person to approve before anything goes live.",
      },
      {
        title: "Store Operations & Live 3D World",
        text: "Built App Store and Google Play tooling for ratings, crash monitoring, review replies, and phased rollouts, plus a real-time Three.js world that shows live product activity.",
      },
      {
        title: "Mobile App & Reliability",
        text: "Instrumented analytics in the Expo / React Native app, added the iOS notification service extension and cold-start push routing, and set up role-based access control and Sentry error monitoring.",
      },
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "React Native", "Expo", "Three.js", "AI Agents"],
  },
  {
    role: "Python & AI Developer",
    company: "Self-Employed / Freelance",
    period: "2024 — Present",
    current: true,
    points: [
      {
        title: "End-to-End AI Engineering",
        text: "Architected, developed, and deployed custom AI-powered applications, intelligent desktop assistants, and network automation tools.",
      },
      {
        title: "Backend & LLM Architecture",
        text: "Integrated Generative AI APIs (Gemini, LLaMA via Groq) into production workflows, applying prompt engineering and context building to sharpen LLM reasoning.",
      },
    ],
    tags: ["Gemini", "Groq / LLaMA", "RAG", "Flask", "Automation"],
  },
];

export interface Education {
  title: string;
  detail: string;
  image?: string;
}

export const education: Education[] = [
  {
    title: "B.Sc. Information Technology",
    detail: "Graduated 2026 · CGPI 8.65 · Sem 6 SGPA 9.10",
  },
  {
    title: "Higher Secondary (WBCHSE)",
    detail: "Datan Bhagabat Charan High School · 2023 · 65.2% (Grade B+)",
  },
  {
    title: "Secondary (WBBSE)",
    detail: "Arunya Netaji Siksha Niketan · 2021 · 83.85% (Grade A+)",
  },
];

export interface Certification {
  title: string;
  detail: string;
  image?: string;
}

export const certifications: Certification[] = [
  {
    title: "AWS Training & Certification",
    detail: "Fundamentals of Machine Learning and Artificial Intelligence · Completion certificate, 2026",
    image: "/certifications/AIMLbyAWS.pdf"
  },
  { 
    title: "Python for Data Science", 
    detail: "SkillEcted",
    image: "/certifications/pydataScience.pdf"
  },
  { title: "MS-CIT", detail: "MKCL · 2024" },
];

export interface ProjectScreenshot {
  id: string;
  label: string;
  shortTag: string;
  stateColor: string;
  caption: string;
  src: string;
}

export interface FeaturedProject {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: "cypher" | "pyshare";
  repo: string;
  tags: string[];
  version?: string;
  downloadUrl?: string;
  releaseUrl?: string;
  liveUrl?: string;
  showcaseUrl?: string;
  fileSize?: string;
  screenshots?: ProjectScreenshot[];
  extendedDetails?: {
    overview: string;
    specs: { title: string; desc: string; icon: string }[];
    quickStart: string[];
  };
}

/** Latest PyShare release. Change it here and every download link and label follows. */
export const PYSHARE_VERSION = "v5.1.0";
const pyshareDownloads = `https://github.com/pattanayakpratik/PyShare/releases/download/${PYSHARE_VERSION}`;
export const pyshareLinks = {
  portable: `${pyshareDownloads}/PyShare.exe`,
  setup: `${pyshareDownloads}/PyShare-Setup-${PYSHARE_VERSION}.exe`,
  universalZip: `${pyshareDownloads}/PyShare-${PYSHARE_VERSION}-Universal.zip`,
  release: `https://github.com/pattanayakpratik/PyShare/releases/tag/${PYSHARE_VERSION}`,
} as const;

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Cypher",
    tagline: "Holographic F.R.I.D.A.Y. Desktop HUD & Autonomous Voice Assistant",
    description:
      "A futuristic desktop AI assistant featuring an animated multi-ring Arc Reactor HUD, an animated 32-band voice visualizer, telemetry gauges, and OS automation powered by Google Gemini 2.5 Flash.",
    highlights: [
      "Gemini 2.5 Flash as the main model with saved chat memory, and automatic fallback to LLaMA 3.3 70B on Groq",
      "Voice-driven Gmail reading and sending (IMAP/SMTP) and WhatsApp messages",
      "Sci-fi PyQt5 holographic HUD with 4 reactive operational states & Arc Reactor",
      "Built-in Holographic Credentials Vault with live Google AI Studio connection test",
    ],
    image: "cypher",
    repo: "https://github.com/pattanayakpratik/Cypher-AI",
    showcaseUrl: "/projects/cypher",
    tags: ["Python", "Gemini", "Groq", "PyQt5", "Edge-TTS", "Standalone EXE", "Automation"],
    downloadUrl: "https://github.com/pattanayakpratik/Cypher-AI/releases/latest/download/Cypher-AI.exe",
    releaseUrl: "https://github.com/pattanayakpratik/Cypher-AI/releases/latest",
    fileSize: "176 MB",
    screenshots: [
      {
        id: "idle",
        label: "Standby (Idle)",
        shortTag: "STANDBY",
        stateColor: "#22d3ee",
        caption: "Ambient cyan vector Arc Reactor featuring a 48-tick radar compass calibration ring, 3 energy blades, counter-rotating orbital satellite beads, and targeting reticles.",
        src: "/projects/cypher/cypher_gui_idle.png",
      },
      {
        id: "listening",
        label: "Listening",
        shortTag: "LISTENING",
        stateColor: "#4ade80",
        caption: "Matrix-green alert protocol with expanding sonar ripple wave pulses radiating outward from the reactor core during microphone speech capture.",
        src: "/projects/cypher/cypher_gui_listening.png",
      },
      {
        id: "processing",
        label: "Processing",
        shortTag: "PROCESSING",
        stateColor: "#38bdf8",
        caption: "Electric-blue vortex hyperspeed core rotation with accelerated energy arcs while Google Gemini 2.5 Flash synthesizes contextual responses.",
        src: "/projects/cypher/cypher_gui_processing.png",
      },
      {
        id: "speaking",
        label: "Vocalizing",
        shortTag: "SPEAKING",
        stateColor: "#f43f5e",
        caption: "Neon-magenta HUD color transition, harmonic core vocal pulse, and an animated 32-band voice visualizer with decaying peak caps.",
        src: "/projects/cypher/cypher_gui_speaking.png",
      },
      {
        id: "vault",
        label: "Credentials Vault",
        shortTag: "CONFIG",
        stateColor: "#fbbf24",
        caption: "Holographic glassmorphism settings dialog: configure Gemini, Groq, OpenWeather, and Gmail credentials with live diagnostic testing and zero-restart hot-reloading.",
        src: "/projects/cypher/cypher_settings_dialog.png",
      },
    ],
    extendedDetails: {
      overview:
        "Cypher AI is an autonomous desktop companion engineered in Python and PyQt5. Inspired by Iron Man's F.R.I.D.A.Y., it bridges generative AI intelligence with system-level Windows automation, neural speech synthesis, and real-time hardware telemetry.",
      specs: [
        {
          title: "Multi-Ring Arc Reactor",
          desc: "48-tick radar compass, counter-rotating energy blades, orbital satellite beads, and central targeting crosshairs.",
          icon: "reactor",
        },
        {
          title: "32-Band Voice Visualizer",
          desc: "Animated bars that change with each assistant state, with floating white peak caps that decay smoothly.",
          icon: "audio",
        },
        {
          title: "12-Segment LED Telemetry",
          desc: "Real-time hardware gauges for CPU load, RAM allocation, battery status, and disk storage with color shifts.",
          icon: "telemetry",
        },
        {
          title: "One-Click Credentials Vault",
          desc: "Configure API keys inside the GUI with live AI Studio connection probes and zero manual .env editing.",
          icon: "vault",
        },
      ],
      quickStart: [
        "Download the standalone Cypher-AI.exe (176 MB) — no Python or terminal needed.",
        "Double-click to launch the holographic interface.",
        "Enter your free Google Gemini API key into the Vault and start voice commanding!",
      ],
    },
  },
  {
    title: "PyShare",
    tagline: "High-Speed Cross-Device File Transfer, LAN Quick Chat & Universal Clipboard",
    description:
      "A modern, ultra-fast cross-platform file transfer, LAN quick chat, and universal clipboard hub. Effortlessly share files, photos, media, and text between PC, Mac, iPhone, Android, and Tablets with zero configuration via WebRTC P2P or offline local Wi-Fi.",
    highlights: [
      "New in v5.1: share any file or folder from the Windows right-click menu, sent from where it is without making a copy",
      "Quick Chat between devices, plus cancellable transfers with live progress, speed, and time left",
      "Knock-to-Join: guests ask to join and the host approves or declines, with no PIN typing",
      "Active Peer Inspector with masked IPs, custom device nicknames, and 1-click session revocation",
      "HTTP 206 Partial Content byte-range streaming for seekable media & recursive folder preservation",
      "Official Inno Setup Installer (with AppMutex), Standalone Portable EXE, and Universal ZIP",
      "Indexed by XERJ Corpus Hub for open security hardening, rate limiting, and web host UX architecture",
    ],
    image: "pyshare",
    repo: "https://github.com/pattanayakpratik/PyShare",
    showcaseUrl: "/projects/pyshare",
    liveUrl: "https://pyshare.vercel.app",
    tags: ["WebRTC", "Python", "P2P", "Fast Transfer", "Standalone EXE", "Sockets", "Vercel"],
    version: PYSHARE_VERSION,
    downloadUrl: pyshareLinks.portable,
    releaseUrl: pyshareLinks.release,
    fileSize: `${PYSHARE_VERSION} Installer & Portable EXE`,
    screenshots: [
      {
        id: "desktop_host",
        label: "Cyberpunk Desktop Studio",
        shortTag: "DESKTOP STUDIO",
        stateColor: "#00ffcc",
        caption: "Native standalone Windows desktop application: Cyberpunk Neon Liquid Glass studio layout, direct drag-and-drop staging, instant QR pairing, LAN Quick Chat, and active peer inspector.",
        src: "/projects/pyshare/desktop_host.png",
      },
      {
        id: "desktop_client",
        label: "Cyberpunk Desktop Client",
        shortTag: "DESKTOP CLIENT",
        stateColor: "#38bdf8",
        caption: "Native desktop client mode for peer workstations: automatic LAN discovery, real-time chunked streaming progress, and folder upload preservation.",
        src: "/projects/pyshare/desktop_client.png",
      },
      {
        id: "host_dark",
        label: "Cyberpunk Host Studio",
        shortTag: "HOST DARK",
        stateColor: "#38bdf8",
        caption: "Command center for Windows PC: dynamic QR pairing, 30s PIN countdown, 1-click Cloudflare tunnel, received/shared files manager with ZIP-all download, and live SSE event monitor.",
        src: "/projects/pyshare/host_dark.png",
      },
      {
        id: "host_light",
        label: "Liquid Glass Host (Light)",
        shortTag: "HOST LIGHT",
        stateColor: "#0284c7",
        caption: "High-contrast luxury liquid glass theme with pearl backdrop and specular top borders, designed for daylight readability.",
        src: "/projects/pyshare/host_white.png",
      },
      {
        id: "mobile_host_dark",
        label: "Mobile Host (Cyberpunk)",
        shortTag: "PHONE AS HOST",
        stateColor: "#a855f7",
        caption: "Phone-to-phone WebRTC P2P mode: Phone A creates an instant Room PIN and QR code directly in mobile Safari or Chrome with zero PC required.",
        src: "/projects/pyshare/mobile_host_dark.png",
      },
      {
        id: "mobile_host_white",
        label: "Mobile Host (Liquid Glass)",
        shortTag: "PHONE HOST LIGHT",
        stateColor: "#06b6d4",
        caption: "Phone-to-phone hosting in crisp luxury liquid glass light theme.",
        src: "/projects/pyshare/mobile_host_white.png",
      },
      {
        id: "client_login",
        label: "PIN Keypad & Rate Limiter",
        shortTag: "SECURITY PIN",
        stateColor: "#f43f5e",
        caption: "Touch-friendly PIN keypad authentication with a 30-second lockout after 5 wrong attempts.",
        src: "/projects/pyshare/client_login.png",
      },
      {
        id: "client_mobile",
        label: "Cyberpunk Mobile Client",
        shortTag: "CLIENT DARK",
        stateColor: "#10b981",
        caption: "Touch-friendly mobile client with Send-to-PC cloud dropzone, Download files manager with search, media preview lightbox, and 1-tap clipboard beam.",
        src: "/projects/pyshare/client_dark.png",
      },
      {
        id: "client_white",
        label: "Liquid Glass Client (Light)",
        shortTag: "CLIENT LIGHT",
        stateColor: "#14b8a6",
        caption: "High-contrast client files manager and upload queue in light mode.",
        src: "/projects/pyshare/client_white.png",
      },
      {
        id: "web_transfer",
        label: "Instant Web Transfer",
        shortTag: "ZERO INSTALL",
        stateColor: "#f59e0b",
        caption: "Browser-to-browser WebRTC DataChannel transfer running live on pyshare.vercel.app with direct-to-disk File System Access API streaming.",
        src: "/projects/pyshare/web_transfer.png",
      },
      {
        id: "guide",
        label: "Interactive Guide",
        shortTag: "HOW-TO GUIDE",
        stateColor: "#6366f1",
        caption: "Comprehensive built-in visual user manual and troubleshooting guide: step-by-step connection instructions for Wi-Fi LAN, Hotspot, and Web P2P modes.",
        src: "/projects/pyshare/guide.png",
      },
    ],
    extendedDetails: {
      overview:
        "PyShare is an ultra-fast, cross-device file transfer and clipboard hub designed for instant connectivity between PC, Mac, iPhone, Android, and Tablets. It offers two flexible operation modes: a zero-install WebRTC P2P web app hosted at pyshare.vercel.app, and a standalone offline Windows executable capable of 50–100 MB/s local network speeds.",
      specs: [
        {
          title: "WebRTC P2P Engine",
          desc: "Direct browser-to-browser DataChannels with STUN signaling for worldwide cross-device transfer without installing software.",
          icon: "webrtc",
        },
        {
          title: "HTTP 206 Streaming",
          desc: "Partial content byte-range streaming for instantaneous video/audio scrubbing and playback directly in browser lightboxes.",
          icon: "stream",
        },
        {
          title: "Universal Clipboard Sync",
          desc: "Bidirectional text/link sharing with in-memory state and 1-click native Windows OS clipboard injection.",
          icon: "clipboard",
        },
        {
          title: "Zero-Config Discovery & Tunnel",
          desc: "Dynamic QR generation, rotating 4-digit PIN with grace period, mDNS Zeroconf broadcast, and 1-click Cloudflare Internet Tunnel.",
          icon: "tunnel",
        },
      ],
      quickStart: [
        "Instant Web Mode: Open pyshare.vercel.app in any browser, tap 'Create Room', and scan QR code on another device.",
        "Desktop App Mode: Download PyShare.exe standalone (no Python required) and double-click to launch the offline hub.",
        "Connect phones and laptops via local Wi-Fi, hotspot, or Internet tunnel to share files and clipboard at maximum speeds.",
      ],
    },
  },
];

export interface MiniProject {
  title: string;
  description: string;
  repo: string;
  tags: string[];
  liveUrl?: string;
  /** Button text for liveUrl; defaults to "Live". */
  liveLabel?: string;
  apkUrl?: string;
  badge?: string;
}

export const otherProjects: MiniProject[] = [
  {
    title: "PulseEngine",
    description:
      "Distributed multi-channel notification infrastructure featuring an ACID Transactional Outbox, 2-lane priority worker isolation, Redis Lua token-bucket rate limiter, 24h idempotency guard, and dynamic AST JSON-to-SQL segment resolver.",
    repo: "https://github.com/pattanayakpratik/PulseEngine",
    liveUrl: "https://pulse-engine-dashboard-ten.vercel.app",
    badge: "LIVE VERCEL",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Next.js", "Distributed Systems", "Docker"],
  },
  {
    title: "Smart Campus & Multi-Tenant Attendance",
    description:
      "Attendance and timetable management platform with dynamic QR code projection, GPS geofencing radius validation, a fixed weekly timetable, per-institute data isolation, and a Flutter Android app.",
    repo: "https://github.com/pattanayakpratik/attendance_project",
    liveUrl: "https://smartcampus-attendance.vercel.app",
    apkUrl: "https://github.com/pattanayakpratik/attendance_project/releases/download/v1.0.0/smart-campus-attendance-v1.0.0.apk",
    badge: "WEB & ANDROID APK",
    tags: ["Next.js", "Flutter", "Flask", "Supabase", "PostgreSQL", "Mobile"],
  },
  {
    title: "QueryForge",
    description:
      "Text-to-SQL engine that turns plain-English questions into safe, read-only SQL and charts. A SQLGlot firewall blocks unsafe queries, an EXPLAIN check stops expensive ones, and failed queries are repaired automatically in up to 3 attempts.",
    repo: "https://github.com/pattanayakpratik/QueryForge",
    badge: "AI & SQL",
    tags: ["FastAPI", "LLM", "RAG", "PostgreSQL", "Next.js", "Docker"],
  },
  {
    title: "PyOutbox",
    description:
      "Python CLI and library, published on PyPI, for sending single or bulk emails, reading and replying to mail, and managing drafts across Gmail, Outlook, Yahoo, Zoho, iCloud, and custom SMTP/IMAP servers.",
    repo: "https://github.com/pattanayakpratik/pyoutbox",
    liveUrl: "https://pypi.org/project/pyoutbox/",
    liveLabel: "PyPI",
    badge: "ON PYPI",
    tags: ["Python", "CLI", "Automation", "SQLite"],
  },
  {
    title: "AI Transaction Processor",
    description:
      "Django REST API that takes a CSV of transactions, cleans and processes it in a Celery queue, flags anomalies with statistical rules, and uses Gemini to classify and summarise the results.",
    repo: "https://github.com/pattanayakpratik/AI-Transaction-Processing-assignment-task",
    tags: ["Django", "Celery", "Redis", "PostgreSQL", "Gemini", "Docker"],
  },
  {
    title: "Dynamic PDF Generator",
    description:
      "Flask app for creating and editing report templates, then filling them with JSON data and exporting PDFs with ReportLab.",
    repo: "https://github.com/pattanayakpratik/Dynamic-PDF-Template-Generation-Module",
    tags: ["Python", "Flask", "SQLite", "ReportLab"],
  },
  {
    title: "Vibe Matcher",
    description:
      "Prototype that recommends fashion items from a described 'vibe', using OpenAI text embeddings and cosine similarity.",
    repo: "https://github.com/pattanayakpratik/vibe_matcher",
    tags: ["AI", "OpenAI", "NLP", "Jupyter"],
  },
  {
    title: "Binance Futures Bot",
    description:
      "Command-line bot for the Binance Futures Testnet with market, limit, simulated OCO, TWAP, and grid orders.",
    repo: "https://github.com/pattanayakpratik/pratik_pattanayak_binance_bot",
    tags: ["Python", "REST API", "CLI"],
  },
  {
    title: "Expense Tracker",
    description:
      "Secure personal finance manager with a glassmorphism CustomTkinter UI, Matplotlib analytics and SQLite storage.",
    repo: "https://github.com/pattanayakpratik/Expense-Tracker-GUI",
    tags: ["Python", "SQLite", "GUI"],
  },
  {
    title: "CTS Digital Score Card",
    description:
      "Flutter app that digitises the Clean Train Station inspection form, with coach-wise cleanliness scores, remarks, and a summary screen.",
    repo: "https://github.com/pattanayakpratik/cts_digital_score_card",
    badge: "MOBILE APP",
    tags: ["Flutter", "Dart", "Mobile", "Provider"],
  },
  {
    title: "Flodo Task Manager",
    description:
      "Task manager with a Flutter app and a FastAPI + SQLite backend. Supports drag-and-drop priority, tasks blocked by other tasks, and draft recovery.",
    repo: "https://github.com/pattanayakpratik/task_manager_flodo",
    badge: "FLUTTER",
    tags: ["Flutter", "FastAPI", "SQLite", "Mobile"],
  },
  {
    title: "PrimeTrade Quant Analytics",
    description:
      "Data analysis of how Bitcoin market sentiment (the Fear & Greed Index) relates to trader profit, volume, and trade size, using Hyperliquid trading data.",
    repo: "https://github.com/pattanayakpratik/primetrade-data-science-task",
    badge: "DATA ANALYSIS",
    tags: ["Python", "Pandas", "Seaborn", "Data Science"],
  },
  {
    title: "Race AI Task Manager",
    description:
      "Multi-user task manager built with Django and MySQL: projects, task assignment, comments, and a personal dashboard with an overdue filter.",
    repo: "https://github.com/pattanayakpratik/Race_Ai_Assignment_TaskManager",
    tags: ["Python", "Django", "MySQL", "Docker"],
  },
];
