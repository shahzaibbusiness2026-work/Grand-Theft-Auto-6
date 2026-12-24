import Link from "next/link";
import { ChevronRight, Map as MapIcon } from "lucide-react";
import { SiteShell } from "@/components/shells";
import { ALL_TOOLS } from "@/lib/tools-data";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";

export const metadata: Metadata = {
  openGraph: pageOpenGraph("/site-map"),
  title: "Sitemap — Every Page on Taish Gaming",
  description:
    "Complete sitemap of Taish Gaming: interactive tools, vehicle and weapon databases, character guides, the Leonida map, news, and guides.",
  alternates: { canonical: "/site-map" },
  robots: { index: false, follow: true },
};

interface SitemapSection {
  title: string;
  links: { label: string; href: string; desc?: string }[];
}

const CATEGORIES = [
  "Maps & Exploration",
  "Databases & Compare",
  "Financial & Business",
  "Combat & Loadouts",
  "AI & Assistance",
] as const;

export default function SiteMapPage() {
  const sections: SitemapSection[] = [
    {
      title: "Databases",
      links: [
        {
          label: "Vehicle Database",
          href: "/vehicles",
          desc: "Vehicle database",
        },
        {
          label: "Vehicle Comparison Duel",
          href: "/compare/vehicles",
          desc: "Side-by-side comparison",
        },
        {
          label: "Vehicle Rankings",
          href: "/vehicles?tab=fastest-cars",
          desc: "Fastest, best overall & more",
        },
        {
          label: "Weapon Database & Armory",
          href: "/weapons",
          desc: "DPS, recoil, attachments",
        },
        {
          label: "Weapon Comparison Duel",
          href: "/compare/weapons",
          desc: "Side-by-side firepower",
        },
        {
          label: "Characters",
          href: "/characters",
          desc: "Lucia, Jason & the Leonida cast",
        },
        { label: "Missions", href: "/missions", desc: "Mission guides" },
        {
          label: "Properties & Real Estate",
          href: "/properties",
          desc: "Safehouses & businesses",
        },
        {
          label: "Locations & POIs",
          href: "/locations",
          desc: "Landmarks across Leonida",
        },
        {
          label: "Collectibles",
          href: "/collectibles",
          desc: "Hidden packages & caches",
        },
      ],
    },
    {
      title: "Map & Exploration",
      links: [
        {
          label: "Interactive Satellite Map",
          href: "/map",
          desc: "Full Leonida map",
        },
        {
          label: "Map Explorer",
          href: "/map-explorer",
          desc: "Alternate map view",
        },
        {
          label: "100% Completion Guide",
          href: "/guides/100-percent-completion-guide",
          desc: "Story, exploration and discovery checklist",
        },
      ],
    },
    {
      title: "GTA VI World",
      links: [
        {
          label: "GTA VI World",
          href: "/gta-6-world",
          desc: "Wildlife, radio, city life & secrets across Leonida",
        },
        {
          label: "Animals & Wildlife",
          href: "/gta-6-world/animals-wildlife",
          desc: "Alligators, dogs, wild animals and more",
        },
        {
          label: "Birds",
          href: "/gta-6-world/birds",
          desc: "Flamingos and wetland birds in official footage",
        },
        {
          label: "Mammals",
          href: "/gta-6-world/mammals",
          desc: "Deer and dog sightings",
        },
        {
          label: "Marine Life",
          href: "/gta-6-world/marine-life",
          desc: "Sea turtle and fish in official screenshots",
        },
        {
          label: "Nature & Environment",
          href: "/gta-6-world/nature-environment",
          desc: "Beaches, swamps, forests and islands",
        },
        {
          label: "Weather & Climate",
          href: "/gta-6-world/weather-climate",
          desc: "Rain, storms, sunshine and day/night",
        },
        {
          label: "In-Game Brands & Ads",
          href: "/gta-6-world/in-game-brands-ads",
          desc: "Fictional companies, products and ads",
        },
        {
          label: "Social Media & Apps",
          href: "/gta-6-world/social-media-apps",
          desc: "In-game social platforms and apps",
        },
        {
          label: "TV Shows & Media",
          href: "/gta-6-world/tv-shows-media",
          desc: "Television, broadcasts and fictional media",
        },
        {
          label: "Restaurants & Food",
          href: "/gta-6-world/restaurants-food",
          desc: "Food outlets, chains and restaurants",
        },
        {
          label: "Hotels & Motels",
          href: "/gta-6-world/hotels-motels",
          desc: "Hotels, resorts, motels and stays",
        },
        {
          label: "Gangs & Factions",
          href: "/gta-6-world/gangs-factions",
          desc: "Criminal groups and rival organizations",
        },
        {
          label: "Clothing & Customization",
          href: "/gta-6-world/clothing-customization",
          desc: "Outfits, tattoos, hairstyles and more",
        },
      ],
    },
    {
      title: "News & Content",
      links: [
        { label: "News", href: "/news", desc: "Latest GTA 6 coverage" },
        { label: "Guides", href: "/guides", desc: "How-tos & walkthroughs" },
        { label: "Radio Stations", href: "/radio", desc: "Leonida airwaves" },
      ],
    },
    {
      title: "Account & More",
      links: [
        { label: "Sign in", href: "/login", desc: "Your Leonida HQ" },
        {
          label: "Membership",
          href: "/pricing",
          desc: "Membership — everything on this site is free",
        },
        { label: "About Taish Gaming", href: "/about", desc: "Who we are" },
        { label: "Contact Us", href: "/contact", desc: "Get in touch" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
      ],
    },
  ];

  return (
    <SiteShell>
      <div className="container-site py-8">
        {/* Breadcrumb */}
        <nav
          className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="font-bold text-foreground">Sitemap</span>
        </nav>

        {/* Header */}
        <div className="mb-8 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-primary">
            <MapIcon className="h-3 w-3" aria-hidden="true" /> Site Index
          </div>
          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
            Site<span className="text-primary">map</span>
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Every page on Taish Gaming, organized by section. Looking for the
            machine-readable version? See our{" "}
            <Link
              href="/sitemap.xml"
              className="font-semibold text-primary hover:underline"
            >
              XML sitemap
            </Link>
            .
          </p>
        </div>

        {/* Main sections */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <nav
              key={section.title}
              aria-label={section.title}
              className="card-surface p-5"
            >
              <h2 className="font-display text-base font-extrabold uppercase tracking-wide text-foreground">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-1">
                {section.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="group flex items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                        {l.label}
                      </span>
                      {l.desc && (
                        <span className="truncate text-xs text-muted-foreground">
                          {l.desc}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Tools — all 26, grouped by category */}
          <div className="card-surface p-5 md:col-span-2 xl:col-span-3">
            <h2 className="font-display text-base font-extrabold uppercase tracking-wide text-foreground">
              All {ALL_TOOLS.length} Interactive Tools
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const catTools = ALL_TOOLS.filter((t) => t.category === cat);
                if (catTools.length === 0) return null;
                return (
                  <div key={cat}>
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary">
                      {cat}
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {catTools.map((t) => (
                        <li key={t.id}>
                          <Link
                            href={t.href}
                            className="block rounded-lg px-2 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          >
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
