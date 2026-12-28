import { searchTitle } from "@/lib/search-title";
import { articleResources, relatedArticles } from "@/lib/article-discovery";
import { authorIdentity } from "@/lib/editorial-authors";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";
import { SafeImage } from "@/components/safe-image";
import { RecommendedGear } from "@/components/recommended-gear";
import { ReadNext } from "@/components/read-next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { publicImageSource } from "@/lib/public-image-source";
import { Clock, ArrowLeft, ListOrdered } from "lucide-react";
import { extractHeadings } from "@/lib/toc";
import { SiteShell } from "@/components/shells";
import { ArticleCard } from "@/components/article-card";
import { NewsletterBar } from "@/components/newsletter-bar";
import {
  getPublicArticleBySlug,
  getPublicArticles,
} from "@/lib/services/articles";
import { getSeoSettings } from "@/lib/services/seo";
import { serializeJsonLd } from "@/lib/utils";
import {
  articleBodyMarkdown,
  articlePublicationDates,
  formatArticleDate,
  hasArticleBody,
  readingTime,
  publicationImage,
} from "@/lib/editorial-quality";
import { PUBLICATION, canonicalOrigin } from "@/lib/site-identity";
import { PlayerBookmarkButton } from "@/components/player-bookmark-button";
import { NEWS_SEO_OVERRIDES } from "@/lib/news-seo-overrides";

