import type { Metadata } from "next";
import Link from "next/link";
import mergedPages from "@/lib/merged-pages.json";
import { editorSchema } from "@/lib/site-identity";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteShell } from "@/components/shells";
import {
  WORLD_CATEGORIES,
  WORLD_SECTIONS,
  getWorldCategory,
  type EvidenceTier,
  type RetailWorldEntry,
  type WorldEntry,
} from "@/lib/gta-world";
import { formatArticleDate } from "@/lib/editorial-quality";
import { serializeJsonLd } from "@/lib/utils";
import { SafeImage } from "@/components/safe-image";
import { WorldMediaFigure } from "@/components/world-media-figure";
import { getWorldMedia, worldImageSchema } from "@/lib/world-media";
import { absoluteUrl } from "@/lib/page-metadata";
import { pinFor, placeHref } from "@/lib/place-directory";
import { ChainTable, PlaceDirectory } from "@/components/place-directory";

export function generateStaticParams() {
  return WORLD_CATEGORIES
    .filter((c) => !Object.hasOwn(mergedPages, `/gta-6-world/${c.slug}`))
    .map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getWorldCategory(slug);
  if (!category) notFound();
  const media = getWorldMedia(`/gta-6-world/${slug}`);
  return {
    openGraph: { type: "website",
      url: `/gta-6-world/${category.slug}`,
      title: category.seoTitle,
      description: category.seoDescription,
      images: media
        ? [
            {
              url: media.src,
              alt: media.alt,
              width: media.width,
              height: media.height,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle,
      description: category.seoDescription,
      images: media ? [media.src] : undefined,
    },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: `/gta-6-world/${category.slug}` },
  };
}

const TIER_STYLES: Record<EvidenceTier, string> = {
  "Rockstar confirmed":
    "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  "Observed in official media":
    "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
  "Community identification":
    "border-amber-400/40 bg-amber-400/10 text-amber-300",
};

const TIER_LABELS: Record<WorldEntry["tier"] | RetailWorldEntry["tier"], string> = {
  "Rockstar confirmed": "From Rockstar",
  "Observed in official media": "Seen in official media",
  "Community identification": "Found by players",
  "Observed in retail gameplay": "From the game",
};

const RETAIL_TIER_STYLE = "border-teal-400/40 bg-teal-400/10 text-teal-300";

function WorldEntryCard({
  entry,
  heading: Heading,
}: {
  entry: WorldEntry | RetailWorldEntry;
  heading: "h2" | "h3";
}) {
  const tierStyle = entry.tier === "Observed in retail gameplay"
    ? RETAIL_TIER_STYLE
    : TIER_STYLES[entry.tier];
  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-5">
      {entry.image && (
        <figure className="mb-4 overflow-hidden rounded-lg border border-white/10">
          <SafeImage
            src={entry.image}
            alt={entry.imageAlt ?? entry.name}
            width={600}
            height={338}
            className="h-32 w-full object-cover"
          />
        </figure>
      )}
      <div className={`flex items-start justify-between gap-2${Heading === "h3" ? " flex-wrap" : ""}`}>
        <Heading className="text-base font-bold leading-snug text-white">
          {entry.name}
        </Heading>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold ${tierStyle}`}
        >
          {TIER_LABELS[entry.tier]}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-white/70">
        {entry.observation}
      </p>
      <p className="mt-3 text-xs text-white/45">
        Source:{" "}
        <a className="underline text-white/80" href={entry.sourceHref}>
          {entry.source}
        </a>
      </p>
    </article>
  );
}

/** Links the names in a table cell that have a pin on our map. */
function MapNames({ text }: { text: string }) {
  return text.split(", ").map((name, index) => {
    const place = pinFor(name);
    return (
      <span key={name}>
        {index > 0 && ", "}
        {place ? <Link href={placeHref(place)} prefetch={false} className="text-white underline decoration-white/30 underline-offset-4">{name}</Link> : name}
      </span>
    );
  });
}

function sectionColorFor(slug: string): string {
  const href = `/gta-6-world/${slug}`;
  const section = WORLD_SECTIONS.find((s) =>
    s.cards.some((c) => c.href === href),
  );
  return section?.color ?? "#F13AAE";
}

export default async function GTAWorldCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getWorldCategory(slug);
  if (!category) notFound();
  const accent = sectionColorFor(category.slug);
  const pageUrl = `https://www.taishgaming.com/gta-6-world/${category.slug}`;
  const media = getWorldMedia(`/gta-6-world/${category.slug}`);
  const retail = category.retail;
  const intro = (
    <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/75">
      {category.intro}
    </p>
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.taishgaming.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "GTA VI World",
        item: "https://www.taishgaming.com/gta-6-world",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
        item: `https://www.taishgaming.com/gta-6-world/${category.slug}`,
      },
    ],
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { ...jsonLd, "@id": pageUrl + "#breadcrumb" },
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: category.seoTitle,
        description: category.seoDescription,
        breadcrumb: { "@id": pageUrl + "#breadcrumb" },
        ...(media
          ? { primaryImageOfPage: { "@id": pageUrl + "#primaryimage" } }
          : {}),
      },
      ...(media ? [worldImageSchema(media, pageUrl)] : []),
      {
        "@type": "Article",
        "@id": pageUrl + "#article",
        headline: category.seoTitle,
        description: category.seoDescription,
        ...(retail ? { dateModified: retail.reviewedOn } : {}),
        ...(media ? { image: [absoluteUrl(media.src)] } : {}),
        isPartOf: { "@id": pageUrl + "#webpage" },
        author: editorSchema(),
        publisher: {
          "@type": "Organization",
          name: "Taish Gaming",
          "@id": "https://www.taishgaming.com/#organization",
        },
        mainEntityOfPage: pageUrl,
        articleSection: "GTA VI World",
      },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <div className="bg-[#000713] text-white">
        <div className="container-site py-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/60"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/gta-6-world"
              className="transition-colors hover:text-white"
            >
              GTA VI World
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{category.title}</span>
          </nav>


          <header className="max-w-3xl">
            <p
              className="text-xs font-bold"
              style={{ color: accent }}
            >
              GTA VI World
            </p>
            <h1 className="mt-2">
              {category.title}
            </h1>
            {retail && (
              <p className="mt-2 text-sm text-white/60">
                Sources reviewed{" "}
                <time dateTime={retail.reviewedOn}>{formatArticleDate(retail.reviewedOn)}</time>
              </p>
            )}
          </header>

          {retail && (
            <>
              {intro}
              <section aria-labelledby="retail-locations" className="mt-8">
                <h2 id="retail-locations" className="text-white">
                  {retail.title}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {retail.entries.map((entry) => (
                    <WorldEntryCard key={entry.name} entry={entry} heading="h3" />
                  ))}
                </div>
              </section>
            </>
          )}

          {media ? (
            <div className="mt-6">
              <WorldMediaFigure
                path={`/gta-6-world/${category.slug}`}
                priority
              />
            </div>
          ) : (
            <figure className="mt-6 overflow-hidden rounded-xl border border-white/10">
              <SafeImage
                src={category.image}
                alt={category.imageAlt}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
          {!retail && intro}

          {category.table && (
            <section aria-labelledby="world-table" className="mt-10">
              <h2 id="world-table" className="text-white">{category.table.title}</h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-white/75">{category.table.intro}</p>
              <div role="region" aria-label={category.table.title} tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-white/10">
                <table role="table" className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-white">
                    <tr>{category.table.head.map((cell) => <td role="columnheader" key={cell} className="p-3 font-semibold">{cell}</td>)}</tr>
                  </thead>
                  <tbody className="text-white/75">
                    {category.table.rows.map(([first, ...rest]) => (
                      <tr key={first} className="border-t border-white/10 align-top">
                        <td role="rowheader" className="p-3 font-semibold text-white">{first}</td>
                        {rest.map((cell) => <td key={cell} className="p-3 leading-relaxed"><MapNames text={cell} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {category.places?.map((places, index) => places.chains
            ? <ChainTable key={places.title} id={`places-${index}`} {...places} minimum={places.chains} />
            : <PlaceDirectory key={places.title} id={`places-${index}`} {...places} />)}

          {category.entries.length > 0 && <div className="mt-6 flex flex-wrap gap-2" aria-label="Evidence key">
            {(Object.keys(TIER_STYLES) as EvidenceTier[]).map((tier) => (
              <span
                key={tier}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${TIER_STYLES[tier]}`}
              >
                {TIER_LABELS[tier]}
              </span>
            ))}
          </div>}

          {category.entries.length > 0 && (
            <section
              aria-label={retail ? undefined : `${category.title} entries`}
              aria-labelledby={retail ? "promotional-sightings" : undefined}
              className="mt-8"
            >
              {retail && (
                <h2 id="promotional-sightings" className="mb-4 text-white">
                  Also seen
                </h2>
              )}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {category.entries.map((entry) => (
                  <WorldEntryCard
                    key={entry.name}
                    entry={entry}
                    heading={retail ? "h3" : "h2"}
                  />
                ))}
              </div>
            </section>
          )}

          <section
            aria-label="What we could not confirm"
            className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5"
          >
            <h2 className="text-white">
              What we could not confirm
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-white/70">
              {category.notConfirmed.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          <section aria-label="Related pages" className="mt-8">
            <h2 className="text-white">
              Explore more
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {category.related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          <Link
            href="/gta-6-world"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to GTA VI World
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
