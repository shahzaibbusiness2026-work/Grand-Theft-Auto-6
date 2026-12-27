import Link from "next/link";
import { ArrowRight, BookOpen, Car, Coins, Crosshair, Gamepad2, Map, Newspaper, Star } from "lucide-react";
import { HeroBackground } from "./HeroBackground";
import { HeroSearch } from "./HeroSearch";
import type { ComprehensiveSiteSettings } from "@/lib/services/settings";

export interface HeroLatest {
  label: string;
  title: string;
  href: string;
  meta?: string;
}

interface HeroSectionProps {
  settings?: ComprehensiveSiteSettings;
  /** Newest items for the "This week" strip, newest first. */
  latest?: HeroLatest[];
  counts?: { vehicles?: number; weapons?: number };
}

// The most common reasons people land on the homepage.
const TASKS = [
  { href: "/vehicles", label: "Find a car", hint: "Locations & stats", icon: Car },
  { href: "/weapons", label: "Weapons & prices", hint: "Prices & stats", icon: Crosshair },
  { href: "/map", label: "GTA 6 map", hint: "Interactive, all of Leonida", icon: Map },
  { href: "/guides/make-money-fast", label: "Make money", hint: "Best ways to earn", icon: Coins },
  { href: "/guides/100-percent-completion-guide", label: "100% checklist", hint: "Completion guide", icon: Star },
  { href: "/controls", label: "Controls", hint: "PS5 & Xbox", icon: Gamepad2 },
] as const;

export function HeroSection({ settings, latest = [], counts }: HeroSectionProps) {
  const trust = [
    counts?.vehicles ? `${counts.vehicles} vehicles` : null,
    counts?.weapons ? `${counts.weapons} weapons` : null,
    "every stat sourced",
    "updated daily",
  ].filter(Boolean);

  return (
    <section className="relative w-full overflow-hidden bg-background px-4 pb-6 pt-12 sm:px-8 sm:pb-8 sm:pt-16 lg:px-14">
      <HeroBackground />

      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Page H1 kept for SEO / screen readers only — no visible
            headline in the hero (per the 2026-11-07 request). */}
        <h1 className="sr-only">
          {settings?.heroHeading?.trim() || "GTA 6 Map, Vehicles, Weapons and Guides"}
        </h1>

        <div className="hero-enter w-full" style={{ animationDelay: "0.05s" }}>
          <p className="font-display text-5xl font-extrabold leading-none text-white sm:text-6xl lg:text-7xl">
            GTA 6 is <span className="text-[#FF2E9A]">OUT NOW</span>
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
            Prices, locations and stats for every car and weapon, each with its source.
          </p>
        </div>

        <div className="hero-enter relative z-30 mt-7 w-full" style={{ animationDelay: "0.2s" }}>
          <HeroSearch />
        </div>

        <nav
          aria-label="Popular sections"
          className="hero-enter mt-6 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
          style={{ animationDelay: "0.35s" }}
        >
          {TASKS.map(({ href, label, hint, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-black/45 px-3.5 py-3 text-left backdrop-blur-xl transition-colors hover:border-[#FF2E9A]/70 hover:bg-black/65 lg:flex-col lg:items-start lg:gap-2"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF2E9A]/35 bg-[#FF2E9A]/10 text-[#FF5CAD]">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-bold leading-tight text-white">{label}</span>
                <span className="hidden truncate text-xs text-white/65 sm:block">{hint}</span>
              </span>
            </Link>
          ))}
        </nav>

        <p
          className="hero-enter mt-5 text-xs font-medium uppercase tracking-[0.12em] text-white/65 sm:text-[13px]"
          style={{ animationDelay: "0.45s" }}
        >
          {trust.join(" · ")}
        </p>
      </div>

      {latest.length > 0 && (
        <div
          className="hero-enter relative z-0 mx-auto mt-7 w-full max-w-5xl border-t pt-5"
          style={{ animationDelay: "0.55s", borderColor: "rgba(255,255,255,0.12)" }}
        >
          <p className="mb-3 text-left font-display text-sm font-bold uppercase tracking-[0.14em] text-[#FF5CAD]">
            This week
          </p>
          <ul className="grid gap-3 md:grid-cols-3">
            {latest.slice(0, 3).map((item) => {
              const Icon = item.label === "Guide" ? BookOpen : Newspaper;
              return (
                <li key={item.href}>
                  <Link href={item.href} className="group flex items-start gap-3 text-left">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/55">
                        {item.label}
                        {item.meta ? ` · ${item.meta}` : ""}
                      </span>
                      <span className="line-clamp-2 text-sm font-semibold text-white group-hover:text-[#FF8CC6]">
                        {item.title}
                        <ArrowRight className="ml-1 inline h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
