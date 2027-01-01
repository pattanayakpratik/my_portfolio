import { PYSHARE_VERSION } from "./profile";

export interface ComparisonMode {
  title: string;
  badge: string;
  badgeColor: string;
  icon: string;
  description: string;
  points: string[];
  actionText: string;
  actionUrl: string;
  isPrimary: boolean;
}

export interface QuickStep {
  step: string;
  title: string;
  desc: string;
}

export const pyshareComparisonModes = (liveUrl: string, downloadUrl: string): ComparisonMode[] => [
  {
    title: "Instant Web Mode (Zero Install)",
    badge: "ANY DEVICE · WORLDWIDE",
    badgeColor: "border-purple-500/40 text-purple-700 dark:text-purple-400 bg-purple-500/10",
    icon: "web",
    description:
      "Run PyShare directly inside your web browser. No software download or installation required on any device.",
    points: [
      "Works on iPhone, Android, iPad, Mac, Windows, Linux",
      "Peer-to-Peer WebRTC DataChannel transfer with direct-to-disk streaming",
      "Floating upload queue with real-time MB/s transfer speed meter",
      "Connect via instant Room PIN or Camera QR scan",
      "Integrated media lightbox & shared universal web clipboard",
    ],
    actionText: "Launch Web App",
    actionUrl: liveUrl,
    isPrimary: true,
  },
  {
    title: "Desktop App Mode (.exe / installer)",
    badge: `${PYSHARE_VERSION} WINDOWS · 100 MB/s`,
    badgeColor: "border-emerald-500/40 text-emerald-800 dark:text-emerald-400 bg-emerald-500/10",
    icon: "desktop",
    description:
      "Self-contained portable Windows application & setup installer engineered for ultra-fast local offline file transfers.",
    points: [
      "100% offline Wi-Fi LAN / Hotspot speed (50–100 MB/s)",
      "Right-click sharing, Quick Chat, Knock-to-Join, and a connected-device list",
      "HTTP 206 Partial Content byte-range streaming for seekable audio/video",
      "Thread-safe PIN rate-limiting, path canonicalization & CSRF defense",
      "Official Inno Setup installer & single-instance Named Mutex system tray",
    ],
    actionText: `Download PyShare ${PYSHARE_VERSION}`,
    actionUrl: downloadUrl,
    isPrimary: false,
  },
];

export const pyshareQuickSteps: QuickStep[] = [
  {
    step: "01",
    title: "Open or Launch",
    desc: "Open pyshare.vercel.app on any browser, or double-click PyShare.exe on your Windows PC.",
  },
  {
    step: "02",
    title: "Scan QR or Enter PIN",
    desc: "Point your phone camera at the QR code, or type the rotating 4-digit PIN into the keypad.",
  },
  {
    step: "03",
    title: "Instant Transfer & Clipboard",
    desc: "Drag and drop files, stream videos with byte-range seeking, and beam text snippets instantly.",
  },
];
