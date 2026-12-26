import { searchTitle } from "@/lib/search-title";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";
import { MissionNav } from "@/components/mission-nav";
import { ReadNext } from "@/components/read-next";
import { YouTubeLite } from "@/components/youtube-lite";
import { guideVideo, videoSchema } from "@/lib/guide-videos";
import { PUBLICATION, editorSchema } from "@/lib/site-identity";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { getPublicGuideBySlug, getPublicGuideSummaries } from "@/lib/services/guides";
import ReactMarkdown from "react-markdown";
import { publicImageSource } from "@/lib/public-image-source";
import { articleBodyMarkdown, formatArticleDate, hasGuideBody, readingTime } from "@/lib/editorial-quality";
import { extractHeadings } from "@/lib/toc";
import { absoluteUrl } from "@/lib/page-metadata";
import { serializeJsonLd } from "@/lib/utils";
import { PlayerBookmarkButton } from "@/components/player-bookmark-button";

export const revalidate = 3600;

/* Short SERP titles for guides (≤45 chars so the rendered title stays
   ≤60 after the layout appends " | Taish Gaming"). The guides table has
   no seo_title column, so the full guide.title is the H1 and the OG title
   — this map overrides only the <title> (and OG/Twitter titles) so the
   on-page headings keep their full wording. Add a row here whenever a new
   guide's title exceeds 45 characters. */
// Shorter search descriptions where the CMS one is cut off (over 160 characters).
const GUIDE_SEO_DESCRIPTIONS: Record<string, string> = {
  "gta-6-free-unique-weapons-early":
    "Free unique weapons you can get early in GTA 6, with locations and safe codes, including the Arras Bullhead speargun and La Polilla Negra KZ-59.",
};

const GUIDE_SEO_TITLES: Record<string, string> = {
  "100-percent-completion-guide": "GTA 6 100% Completion Guide",
  "all-main-characters-explained": "GTA 6 Story and Characters Explained",
  "best-gta-6-settings-ps5": "Best GTA 6 Settings for PS5",
  "best-gta-6-settings-ps5-pro": "GTA 6 PS5 Pro Settings Guide",
  "best-gta-6-settings-xbox-series-x": "Best GTA 6 Settings for Xbox",
  "best-weapons-tier-list": "GTA 6 Best Weapons Tier List (Ranked by Stats)",
  "gta-6-beginners-guide": "GTA 6 Beginner’s Guide: What to Do First",
  "gta-6-la-perle-trap-house": "GTA 6 La Perle Trap House Guide",
  "gta-6-how-to-get-a-boat": "Can You Own a Boat in GTA 6? How to Get One",
  "gta-6-best-pickup-trucks": "Best Pickup Trucks in GTA 6",
  "gta-6-how-to-get-gloves": "How to Get Gloves in GTA 6 (Not in Stores)",
  "gta-6-pet-cemetery-fortune-teller": "GTA 6 Pet Cemetery & Fortune Teller",
  "gta-6-collectible-cards-hamlet": "GTA 6 Hamlet Collectible Cards",
  "gta-6-collectible-cards-port-gellhorn": "GTA 6 Port Gellhorn Collectible Cards",
  "gta-6-shotguns-guide": "GTA 6 Shotguns: All 30 Ranked & Locations",
  "gta-6-weed-grow-guide": "GTA 6 Weed Grow Guide",
  "gta-6-luxury-watch-locations": "GTA 6 Luxury Watch Locations",
  "gta-6-secret-tattoo-locations": "GTA 6 Secret Tattoo Locations",
  "gta-6-sound4sound-studio": "GTA 6 Sound4Sound Studio Guide",
  "gta-6-trophy-list": "GTA 6 Trophy List: All 55 Trophies",
  "gta-6-best-early-cars-steal-keep-guide": "GTA 6 Best Early Cars to Steal and Keep",
  "gta-6-easter-eggs-found-first-24-hours": "GTA 6 Easter Egg Locations: 40+ Secrets",
  "gta-6-planes-helicopters-locations": "GTA 6 Planes & Helicopters: Locations",
  "gta-6-ps5-controls": "GTA 6 PS5 Controls: Button Guide",
  "gta-6-stealth-guide": "How to Crouch in GTA 6: Stealth & Takedowns",
  "gta-6-standard-vs-ultimate-edition": "GTA 6 Standard vs Ultimate Edition",
  "gta-6-ultimate-edition-bonus-locations": "GTA 6 Ultimate Edition Bonus Locations",
  "gta-6-xbox-controls": "GTA 6 Xbox Controls: Button Guide",
  "heists-big-score-guide": "GTA 6 Heists & Robberies Guide",
  "make-money-fast": "How to Make Money Fast in GTA 6: Best Methods",
};

