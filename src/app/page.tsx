// Server Component — no "use client" needed here.
// ISR: cache this public content page for 1 hour. Content changes
// infrequently via the CMS; per-request SSR was causing multi-second loads.
export const revalidate = 3600;

// Only <Countdown> (child) is client-rendered.

import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import { Clock } from "lucide-react";
import { SiteShell } from "@/components/shells";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/section-header";
import { getPublicGuideSummaries } from "@/lib/services/guides";
import { HeroSection, type HeroLatest } from "@/components/hero/HeroSection";
import { DeferredHome } from "@/components/deferred-home";
import { MobileHomepage } from "@/components/mobile-homepage";
import { HOME_TRAILERS as TRAILERS } from "@/lib/home-content";
import { YouTubeLite } from "@/components/youtube-lite";

import {
  getPublicArticles,
  getPublicCharacters,
  getDashboardStats,
} from "@/lib/services/queries";
import { getMapMarkers } from "@/lib/services/map";
import { roleColor } from "@/lib/data";

import { cn, toIsoDate } from "@/lib/utils";
import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/services/settings";

/**
 * Homepage metadata comes from the CMS (site settings) so the owner controls
 * it from the admin dashboard; bundled defaults apply when the DB is down.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title =
    settings.siteTitle || "Taish Gaming — Your Ultimate GTA 6 Companion";
  const description =
    settings.siteDescription ||
    "Explore the world of GTA 6 with the most complete fan database. Interactive maps, missions, vehicles, characters, weapons and more for Grand Theft Auto 6.";
  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website",
      title,
      description,
      url: "/",
      images: [{ url: "/img/taish-coastal-skyline.jpg", alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/img/taish-coastal-skyline.jpg"],
    },
  };
}

const STARTER_GUIDES = [
  {
    href: "/guides/gta-6-beginners-guide",
    title: "GTA 6 first-session guide",
    desc: "Check your installation and get through your first drive and opening story.",
    img: "/img/gta6-hero-clean-hd.jpg",
    tag: "Guide",
  },
  {
    href: "/guides/gta-6-easter-eggs-found-first-24-hours",
    title: "GTA 6 Easter egg locations",
    desc: "Find 40+ secrets across Leonida, from the Skunk Ape and the UFO to the Marbelle Hotel.",
    img: "/img/world/nature-grassrivers-sunset.jpg",
    tag: "Guide",
  },
  {
    href: "/controls",
    title: "GTA 6 controls for PS5 and Xbox",
    desc: "Look up the default controls for moving, driving and using the in-game phone.",
    img: "/img/hero-artwork-right.jpg",
    tag: "Guide",
  },
  {
    href: "/guides/vice-city-map-guide",
    title: "GTA 6 map guide",
    desc: "Find your bearings across Leonida and learn which map to use for your next waypoint.",
    img: "/maps/gtadb-official-day/overview.webp",
    tag: "Guide",
  },
  {
    href: "/regions/vice-city",
    title: "Vice City location guide",
    desc: "Get to know Ocean Beach, Little Cuba and VC Port.",
    img: "/img/gta-6-vice-city-aerial-trailer.jpg",
    tag: "Location",
  },
  {
    href: "/regions/leonida-keys",
    title: "Leonida Keys location guide",
    desc: "Explore the bridges, marinas and waters around the islands.",
    img: "/img/regions/leonida-keys-boats.webp",
    tag: "Location",
  },
  {
    href: "/regions/port-gellhorn",
    title: "Port Gellhorn location guide",
    desc: "Find the landmarks that define Leonida’s forgotten coast.",
    img: "/img/regions/port-gellhorn-starlet-motel.webp",
    tag: "Location",
  },
];

export default async function HomePage() {
  const [allArticles, allCharacters, settings, stats, mapMarkers, guides] =
    await Promise.all([
      getPublicArticles(),
      getPublicCharacters(),
      getSiteSettings(),
      getDashboardStats(),
      getMapMarkers(),
      getPublicGuideSummaries().catch(() => []),
    ]);

  // "This week" strip in the hero: two newest stories and the most
  // recently updated guide.
  const newestGuide = guides
    .filter((g) => g.slug)
    .sort((a, b) => (b.updated_at || b.created_at || "").localeCompare(a.updated_at || a.created_at || ""))[0];
  const heroLatest: HeroLatest[] = [
    ...allArticles.slice(0, 2).map((a) => ({
      label: "News",
      title: a.title,
      href: `/news/${a.slug}`,
      meta: a.date,
    })),
    ...(newestGuide ? [{ label: "Guide", title: newestGuide.title, href: `/guides/${newestGuide.slug}` }] : []),
  ];

  const newsPosts = allArticles.slice(0, 3);
  const blogPosts = allArticles.slice(3, 6);

  // Admin → Settings → Homepage Sections controls which blocks render.
  const sectionToggles = settings.homepageSectionToggles ?? [];
  const showSection = (id: string) => sectionToggles.includes(id);

  return (
    <SiteShell>
      {showSection("hero") && (
        <>
          {/* 1 — CINEMATIC AAA HERO SECTION */}
          <HeroSection
            settings={settings}
            latest={heroLatest}
            counts={{ vehicles: stats?.totalVehicles, weapons: stats?.totalWeapons }}
          />
        </>
      )}

      {!showSection("hero") && (
        <div className="container-site pt-8">
          <h1 className="font-display text-2xl font-black leading-tight text-foreground sm:text-4xl">
            {settings.heroHeading?.trim() || "GTA 6 Map, Vehicles, Weapons and Guides"}
          </h1>
        </div>
      )}

      <MobileHomepage
        articles={allArticles.map((a) => ({
          slug: a.slug,
          title: a.title,
          img: a.img,
          date: a.date,
          category: a.category,
          excerpt: a.excerpt,
        }))}
        characters={allCharacters}
        sections={sectionToggles}
      />

      {showSection("trailers") && (
        <section aria-labelledby="trailers-heading" className="container-site pt-6 sm:pt-8">
          <SectionHeader
            id="trailers-heading"
            title="Latest Trailers"
            viewAllHref="/news"
            viewAllLabel="Trailer Coverage"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TRAILERS.map((trailer) => (
              <figure key={trailer.id} className="card-surface overflow-hidden">
                <YouTubeLite videoId={trailer.id} title={`GTA 6 ${trailer.title}`} />
                <figcaption className="px-5 py-4">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                    {trailer.title}
                  </h3>
                  <p className="text-[13px] text-muted-foreground">{trailer.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {showSection("map") && (
        <section aria-labelledby="map-heading" className="container-site pt-6">
          <SectionHeader
            id="map-heading"
            title="Interactive World Map"
            subtitle="Explore points of interest across Vice City and Leonida"
            viewAllHref="/map"
            viewAllLabel="Open Full Map"
          />
          <DeferredHome kind="map" markers={mapMarkers} />
        </section>
      )}

      <div className="hidden sm:block" data-desktop-home>
        {showSection("characters") && (
          <>
            {/* 4 — CHARACTERS */}
            <section
              aria-labelledby="characters-heading"
              className="container-site pt-6"
            >
              <SectionHeader
                id="characters-heading"
                title="Characters"
                subtitle="Meet the people of Leonida"
                viewAllHref="/characters"
                viewAllLabel="View All Characters"
              />
              <div className="rail no-scrollbar flex gap-4 overflow-x-auto pb-3">
                {allCharacters.slice(0, 8).map((c) => (
                  <Link
                    key={c.id}
                    href={`/characters/${c.id}`}
                    className="group card-surface w-44 shrink-0 overflow-hidden sm:w-52 transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
                  >
                    <div className="relative h-48 overflow-hidden sm:h-56">
                      <SafeImage
                        src={c.img}
                        alt={c.name}
                        fill
                        sizes="(max-width: 640px) 176px, 208px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 dark-overlay-text">
                        <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white drop-shadow">
                          {c.name}
                        </h3>
                        <p
                          className={cn(
                            "text-xs font-bold drop-shadow",
                            roleColor[c.role],
                          )}
                        >
                          {c.role}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 5 — PROTAGONIST SHOWCASE (LUCIA & JASON, CMS-DRIVEN) */}
            <DeferredHome kind="cast" characters={allCharacters} />
          </>
        )}

        {showSection("news") && (
          <>
            {/* 6 — NEWS & BLOG */}
            <section
              aria-labelledby="news-heading"
              className="container-site pt-6"
            >
              <SectionHeader
                id="news-heading"
                title="News & Articles"
                subtitle="Stay updated with the latest"
                viewAllHref="/news"
                viewAllLabel="View All News"
              />
              <div className="grid gap-6 lg:grid-cols-2">
                {/* News half */}
                <div className="card-surface p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-accent">
                      Latest News
                    </h3>
                    <Link
                      href="/news"
                      className="text-[13px] font-semibold text-accent hover:underline"
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {newsPosts.map((a) => (
                      <Link
                        key={a.slug || a.title}
                        href={a.slug ? `/news/${a.slug}` : "/news"}
                        className="group flex gap-4"
                      >
                        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                          <SafeImage
                            src={a.img}
                            alt={a.title}
                            fill
                            sizes="112px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0">
                          <Badge variant="solid" className="mb-1.5">
                            {a.tag}
                          </Badge>
                          <h4 className="line-clamp-2 font-display text-sm font-bold leading-snug group-hover:text-accent">
                            {a.title}
                          </h4>
                          <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <time dateTime={toIsoDate(a.date)}>{a.date}</time>
                            <span className="text-border" aria-hidden="true">
                              •
                            </span>
                            <Clock className="h-3 w-3" aria-hidden="true" />{" "}
                            {a.read}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Blog half */}
                <div className="card-surface p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-primary">
                      More Articles
                    </h3>
                    <Link
                      href="/news"
                      className="text-[13px] font-semibold text-primary hover:underline"
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {blogPosts.map((a) => (
                      <Link
                        key={a.slug || a.title}
                        href={a.slug ? `/news/${a.slug}` : "/news"}
                        className="group flex gap-4"
                      >
                        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                          <SafeImage
                            src={a.img}
                            alt={a.title}
                            fill
                            sizes="112px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="min-w-0">
                          <Badge className="mb-1.5">{a.tag}</Badge>
                          <h4 className="line-clamp-2 font-display text-sm font-bold leading-snug group-hover:text-primary">
                            {a.title}
                          </h4>
                          <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <time dateTime={toIsoDate(a.date)}>{a.date}</time>
                            <span className="text-border" aria-hidden="true">
                              •
                            </span>
                            <Clock className="h-3 w-3" aria-hidden="true" />{" "}
                            {a.read}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

      </div>
      <section className="container-site py-6 sm:py-8" aria-labelledby="starter-guides-heading">
        <h2 id="starter-guides-heading" className="font-display text-2xl font-bold">
          GTA 6 Guides and Locations
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_GUIDES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group card-surface block overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-sm"
            >
              <div className="relative h-40 overflow-hidden">
                <SafeImage
                  src={p.img}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <Badge variant="solid" className="absolute left-2 top-2 z-10">
                  {p.tag}
                </Badge>
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold leading-snug group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
