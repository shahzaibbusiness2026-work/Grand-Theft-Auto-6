"use client";

import Link from "next/link";
import { ArrowRight, Car, Gauge, Newspaper } from "lucide-react";
import { HeroBackground } from "./HeroBackground";
import { HeroSignup } from "./HeroSignup";
import type { ComprehensiveSiteSettings } from "@/lib/services/settings";

interface HeroSectionProps {
  settings?: ComprehensiveSiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section
      className="relative w-full overflow-hidden bg-background pt-12 pb-6 sm:pt-16 sm:pb-7 lg:pt-16 lg:pb-6 px-4 sm:px-8 lg:px-14 min-h-0 sm:min-h-[520px] flex flex-col justify-between transition-colors duration-300"
    >
      {/* 1. CINEMATIC BACKGROUND CANVAS */}
      <HeroBackground />

      {/* 2. MAIN HERO CONTENT (Centered Post-Launch Hero) */}
      <div className="relative z-10 mx-auto w-full max-w-5xl 3xl:max-w-6xl 4xl:max-w-7xl flex flex-col items-center justify-center flex-1 pb-3 sm:pb-8 text-center">
        {/* Page H1 kept for SEO / screen readers only — no visible
            headline in the hero (per the 2026-11-07 request). */}
        <h1 className="sr-only">
          {settings?.heroHeading?.trim() || "GTA 6 Map, Vehicles, Weapons and Guides"}
        </h1>
        {/* Post-launch hero — GTA 6 released 19 Nov 2026 */}
        <div className="hero-enter w-full" style={{ animationDelay: "0.05s" }}>
          <p className="font-display text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            GTA 6 is <span className="text-primary">OUT NOW</span>
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
            Start GTA 6 with a spoiler-light checklist, find your controller
            buttons, and explore Leonida.
          </p>
        </div>

        {/* Action Buttons Centered Below Headline */}
        <div
          className="hero-enter flex w-full flex-wrap items-center justify-center gap-3 pt-3 sm:gap-4 sm:pt-6"
          style={{ animationDelay: "0.45s" }}
        >
          <Link
            href="/guides/gta-6-beginners-guide"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 dark:from-[#00D2FF] dark:via-[#00A3FF] dark:to-[#0066FF] hover:from-sky-400 hover:to-indigo-500 dark:hover:from-[#38BDF8] dark:hover:to-[#0055EE] px-8 py-3.5 text-sm sm:text-base font-bold text-white transition-all shadow-[0_4px_20px_rgba(14,165,233,0.35)] dark:shadow-[0_0_30px_rgba(0,210,255,0.45)] hover:shadow-[0_6px_25px_rgba(14,165,233,0.5)] dark:hover:shadow-[0_0_40px_rgba(0,210,255,0.7)] active:scale-95"
          >
            <span>Read the First-Session Guide</span>
            <ArrowRight className="h-4 w-4 text-white" />
          </Link>

          <Link
            href="/controls"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-black/60 hover:bg-black/80 px-8 py-3.5 text-sm sm:text-base font-bold text-white transition-all backdrop-blur-xl hover:border-[#00F0FF]/60 active:scale-95 shadow-lg"
          >
            <span>PS5 &amp; Xbox Controls</span>
          </Link>

          <Link
            href="/map"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-black/60 hover:bg-black/80 px-8 py-3.5 text-sm sm:text-base font-bold text-white transition-all backdrop-blur-xl hover:border-[#00F0FF]/60 active:scale-95 shadow-lg"
          >
            <span>Explore the Map</span>
          </Link>
        </div>
        {/* Rockstar release information */}
        <div
          className="hero-enter mt-4 flex w-full flex-wrap items-center justify-center gap-5 text-sm"
          style={{ animationDelay: "0.55s" }}
        >
          <a
            className="inline-flex min-h-11 items-center underline text-white/85 hover:text-white"
            href="https://www.rockstargames.com/VI"
            target="_blank"
            rel="noreferrer"
          >
            Rockstar release information
          </a>
        </div>
        {/* Optional updates after the main product links */}
        <div
          className="hero-enter hidden w-full justify-center sm:flex"
          style={{ animationDelay: "0.3s" }}
        >
          <HeroSignup />
        </div>
      </div>

      {/* 3. BOTTOM QUICK-ACCESS FEATURE BAR */}
      <div
        className="hero-enter relative z-10 hidden sm:block w-full border-t border-white/10 pt-5 mt-6 max-w-7xl mx-auto"
        style={{ animationDelay: "0.65s" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Feature 1: Latest stories */}
          <Link
            href="/news"
            className="group flex items-center gap-4 transition-colors"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 group-hover:border-purple-400 group-hover:bg-purple-500/20 transition-all">
              <Newspaper className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                <span>Latest stories</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="text-xs text-white/70">GTA 6 updates and reporting</p>
            </div>
          </Link>

          {/* Feature 2: Vehicle database */}
          <Link
            href="/vehicles"
            className="group flex items-center gap-4 md:border-l md:border-white/10 md:pl-6 lg:pl-8 transition-colors"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 group-hover:border-purple-400 group-hover:bg-purple-500/20 transition-all">
              <Car className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                <span>Vehicle database</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="text-xs text-white/70">
                Cars, bikes, boats and more
              </p>
            </div>
          </Link>

          {/* Feature 3: Console performance */}
          <Link
            href="/news/gta-6-fps-performance"
            className="group flex items-center gap-4 md:border-l md:border-white/10 md:pl-6 lg:pl-8 transition-colors"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 group-hover:border-purple-400 group-hover:bg-purple-500/20 transition-all">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                <span>FPS &amp; Performance</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="text-xs text-white/70">See how GTA 6 runs on console</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
