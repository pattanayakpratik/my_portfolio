import { PYSHARE_VERSION } from "./profile";

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  highlights: string[];
  architecturePoints: {
    title: string;
    description: string;
    codeSnippet?: string;
  }[];
  benchmarks: {
    metric: string;
    value: string;
    detail: string;
  }[];
  githubUrl: string;
  showcaseUrl: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "pyshare",
    slug: "pyshare-architecture",
    title: "Designing a Zero-Config P2P LAN File Transfer Engine",
    subtitle: "HTTP file streaming, UDP room discovery, WebRTC web mode, and PIN protection",
    category: "Distributed Systems & Networking",
    readTime: "7 min read",
    date: "December 2026",
    summary:
      "PyShare moves large files, media, and clipboard text between devices without a cloud drive. A Windows app runs a local web server that phones and laptops open in the browser, and a separate web version connects two browsers directly over WebRTC.",
    highlights: [
      "Automatic room discovery with UDP broadcast beacons on port 53535",
      "Files are streamed over HTTP in 1 MB reads with 4 MB socket buffers",
      "HTTP 206 range requests make shared video and audio seekable",
      `${PYSHARE_VERSION}: right-click sharing on Windows, and files are sent from where they are without a copy`,
      "Knock-to-Join approval, Quick Chat, and a connected-device list with masked IPs",
      "Web version sends files browser to browser over WebRTC data channels",
    ],
    architecturePoints: [
      {
        title: "1. Room Discovery with UDP Broadcast",
        description:
          "Nobody has to look up an IP address. Every 3 seconds each host broadcasts a small JSON beacon on UDP port 53535, and a background thread listens for other hosts. Beacons are not authenticated, so every field is validated and the room link is rebuilt from the IP and port. A fake beacon cannot plant a harmful link.",
        codeSnippet: `def parse_discovery_beacon(info, src_ip, now):\n    if not isinstance(info, dict) or info.get("app") != "PyShare":\n        return None\n    try:\n        peer_ip = str(ipaddress.IPv4Address(str(info.get("ip") or src_ip)))\n        peer_port = int(info.get("port"))\n    except (ValueError, TypeError):\n        return None\n    if not 0 < peer_port < 65536:\n        return None`,
      },
      {
        title: "2. Streaming Large Files over HTTP",
        description:
          "Files are read and sent in 1 MB pieces, so a multi-gigabyte video never has to fit in memory. The server supports HTTP range requests (206 Partial Content), which lets a phone jump to any point in a video while it is still being served from the PC.",
      },
      {
        title: "3. Works on Phones Without an App",
        description:
          "Phones scan a QR code and use PyShare in the browser. On the same Wi-Fi they talk to the desktop app's local server. In the web version, two browsers connect directly over WebRTC and send 60 KB chunks, pausing when the channel's buffer fills up.",
      },
      {
        title: "4. PIN Lockout and Request Checks",
        description:
          "The 4-digit PIN rotates every 30 seconds, and 5 wrong attempts lock that device out for 30 seconds. Host actions also check the request's origin, so another website open in the same browser cannot control PyShare.",
      },
    ],
    benchmarks: [
      { metric: "Local Transfer Speed", value: "50–100 MB/s", detail: "Range listed in the PyShare README for local Wi-Fi and LAN" },
      { metric: "Discovery Beacon", value: "Every 3 s", detail: "UDP broadcast, so rooms appear without typing an IP" },
      { metric: "PIN Lockout", value: "5 tries", detail: "Then a 30-second lockout for that device" },
    ],
    githubUrl: "https://github.com/pattanayakpratik/PyShare",
    showcaseUrl: "/projects/pyshare",
  },
  {
    id: "cypher",
    slug: "cypher-architecture",
    title: "Building a Desktop Voice Assistant That Stays Responsive",
    subtitle: "Background voice loop, thread-safe Qt signals, and a two-model AI fallback",
    category: "AI & Desktop Systems",
    readTime: "4 min read",
    date: "November 2026",
    summary:
      "Cypher is a Windows voice assistant with a PyQt5 interface. The voice loop runs on a background thread so the window keeps animating, common commands run directly on the PC, and everything else goes to Gemini with Groq as a backup.",
    highlights: [
      "Voice loop runs on a background thread, separate from the interface",
      "Qt signals carry state changes safely from the voice thread to the window",
      "Known commands are handled locally before any AI model is called",
      "Gemini 2.5 Flash with automatic fallback to LLaMA 3.3 70B on Groq",
    ],
    architecturePoints: [
      {
        title: "1. Keeping the Window Responsive",
        description:
          "Listening to the microphone and waiting for an API both block. Cypher runs the whole voice loop on a Python background thread, and it never touches the interface directly. It emits Qt signals, and the window updates itself on the main thread.",
        codeSnippet: `class MainWindow(QtWidgets.QMainWindow):\n    sig_log = pyqtSignal(str)\n    sig_state = pyqtSignal(str)\n\n    def update_state_threadsafe(self, state):\n        if self.core.is_active:\n            self.sig_state.emit(state)\n\n# started when the user activates Cypher\nself.ai_thread = threading.Thread(target=self.run_ai)\nself.ai_thread.daemon = True\nself.ai_thread.start()`,
      },
      {
        title: "2. Local Commands First, AI Second",
        description:
          "Requests such as opening an app, checking the weather, or shutting down are matched by keyword and handled directly. Shutdown and restart ask for a spoken yes first. Anything that is not a known command goes to Gemini, and if Gemini fails the same conversation is sent to LLaMA 3.3 70B on Groq.",
      },
      {
        title: "3. Four Visual States",
        description:
          "The interface shows whether Cypher is idle, listening, processing, or speaking. Speech plays on its own thread, and the interface returns to idle when playback ends or is interrupted.",
      },
    ],
    benchmarks: [
      { metric: "AI Models", value: "2", detail: "Gemini 2.5 Flash, with LLaMA 3.3 70B on Groq as backup" },
      { metric: "Visual States", value: "4", detail: "Idle, listening, processing, and speaking" },
      { metric: "Noise Calibration", value: "1 s", detail: "Microphone adjusts to background noise at startup" },
    ],
    githubUrl: "https://github.com/pattanayakpratik/Cypher-AI",
    showcaseUrl: "/projects/cypher",
  },
  {
    id: "pulseengine",
    slug: "pulseengine-architecture",
    title: "Designing a Fault-Tolerant Distributed Notification & Dynamic Segmentation Engine",
    subtitle: "ACID Transactional Outbox, two-lane priority worker queues, Redis Lua rate limiting, and AST-based SQL resolvers",
    category: "Distributed Systems & Cloud Infrastructure",
    readTime: "8 min read",
    date: "November 2026",
    summary:
      "Modern applications struggle with notification infrastructure: marketing broadcasts cause head-of-line blocking delaying critical OTPs, dual-write operations cause data loss during broker hiccups, and manual segmentation queries burden engineering. PulseEngine eliminates these bottlenecks by coupling an ACID Transactional Outbox pattern with two-lane priority Redis workers, a 24-hour atomic idempotency guard, and an AST-based dynamic JSON-to-SQL segment compiler.",
    highlights: [
      "ACID Transactional Outbox eliminating dual-write broker data loss in PostgreSQL 16",
      "Two-lane priority worker isolation preventing marketing broadcasts from delaying OTPs/alerts",
      "Redis Lua token-bucket rate limiter with atomic 24-hour idempotency locking",
      "Dynamic AST parser compiling arbitrary nested JSON logic directly to parameterized SQL",
      "Next.js dashboard on Vercel with live metrics over SSE and a provider outage simulator",
    ],
    architecturePoints: [
      {
        title: "1. ACID Transactional Outbox Pattern",
        description:
          "Rather than publishing notifications directly to message queues inside HTTP route handlers (which risks broker disconnection data loss), PulseEngine commits notifications and outbox_events within a single atomic PostgreSQL transaction. Dedicated relay workers poll outbox events using 'SELECT ... FOR UPDATE SKIP LOCKED' before streaming to Redis broker lanes.",
        codeSnippet: `query = (\n    select(OutboxEvent)\n    .where(OutboxEvent.status == "PENDING")\n    .order_by(OutboxEvent.created_at.asc())\n    .limit(settings.OUTBOX_BATCH_SIZE)\n    .with_for_update(skip_locked=True)\n)\nevents = (await session.execute(query)).scalars().all()\n\nfor event in events:\n    lane = "queue:critical" if event.priority_lane == "CRITICAL" else "queue:bulk"\n    pipe.rpush(lane, json.dumps(event.payload))`,
      },
      {
        title: "2. Two-Lane Priority Worker Queue Isolation",
        description:
          "To completely eliminate Head-of-Line blocking, PulseEngine routes tasks into isolated lanes: Lane 1 (Critical: OTPs, security alerts) with a p99 target under 500 ms, and Lane 2 (Bulk: marketing broadcasts, batch engagement) with asynchronous background throttling. Critical workers never poll the bulk queue, guaranteeing urgent communications arrive without queue lag.",
      },
      {
        title: "3. AST-Based Dynamic JSON-to-SQL Segment Resolver",
        description:
          "Instead of running slow in-memory filtering or hardcoding cohort queries, PulseEngine parses abstract syntax tree (AST) JSON rules into secure, parameterized PostgreSQL SQL with GIN/B-tree index optimization.",
      },
      {
        title: "4. Chaos Simulation & Real-Time SSE Dashboard",
        description:
          "A built-in simulator adds delay, errors, and provider outages to show the circuit breaker opening and failed messages moving to a dead-letter queue. A Next.js 16 dashboard uses Server-Sent Events (SSE) to show latency, queue depth, and recovery live.",
      },
    ],
    benchmarks: [
      { metric: "Critical Lane Target", value: "p99 < 500 ms", detail: "Design target for OTPs and alerts, kept apart from bulk sends" },
      { metric: "Idempotency TTL Window", value: "24 Hours", detail: "Repeated requests with the same key are not sent twice" },
      { metric: "Bulk Lane", value: "Separate", detail: "Marketing sends have their own queue and worker" },
    ],
    githubUrl: "https://github.com/pattanayakpratik/PulseEngine",
    showcaseUrl: "https://pulse-engine-dashboard-ten.vercel.app",
  },
];
