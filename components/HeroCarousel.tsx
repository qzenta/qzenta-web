"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import HeroScene, { type Scene } from "@/components/HeroScene";
import SpeedChart from "@/components/SpeedChart";
import { Globe, GitBranch, Bot, ShieldCheck } from "lucide-react";

const slides: {
  title: string;
  eyebrow: string;
  sub: string;
  cta: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  scene: Scene | "speed";
}[] = [
  {
    title: "Digital Infrastructure",
    eyebrow: "PILLAR 01 · DIGITAL INFRASTRUCTURE",
    sub: "We build websites with Next.js, host them on Vercel, and look after your domains, DNS and SSL certificates. You deal directly with the person responsible for your system.",
    cta: { label: "Explore Solutions", href: "/solutions" },
    ctaSecondary: { label: "View Portfolio", href: "/portfolio" },
    scene: "infrastructure",
  },
  {
    title: "Pages That Open Fast",
    eyebrow: "MEASURED ON THIS WEBSITE",
    sub: "Nobody likes to wait for a page. We test our own with Google's public speed test, and we build yours with the same tools.",
    cta: { label: "See Websites", href: "/solutions#web" },
    ctaSecondary: { label: "Build Your Price", href: "/pricing" },
    scene: "speed",
  },
  {
    title: "Intelligent Automation",
    eyebrow: "PILLAR 02 · INTELLIGENT AUTOMATION",
    sub: "We connect your tools with n8n workflows and AI agents, so that repetitive admin takes less of your time. A person stays responsible and reviews the results.",
    cta: { label: "Explore AI & Automation", href: "/ai-automation" },
    ctaSecondary: { label: "Free Assessment", href: "/#assessment" },
    scene: "automation",
  },
  {
    title: "Business Software",
    eyebrow: "PILLAR 03 · BUSINESS SOFTWARE [ IN DEVELOPMENT ]",
    sub: "We are developing accounting and payroll software for South African small businesses, built on open source including Frappe Framework, ERPNext and Frappe HR. It is in development and not available to buy.",
    cta: { label: "About the Software", href: "/business-software" },
    ctaSecondary: { label: "Register for Updates", href: "/contact" },
    scene: "software",
  },
];

const capabilities = [
  {
    Icon: Globe,
    title: "Websites and Hosting",
    detail: "Next.js on Vercel, DNS on Cloudflare",
  },
  {
    Icon: GitBranch,
    title: "Process Automation",
    detail: "n8n workflows between your tools",
  },
  {
    Icon: Bot,
    title: "AI Agents",
    detail: "Agents for enquiries and admin, with human review",
  },
  {
    Icon: ShieldCheck,
    title: "Maintenance",
    detail: "Updates, dependency checks and monthly reports",
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  // The first slide shows at once. Only a slide that replaces another one fades in,
  // because a fade on arrival holds back the largest text on the page.
  const [changed, setChanged] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // The slides differ in height on a phone. They stand still once they are scrolled away,
  // so that the text below does not move while someone reads it.
  useEffect(() => {
    if (!sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setChanged(true);
      setCurrent((c) => (c + 1) % slides.length);
    }, 7000);
  };

  useEffect(() => {
    if (reducedMotion || paused || !onScreen) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [reducedMotion, paused, onScreen]);

  const go = (i: number) => {
    setChanged(true);
    setCurrent(i);
    if (!reducedMotion) startTimer();
  };

  const slide = slides[current];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden flex flex-col hero-height bg-onyx-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        // Only unpause if focus leaves the carousel entirely
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setPaused(false);
        }
      }}
      tabIndex={0}
      aria-label="Qzenta Capability Carousel"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 60% 42%, rgba(2,245,161,0.16) 0%, transparent 70%), linear-gradient(135deg, #07191E 0%, #0C2228 55%, #122B32 100%)",
        }}
      />

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-onyx-950 to-transparent pointer-events-none" />

      <h1 className="sr-only">Qzenta: websites, automation and business software</h1>

      {/* Slide text, announced only while the slides stand still */}
      <div
        className="relative z-10 flex flex-col lg:flex-row items-center justify-between flex-1 px-4 sm:px-10 lg:px-20 pt-10 sm:pt-16 pb-6 max-w-7xl mx-auto w-full gap-8"
        aria-live={reducedMotion || paused ? "polite" : "off"}
        aria-atomic="true"
      >
        {/* Left column: text content */}
        <div className="max-w-2xl text-left">
          <p className="text-spring-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            {slide.eyebrow}
          </p>

          <h2
            key={`title-${current}`}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.1] tracking-tight"
            style={{ animation: reducedMotion || !changed ? "none" : "fadeInSlide 0.5s ease both" }}
          >
            {slide.title}
          </h2>

          <p
            key={`sub-${current}`}
            className="mt-4 text-sm sm:text-base text-onyx-100 leading-relaxed max-w-xl"
            style={{ animation: reducedMotion || !changed ? "none" : "fadeInSlide 0.6s ease both" }}
          >
            {slide.sub}
          </p>

          {/* CTAs */}
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <Link
              href={slide.cta.href}
              className="px-6 py-3 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors shadow-lg shadow-onyx-950/30 inline-block focus:outline-none focus:ring-2 focus:ring-spring-400"
            >
              {slide.cta.label} &rarr;
            </Link>
            <Link
              href={slide.ctaSecondary.href}
              className="px-6 py-3 rounded-lg border border-white/20 hover:border-spring-400/50 text-white hover:text-spring-300 font-semibold text-sm transition-colors inline-block backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-spring-400"
            >
              {slide.ctaSecondary.label}
            </Link>
          </div>

          {/* Controls: Prev, Dots, Next */}
          <div className="mt-8 flex items-center gap-3">
            <button
              onClick={() => go((current - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="w-8 h-8 rounded-full border border-white/20 hover:border-spring-400 flex items-center justify-center text-onyx-100 hover:text-spring-400 transition-colors focus:outline-none focus:ring-2 focus:ring-spring-400"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Go to slide ${i + 1}: ${slides[i].title}`}
                  aria-current={i === current}
                  className="group flex min-w-6 h-6 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-spring-400"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === current ? "w-8 bg-spring-400" : "w-2.5 bg-white/50 group-hover:bg-spring-400/60"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => go((current + 1) % slides.length)}
              aria-label="Next slide"
              className="w-8 h-8 rounded-full border border-white/20 hover:border-spring-400 flex items-center justify-center text-onyx-100 hover:text-spring-400 transition-colors focus:outline-none focus:ring-2 focus:ring-spring-400"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <span className="text-xs text-onyx-300 ml-2 font-mono">
              {current + 1} / {slides.length}
            </span>
          </div>
        </div>

        {/* Right column: line drawing of the slide's subject */}
        <div
          key={`svg-${current}`}
          className="w-full max-w-sm lg:max-w-md flex items-center justify-center"
        >
          {slide.scene === "speed" ? <SpeedChart /> : <HeroScene scene={slide.scene} />}
        </div>
      </div>

      {/* Qualitative Capability Strip at bottom */}
      <div className="relative z-10 border-t border-white/10 bg-onyx-900/90 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-7xl mx-auto">
          {capabilities.map((c) => (
            <div key={c.title} className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-left">
              <div className="flex items-start gap-2 mb-1">
                <c.Icon className="w-4 h-4 text-spring-400 shrink-0" />
                <p className="text-xs font-bold text-white leading-tight">{c.title}</p>
              </div>
              <p className="text-xs text-onyx-100 leading-snug">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-height {
          min-height: 546px;
        }
        @keyframes fadeInSlide {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