export const revalidate = 300;
// An explicit runtime path list enables ISR for newly published CMS slugs.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const seo = await getSeoSettings();
  const base = canonicalOrigin(seo.canonicalBaseUrl);
  const canonical = article.canonical_url?.trim() || `${base}/news/${article.slug}`;
  const { published, modified } = articlePublicationDates(article.published_at, article.updated_at);
  const byline = authorIdentity(article.author_name);
  const rawOgImage = publicationImage(
    article.og_image || article.cover_image || seo.socialPreviewImage,
    article.slug,
  );
  // Social platforms require absolute image URLs
  const ogImage = rawOgImage?.startsWith("/")
    ? `${base}${rawOgImage}`
    : rawOgImage;
  const override = Object.hasOwn(NEWS_SEO_OVERRIDES, article.slug) ? NEWS_SEO_OVERRIDES[article.slug] : undefined;
  const title = override?.title || article.seo_title || article.title;
  const description = override?.description || article.seo_description || article.excerpt;

  return {
    title: searchTitle(title),
    description,
    authors: [{ name: byline.name, url: `${base}${byline.path}` }],
    alternates: { canonical },
    ...(!hasArticleBody(article) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      publishedTime: published,
      modifiedTime: modified,
      authors: [`${base}${byline.path}`],
      section: article.category,
      images: [
        {
          url: ogImage,
          ...(rawOgImage === "/img/taish-coastal-skyline.jpg"
            ? { width: 1200, height: 630, alt: "Taish Gaming coastal skyline illustration" }
            : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);
  if (!article) notFound();
  const subtitle = article.subtitle?.trim();
  const showSubtitle = subtitle && subtitle !== article.excerpt?.trim();

  const bodyMarkdown = articleBodyMarkdown(
    article.content || article.excerpt || "",
    article.title,
  );
  const toc = extractHeadings(bodyMarkdown);
  const headingIds = new Map(toc.map(({ offset, id }) => [offset, id]));
  const markdownComponents = {
    table: ({ children }: any) => (
      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable article table"
        className="overflow-x-auto"
      >
        <table className="w-full border-collapse text-left [&_th]:border [&_td]:border [&_th]:p-3 [&_td]:p-3">
          {children}
        </table>
      </div>
    ),
    img: ({ node, ...props }: any) => {
      const src = typeof props.src === "string" ? publicImageSource(props.src) : props.src;
      if (typeof props.src === "string" && /\/(?:satellite-map-hd|leonida-map-v2)\.jpg(?:[?#]|$)/.test(props.src)) {
        return <Link href="/map">Explore Taish Gaming’s interactive community map</Link>;
      }
      const alt = src !== props.src ? "Taish Gaming editorial illustration" : props.alt || `Illustration for ${article.title}`;
      // eslint-disable-next-line @next/next/no-img-element
      return <img {...props} src={src} alt={alt} loading="lazy" decoding="async" />;
    },
    h2: ({ node, children, ...props }: any) => (
      <h2
        {...props}
        id={headingIds.get(node?.position?.start.offset)}
        className="scroll-mt-24 text-2xl font-bold mt-8 text-foreground"
      >
        {children}
      </h2>
    ),
    h3: ({ node, children, ...props }: any) => (
      <h3
        {...props}
        id={headingIds.get(node?.position?.start.offset)}
        className="scroll-mt-24 text-xl font-bold mt-6 text-foreground"
      >
        {children}
      </h3>
    ),
  };

  const all = await getPublicArticles();
  const related = relatedArticles(article, all);
  const resources = articleResources(article.title, article.category);


  const seo = await getSeoSettings();
  const base = canonicalOrigin(seo.canonicalBaseUrl);
  const canonical = article.canonical_url?.trim() || `${base}/news/${article.slug}`;
  const byline = authorIdentity(article.author_name);
  const { published, modified } = articlePublicationDates(article.published_at, article.updated_at);
  const showBylineTimes = Boolean(published && modified && formatArticleDate(published) === formatArticleDate(modified));
  const cover = publicationImage(article.cover_image, article.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "News",
            item: `${base}/news`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": article.category?.trim().toLowerCase() === "news" ? "NewsArticle" : "Article",
        headline: article.title,
        description: article.seo_description || article.excerpt,
        image: [new URL(cover, base).href],
        datePublished: published,
        dateModified: modified,
        "@id": `${canonical}#article`,
        isPartOf: { "@id": `${base}/#website` },
        author: {
          "@type": byline.collective ? "Organization" : "Person",
          "@id": `${base}${byline.path}`,
          name: byline.name,
          url: `${base}${byline.path}`,
        },
        publisher: {
          "@type": "Organization",
          name: "Taish Gaming",
          "@id": `${base}/#organization`,
          logo: { "@type": "ImageObject", url: `${base}${PUBLICATION.logo}` },
        },
        mainEntityOfPage: canonical,
        articleSection: article.category,
        keywords: Array.isArray(article.tags)
          ? article.tags.join(", ")
          : undefined,
      },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <article className="container-site pt-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <span className="text-border">/</span>
          <Link href="/news" className="hover:text-accent transition-colors">
            News
          </Link>
          <span className="text-border">/</span>
          <span className="text-foreground line-clamp-1">{article.title}</span>
        </nav>

        {/* Hero */}
        <header className="card-surface mt-4 overflow-hidden bg-gradient-to-br from-card via-card/85 to-primary/5">
          <div className="relative min-h-56 sm:min-h-72">
            <SafeImage
              src={cover}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
            />
            <div className="absolute inset-0 image-hero-shade" aria-hidden="true" />
            <div className="relative px-6 pb-6 pt-32 sm:px-10 sm:pb-10 sm:pt-40">
              <span className="inline-block rounded-full bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white border border-white/40">
                {article.category}
              </span>
              <h1 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl font-extrabold leading-tight text-white">
                {article.title}
              </h1>
              <PlayerBookmarkButton title={article.title} path={`/news/${article.slug}`} kind="article" />
              {showSubtitle && (
                <p className="mt-2 max-w-2xl text-sm text-white/90">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-border px-6 py-3 text-xs text-muted-foreground sm:px-10">
            <Link
              href={byline.path}
              className="font-semibold text-foreground underline"
            >
              {byline.name}
            </Link>
            <span>• {byline.role}</span>
            {published && (
              <>
                <span className="text-border">•</span>
                <span>Published{" "}<time dateTime={published}>{formatArticleDate(published, showBylineTimes)}</time></span>
              </>
            )}
            {modified && (
              <>
                <span className="text-border">•</span>
                <span>Updated{" "}<time dateTime={modified}>{formatArticleDate(modified, showBylineTimes)}</time></span>
              </>
            )}
            <span className="text-border">•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />{" "}
              {readingTime(bodyMarkdown)}
            </span>
          </div>
        </header>

        {/* Body */}
        <div className="mt-8">
          <div className="min-w-0">
            <div className="card-surface mb-5 border-l-4 border-primary p-5">
              <p className="font-semibold leading-relaxed">{article.excerpt}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Read the sources and uncertainty notes below.{" "}
                <Link
                  href="/editorial-policy"
                  className="text-accent underline"
                >
                  Our sourcing policy
                </Link>{" "}
                ·{" "}
                <Link href="/corrections" className="text-accent underline">
                  Request a correction
                </Link>
              </p>
            </div>
            {toc.length >= 2 && (
              <details
                aria-label="Table of contents"
                className="card-surface mb-6 p-5 sm:p-6"
              >
                <summary className="flex min-h-11 cursor-pointer items-center gap-2.5 font-semibold">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    <ListOrdered className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                    Table of Contents
                  </span>
                </summary>
                <ol className="mt-4 divide-y divide-border/60">
                  {toc.map((item, i) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? "pl-5" : ""}
                    >
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline gap-2.5 py-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        <span className="shrink-0 font-bold tabular-nums text-foreground/60 group-hover:text-primary">
                          {i + 1}.
                        </span>
                        <span className="leading-snug group-hover:underline group-hover:underline-offset-4">
                          {item.text}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            <div className="card-surface p-6 sm:p-10">
              <div className="mt-6 space-y-5 overflow-x-auto break-words text-base leading-[1.75] text-foreground/90 prose-headings:font-bold prose-headings:text-foreground prose-h2:text-2xl prose-h2:mt-8 prose-h3:text-xl prose-h3:mt-6 prose-p:my-4 prose-strong:text-foreground prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6 prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6 prose-li:my-1 prose-a:text-accent prose-a:underline hover:prose-a:text-foreground prose-blockquote:border-l-4 prose-blockquote:border-accent/40 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {bodyMarkdown}
                </ReactMarkdown>
              </div>
              {resources.length > 0 && (
                <nav aria-label="Explore this topic" className="mt-8 border-t border-border pt-6">
                  <h2 className="text-lg font-bold">Explore this topic</h2>
                  <ul className="mt-3 space-y-2">
                    {resources.map(({ href, label }) => (
                      <li key={href}><Link href={href} className="text-accent underline">{label}</Link></li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
            <Link
              href="/news"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to all news
            </Link>
          </div>

        </div>

        <RecommendedGear path={`/news/${article.slug}`} />

        <ReadNext path={`/news/${article.slug}`} />

        {related.length > 0 && (
          <section className="mt-8 pb-4">
            <h2 className="font-display text-xl font-extrabold">
              More from Taish Gaming
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={`grid-${a.slug || a.title}`} article={a} />
              ))}
            </div>
          </section>
        )}

        <section className="pb-10">
          <NewsletterBar
            title="Never Miss an Update"
            text="Subscribe to our newsletter and get the latest GTA 6 news & exclusive articles straight to your inbox."
          />
        </section>
      </article>
    </SiteShell>
  );
}
