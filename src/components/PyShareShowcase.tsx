"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { featuredProjects, pyshareLinks, PYSHARE_VERSION } from "@/data/profile";
import { pyshareComparisonModes, pyshareQuickSteps } from "@/data/pyshareData";
import PyShareGallery from "./pyshare/PyShareGallery";
import PyShareModes from "./pyshare/PyShareModes";
import PyShareArchitecture from "./pyshare/PyShareArchitecture";
import PyShareQuickStart from "./pyshare/PyShareQuickStart";

import { Globe, Download, HardDrive, ExternalLink } from "lucide-react";

export default function PyShareShowcase() {
  const pyshare = featuredProjects.find((p) => p.title === "PyShare");
  const screenshots = pyshare?.screenshots || [];

  const liveUrl = pyshare?.liveUrl || "https://pyshare.vercel.app";
  const version = PYSHARE_VERSION;
  const downloadUrl = pyshareLinks.portable;
  const setupUrl = pyshareLinks.setup;
  const universalZipUrl = pyshareLinks.universalZip;
  const releaseUrl = pyshareLinks.release;
  const repoUrl = pyshare?.repo || "https://github.com/pattanayakpratik/PyShare";

  const comparisonModes = pyshareComparisonModes(liveUrl, downloadUrl);

  return (
    <div className="min-h-screen py-10 max-w-6xl mx-auto text-[var(--white)] animate-terminal-fade">
      {/* Top Nav Back Bar */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[var(--white-icon-tr)]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--white-icon)] hover:text-[var(--sec)] transition-colors group cursor-pointer"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--component-bg)] border border-[var(--white-icon-tr)] text-xs font-mono">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[var(--white-icon)]">P2P NETWORK READY</span>
          </div>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--white-icon-tr)] bg-[var(--component-bg)] hover:bg-[var(--white-icon-tr)] text-xs font-medium text-[var(--white-icon)] hover:text-[var(--sec)] transition-colors"
          >
            <span>GitHub</span>
            <span className="text-xs">↗</span>
          </a>

          <ThemeToggle />
        </div>
      </div>

      {/* Hero Header */}
      <header className="mb-12">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-sec/15 text-[var(--sec)] border border-sec/30">
            HYBRID P2P ECOSYSTEM
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 border border-cyan-500/20">
            {version} RELEASE
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 border border-emerald-500/20">
            WebRTC + Python Socket LAN
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
          PyShare <span className="text-[var(--sec)] font-light">Cross-Platform P2P</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--white-icon)] max-w-3xl leading-relaxed">
          High-performance peer-to-peer file transfer, LAN quick chat, and universal clipboard beam system. Share
          unlimited files, photos, 4K videos, and text across Windows, macOS, Linux, iOS, and
          Android with zero cloud intermediates, zero logins, and zero file size limits.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--sec)] text-white dark:text-[#101010] font-semibold text-sm shadow-md hover:scale-105 transition-transform"
          >
            <span>Launch Web App (Zero Install)</span>
            <span className="text-xs">↗</span>
          </a>

          <a
            href={setupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-sm font-medium text-emerald-800 dark:text-emerald-400 transition-colors"
          >
            <span>Windows Setup (.exe)</span>
            <span className="text-xs font-normal">Installer</span>
          </a>

          <a
            href={downloadUrl}
            download="PyShare.exe"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--white-icon-tr)] bg-[var(--component-bg)] hover:bg-[var(--white-icon-tr)] text-sm font-medium text-[var(--white)] transition-colors"
          >
            <span>Standalone EXE ({version})</span>
            <span className="text-xs font-normal">Portable</span>
          </a>

          <a
            href={universalZipUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--white-icon-tr)] bg-[var(--component-bg)] hover:bg-[var(--white-icon-tr)] text-sm font-medium text-[var(--white-icon)] hover:text-[var(--sec)] transition-colors"
          >
            <span>Universal ZIP</span>
            <span className="text-xs font-normal">Mac/Linux</span>
          </a>

          <a
            href={releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--white-icon-tr)] bg-[var(--component-bg)] hover:bg-[var(--white-icon-tr)] text-sm font-medium text-[var(--white-icon)] hover:text-[var(--sec)] transition-colors"
          >
            <span>Release Notes</span>
            <span className="text-xs">↗</span>
          </a>
        </div>
      </header>

      {/* Screenshot Showcase / Gallery Carousel */}
      <PyShareGallery screenshots={screenshots} />

      {/* Two Ways to Use PyShare (Comparison Matrix) */}
      <PyShareModes modes={comparisonModes} />

      {/* System Architecture Section */}
      <PyShareArchitecture />

      {/* Step-by-Step Quick Start Guide */}
      <PyShareQuickStart steps={pyshareQuickSteps} />

      {/* Bottom Call to Action */}
      <section className="p-8 sm:p-12 rounded-3xl border border-[var(--white-icon-tr)] bg-[var(--component-bg)] text-center max-w-3xl mx-auto">
        <h3 className="text-2xl sm:text-3xl font-bold mb-3">Ready to Transfer at Wire Speeds?</h3>
        <p className="text-sm text-[var(--white-icon)] mb-8 max-w-xl mx-auto leading-relaxed">
          Try the instant Web P2P mode in your browser with zero installs, or download the portable
          standalone Windows executable.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--sec)] text-white dark:text-[#101010] font-bold text-sm shadow-md hover:scale-105 transition-transform"
          >
            <Globe className="size-4" />
            <span>Open Web App (pyshare.vercel.app)</span>
            <ExternalLink className="size-3.5" />
          </a>

          <a
            href={setupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-400 transition-colors"
          >
            <Download className="size-4" />
            <span>Windows Setup Installer</span>
          </a>

          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--white-icon-tr)] bg-[var(--card-bg)] hover:bg-[var(--white-icon-tr)] text-xs sm:text-sm font-semibold text-[var(--white)] transition-colors"
          >
            <HardDrive className="size-4" />
            <span>Standalone EXE ({version})</span>
          </a>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[var(--white-icon-tr)] bg-[var(--card-bg)] hover:bg-[var(--white-icon-tr)] text-xs sm:text-sm font-medium text-[var(--white-icon)] hover:text-[var(--sec)] transition-colors"
          >
            <span>GitHub Repo</span>
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