function guideSeoTitle(guide: { slug?: string | null; title: string }) {
  return GUIDE_SEO_TITLES[guide.slug ?? ""] ?? guide.title;
}

// Prerender guide pages at build (SSG + ISR) so they are served cached.
// Without this the route is fully dynamic and every request pays a
// Supabase round-trip (~1.4s TTFB, Ahrefs Nov 2026 slow-page flag).
export async function generateStaticParams() {
  const guides = await getPublicGuideSummaries();
  return guides
    .filter((g) => g.slug)
    .map((g) => ({ slug: g.slug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getPublicGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };
  const seoTitle = guideSeoTitle(guide);
  const description = (Object.hasOwn(GUIDE_SEO_DESCRIPTIONS, slug) ? GUIDE_SEO_DESCRIPTIONS[slug] : undefined) ?? (guide.description || undefined);
  return {
    robots: hasGuideBody(guide)
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
    title: searchTitle(seoTitle),
    description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: seoTitle,
      description: guide.description || undefined,
      url: `/guides/${guide.slug}`,
      images: guide.image ? [guide.image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: guide.description || undefined,
      images: guide.image ? [guide.image] : undefined,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await getPublicGuideBySlug(slug);
  if (!guide) notFound();

  // Related links are optional: a failed list must not take the guide down.
  const all = await getPublicGuideSummaries().catch(() => []);
  const sameCategory = all.filter(
    (g) => g.slug !== guide.slug && g.category === guide.category,
  );
  // Start after this guide and wrap round. Taking the first four gave the same
  // four guides every link.
  const pool = sameCategory.length > 0 ? all.filter((g) => g.category === guide.category) : all;
  const position = Math.max(0, pool.findIndex((g) => g.slug === guide.slug));
  const related = [...pool.slice(position + 1), ...pool.slice(0, position)]
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 4);
  const ready = hasGuideBody(guide);
  const video = ready ? guideVideo(slug) : undefined;
  const body = articleBodyMarkdown(guide.content || "", guide.title);
  const headings = extractHeadings(body);
  const sections = headings.filter((heading) => heading.level === 2);
  const headingIds = new Map(headings.map(({ offset, id }) => [offset, id]));
  const revisedDate = guide.updated_at && Number.isFinite(Date.parse(guide.updated_at))
    ? guide.updated_at
    : undefined;

  return (
    <AppShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                // Google requires absolute URLs in breadcrumb items;
                // relative paths were flagged unvalidatable (audit 12 Nov 2026).
                item: absoluteUrl("/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Guides",
                item: absoluteUrl("/guides"),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: guide.title,
                item: absoluteUrl(`/guides/${guide.slug}`),
              },
            ],
          }),
        }}
      />
      {ready && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: guide.title,
              description: guide.description || undefined,
              image: guide.image ? absoluteUrl(guide.image) : undefined,
              // Real recorded timestamps from the guides table (also used
              // as the sitemap lastmod); omitted when absent, never invented.
              ...(guide.created_at
                ? { datePublished: guide.created_at }
                : {}),
              ...(guide.updated_at
                ? { dateModified: guide.updated_at }
                : {}),
              author: editorSchema(),
              publisher: {
                "@type": "Organization",
                "@id": absoluteUrl("/#organization"),
                name: PUBLICATION.name,
                logo: { "@type": "ImageObject", url: absoluteUrl(PUBLICATION.logo) },
              },
              mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
            }),
          }}
        />
      )}
      {video && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(videoSchema(video)) }}
        />
      )}
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 md:px-8">
        <nav
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">›</span>
          <Link href="/guides" className="hover:text-foreground">
            Guides
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-foreground">{guide.title}</span>
        </nav>

        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="normal-case">
              {guide.category}
            </Badge>
            {ready && (
              <span className="text-xs text-muted-foreground">
                {readingTime(guide.content || "")}
              </span>
            )}
            {ready && revisedDate && (
              <span className="text-xs text-muted-foreground">
                Updated <time dateTime={revisedDate}>{formatArticleDate(revisedDate)}</time>
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            {guide.title}
          </h1>
          <PlayerBookmarkButton title={guide.title} path={`/guides/${guide.slug}`} kind="guide" />
        </div>

        {video && (
          <div className="mt-6">
            <div className="overflow-hidden rounded-2xl border border-border">
              <YouTubeLite videoId={video.videoId} title={video.title} track />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Our own gameplay.{" "}
              <a className="font-semibold text-accent underline" href={`https://www.youtube.com/watch?v=${video.videoId}`}>
                Watch on YouTube
              </a>
            </p>
          </div>
        )}

        {!video && guide.image && (
          <div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-[#0c1222] to-[#1a2340]">
            <img
              src={guide.image}
              alt={guide.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 space-y-4">
          {ready && sections.length >= 3 && (
            <nav aria-label="On this page" className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-lg font-bold">On this page</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {sections.map((section) => (
                  <li key={section.id}><a className="underline" href={"#" + section.id}>{section.text}</a></li>
                ))}
              </ul>
            </nav>
          )}
          {ready ? (
            <div className="article-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  img: ({ node, src, alt, ...props }) => {
                    const image = typeof src === "string" ? publicImageSource(src) : src;
                    // eslint-disable-next-line @next/next/no-img-element
                    return <img {...props} src={image} alt={image !== src ? "Taish Gaming editorial illustration" : alt} loading="lazy" decoding="async" />;
                  },
                  h2: ({ children, node }) => <h2 id={headingIds.get(node?.position?.start.offset ?? -1)} className="scroll-mt-24">{children}</h2>,
                  h3: ({ children, node }) => <h3 id={headingIds.get(node?.position?.start.offset ?? -1)} className="scroll-mt-24">{children}</h3>,
                  table: ({ children }) => (
                    <div
                      role="region"
                      tabIndex={0}
                      aria-label="Scrollable guide table"
                      className="overflow-x-auto"
                    >
                      <table className="w-full border-collapse text-left [&_th]:border [&_td]:border [&_th]:p-3 [&_td]:p-3">
                        {children}
                      </table>
                    </div>
                  ),
                }}
              >
                {body}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-muted/40 p-5">
              <h2 className="text-lg font-bold">
                This guide is not ready for publication
              </h2>
              <p className="mt-2 leading-relaxed">
                A complete, source-reviewed guide has not been published here.
                We do not have verified instructions, rewards or completion
                requirements to offer for this topic yet.
              </p>
              <Link
                href="/news"
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent underline"
              >
                Read current GTA 6 reporting and sources
              </Link>
            </div>
          )}
        </div>

        <MissionNav slug={slug} />
        <ReadNext path={`/guides/${guide.slug}`} />

        <div className="mt-8 flex justify-start">
          <Link
            href="/guides"
            className="text-sm font-semibold text-accent hover:underline"
          >
            ← Back to all guides
          </Link>
        </div>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wider text-foreground">
              Related Guides
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((g) => (
                <Link
                  key={g.slug || g.title}
                  href={g.slug ? `/guides/${g.slug}` : "/guides"}
                  className="group card-surface overflow-hidden"
                >
                  {g.image && (
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#0c1222] to-[#1a2340]">
                      <img
                        loading="lazy"
                        src={g.image}
                        alt={g.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground">
                      {g.category}
                      {g.read_time ? ` • ${g.read_time}` : ""}
                    </p>
                    <h3 className="mt-1.5 font-display text-sm font-bold leading-snug group-hover:text-accent">
                      {g.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
