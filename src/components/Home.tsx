"use client";

import LogoWall from "@/components/LogoWall";
import SkillsList from "@/components/SkillsList";
import Image from "next/image";
import Link from "next/link";
import cypherImg from "@/assets/projects/cypher.png";
import pyshareImg from "@/assets/projects/pyshare.png";
import { useState, useEffect, useRef } from "react";
import { profile, stats } from "@/data/profile";
import { showToast } from "./Toast";

const socials = [
  {
    href: profile.socials.github,
    label: "GitHub",
    path: "M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z",
  },
  {
    href: profile.socials.linkedin,
    label: "LinkedIn",
    path: "M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z",
  },
  {
    href: profile.socials.leetcode,
    label: "LeetCode",
    path: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
  },
  {
    href: `mailto:${profile.email}`,
    label: "Email",
    path: "m18.73 5.41l-1.28 1L12 10.46L6.55 6.37l-1.28-1A2 2 0 0 0 2 7.05v11.59A1.36 1.36 0 0 0 3.36 20h3.19v-7.72L12 16.37l5.45-4.09V20h3.19A1.36 1.36 0 0 0 22 18.64V7.05a2 2 0 0 0-3.27-1.64",
  },
];

const heroProjects = [
  {
    name: "PyShare",
    detail: "P2P file transfer",
    href: "/projects/pyshare",
    image: pyshareImg,
  },
  {
    name: "Cypher",
    detail: "AI desktop assistant",
    href: "/projects/cypher",
    image: cypherImg,
  },
];

function useLiveLocalTime() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr("");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeStr;
}

function LiveTimeBadge({ location }: { location: string }) {
  const timeStr = useLiveLocalTime();
  return (
    <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--white-icon)] border border-[var(--card-border)] bg-[var(--component-bg)] backdrop-blur-xl rounded-full px-3.5 py-1.5 shadow-xs">
      <span>{location}</span>
      {timeStr && (
        <>
          <span className="opacity-40">•</span>
          <span className="text-[var(--sec)] font-semibold">{timeStr} IST</span>
        </>
      )}
    </span>
  );
}

function StatCounter({ targetValue, label }: { targetValue: string; label: string }) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const floatMatch = targetValue.match(/^(\d+\.\d+)$/);
    const intMatch = targetValue.match(/^(\d+)(.*)$/);

    if (!floatMatch && !intMatch) {
      setDisplayValue(targetValue);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1200;
          const startTime = performance.now();

          if (floatMatch) {
            const targetNum = parseFloat(floatMatch[1]);
            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easedProgress = 1 - Math.pow(1 - progress, 3);
              const current = easedProgress * targetNum;
              setDisplayValue(current.toFixed(2));

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(targetValue);
              }
            };
            requestAnimationFrame(animate);
          } else if (intMatch) {
            const targetNum = parseInt(intMatch[1], 10);
            const suffix = intMatch[2] || "";
            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easedProgress = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(easedProgress * targetNum);
              setDisplayValue(`${current}${suffix}`);

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setDisplayValue(targetValue);
              }
            };
            requestAnimationFrame(animate);
          }
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetValue, hasAnimated]);

  return (
    <div ref={ref} className="space-y-1">
      <dt className="sr-only">{label}</dt>
      <dd className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-slate-900 dark:text-white">
        {displayValue}
      </dd>
      <dd className="text-xs sm:text-sm text-[var(--white-icon)] font-mono tracking-wide">
        {label}
      </dd>
    </div>
  );
}

