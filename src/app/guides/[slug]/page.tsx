import { GUIDE_SEARCH, withQuickAnswers } from "@/lib/guide-search";
import { searchTitle } from "@/lib/search-title";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";
import { ReadNext } from "@/components/read-next";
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

// Search titles and descriptions live in lib/guide-search.
function guideSeoTitle(guide: { slug?: string | null; title: string }) {
  return GUIDE_SEARCH[guide.slug ?? ""]?.title ?? guide.title;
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
  const description = GUIDE_SEARCH[slug]?.description ?? (guide.description || undefined);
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
      description,
      url: `/guides/${guide.slug}`,
      images: guide.image ? [guide.image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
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
  const body = articleBodyMarkdown(withQuickAnswers(slug, guide.content || ""), guide.title);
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

        {guide.image && (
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