export default function Home() {
  return (
    <section className="text-[var(--white)] pt-14 sm:pt-24 md:pt-36 pb-16" id="home">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Open Breathing Hero Stage */}
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-12 xl:items-center">
          <div className="relative text-left space-y-8">
            {/* Top Status & Location Badges */}
            <div
              className="flex flex-wrap items-center gap-3 hero-in"
              style={{ ["--d" as string]: "0ms" }}
            >
              <span className="inline-flex items-center gap-2.5 text-xs font-medium text-[var(--white)] border border-[var(--card-border)] bg-[var(--component-bg)] backdrop-blur-xl rounded-full px-4 py-1.5 shadow-xs">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span>Available for Backend &amp; AI Engineering</span>
              </span>

              <LiveTimeBadge location={profile.location} />
            </div>

            {/* Headline & Narrative Lead */}
            <div className="space-y-5 max-w-4xl">
              <p
                className="text-xl sm:text-2xl font-semibold text-[var(--white)] hero-in"
                style={{ ["--d" as string]: "40ms" }}
              >
                Hi, I&apos;m {profile.name}
              </p>
              <h1
                className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[1.05] hero-in text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-b dark:from-white dark:via-white/95 dark:to-slate-400"
                style={{ ["--d" as string]: "80ms" }}
              >
                Backend &amp; AI <br className="hidden sm:inline" />
                Engineer
              </h1>
              <p
                className="text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl hero-in"
                style={{ ["--d" as string]: "160ms" }}
              >
                Architecting high-throughput distributed systems, analytical APIs, and
                production-grade{" "}
                <span className="text-cyan-700 dark:text-cyan-400 font-medium">Generative AI</span>{" "}
                workflows with Python.
              </p>
            </div>

            {/* Socials & Resume CTA */}
            <div
              className="flex flex-wrap items-center gap-3 pt-2 hero-in"
              style={{ ["--d" as string]: "240ms" }}
            >
              {/* Resume Button */}
              <a
                id="download-resume"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => showToast("Opening Resume PDF...", "file")}
                aria-label="View and download resume (PDF)"
                className="resume-btn group relative inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full font-medium text-sm sm:text-base text-white bg-gradient-to-r from-cyan-700 to-blue-600 hover:from-cyan-600 hover:to-blue-500 shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:shadow-[0_0_35px_rgba(6,182,212,0.45)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4.5 transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <path d="M13 10H18L12 16L6 10H11V3H13V10ZM4 19H20V12H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V12H4V19Z" />
                </svg>
                <span>Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center h-12 px-6 rounded-full font-medium text-sm sm:text-base text-[var(--white)] border border-[var(--card-border)] hover:border-sec/50 bg-[var(--component-bg)] hover:bg-[var(--card-hover-bg)] hover:text-[var(--sec)] transition duration-200 shadow-xs backdrop-blur-xl"
              >
                View projects
              </a>

              {/* Social Links */}
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    className="size-12 flex items-center justify-center text-[var(--white-icon)] hover:text-[var(--sec)] transition duration-200 border border-[var(--card-border)] hover:border-sec/40 rounded-full bg-[var(--component-bg)] hover:bg-[var(--card-hover-bg)] hover:-translate-y-0.5 shadow-xs cursor-pointer backdrop-blur-xl"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Key Metric Counters */}
            <dl
              className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-slate-200/80 dark:border-white/[0.08] max-w-2xl hero-in"
              style={{ ["--d" as string]: "320ms" }}
            >
              {stats.map((s) => (
                <StatCounter key={s.label} targetValue={s.value} label={s.label} />
              ))}
            </dl>
          </div>

          {/* Flagship work, visible without scrolling on wide screens */}
          <div
            className="hidden xl:flex flex-col gap-5 hero-in"
            style={{ ["--d" as string]: "240ms" }}
          >
            {heroProjects.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group block rounded-3xl overflow-hidden border border-[var(--card-border)] hover:border-sec/50 bg-[var(--card-bg)] shadow-[var(--card-shadow)] hover:-translate-y-1 transition duration-300"
              >
                <Image
                  src={p.image}
                  alt=""
                  sizes="360px"
                  className="w-full aspect-[16/9] object-cover"
                />
                <span className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                  <span>
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-[var(--white-icon)]"> · {p.detail}</span>
                  </span>
                  <span
                    className="text-[var(--sec)] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <LogoWall />

        <div data-reveal="">
          <SkillsList />
        </div>
      </div>
    </section>
  );
}
