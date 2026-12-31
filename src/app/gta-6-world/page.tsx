import type { Metadata } from "next";
import { SiteShell } from "@/components/shells";
import { SafeImage } from "@/components/safe-image";
import { WorldHubSections } from "./world-hub-client";
import Link from "next/link";
import { WORLD_SECTIONS } from "@/lib/gta-world";
import {
  getWorldMedia,
  mediaSourceLabel,
  mediaWatchUrl,
  worldImageSchema,
} from "@/lib/world-media";
import { serializeJsonLd } from "@/lib/utils";

const hubImage = getWorldMedia("/gta-6-world/hotels-motels")!;

export const metadata: Metadata = {
  openGraph: { type: "website",
    url: "/gta-6-world",
    images: [
      {
        url: hubImage.src,
        alt: hubImage.alt,
        width: hubImage.width,
        height: hubImage.height,
      },
    ],
  },
  twitter: { card: "summary_large_image", images: [hubImage.src] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  title: "GTA 6 World: Wildlife, Radio & City Life",
  description:
    "Explore the world of GTA 6: wildlife, regions, media, city life, activities and discoveries across Leonida. Source-backed guides and fan analysis.",
  alternates: { canonical: "/gta-6-world" },
};

export default function GTAWorldHubPage() {
  const pageUrl = "https://www.taishgaming.com/gta-6-world";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        name: "GTA 6 World",
        primaryImageOfPage: { "@id": pageUrl + "#primaryimage" },
        mainEntity: { "@id": pageUrl + "#sections" },
      },
      worldImageSchema(hubImage, pageUrl),
      {
        "@type": "ItemList",
        "@id": pageUrl + "#sections",
        itemListElement: WORLD_SECTIONS.flatMap((s) => s.cards).map(
          (card, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: card.title,
            url: "https://www.taishgaming.com" + card.href,
          }),
        ),
      },
    ],
  };
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
      />
      <div className="bg-[#000713] text-white">
        {/* Hero: live text over artwork, never a flattened screenshot. */}
        <div className="relative min-h-[252px] overflow-hidden">
          <SafeImage
            src={hubImage.src}
            alt={hubImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#000713] via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="container-site relative flex min-h-[252px] flex-col justify-center py-10">
            <h1>The world of GTA 6</h1>
            <p className="mt-3 max-w-xl text-base text-white/85">
              Wildlife, radio, food, hotels, gangs and what there is to do across Leonida.
            </p>
          </div>
        </div>

        <div className="container-site py-8">
          <WorldHubSections />
          <details
            id="image-sources"
            className="rounded-xl border border-white/20 bg-white/5 p-4"
          >
            <summary className="min-h-11 cursor-pointer text-sm font-bold">
              Picture credits
            </summary>
            <ul className="mt-3 grid gap-3 text-xs text-white/80 sm:grid-cols-2">
              {WORLD_SECTIONS.flatMap((section) => section.cards).map(
                (card) => {
                  const media = getWorldMedia(card.href);
                  return media ? (
                    <li key={card.href}>
                      <a
                        className="inline-flex min-h-11 items-center underline"
                        href={mediaWatchUrl(media)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {card.title}: {mediaSourceLabel(media)}
                      </a>
                      <p>
                        {media.note}
                      </p>
                    </li>
                  ) : null;
                },
              )}
            </ul>
            <a
              href="/img/world-evidence/sources.json"
              className="mt-4 inline-flex min-h-11 items-center text-xs underline"
            >
              Download the full source list
            </a>
          </details>
          <p className="mt-8 text-sm leading-relaxed text-white/70">
            See also the{" "}
            <Link href="/regions" className="underline text-white">
              Leonida destination guides
            </Link>{" "}
            or the{" "}
            <Link href="/map" className="underline text-white">
              interactive GTA 6 map
            </Link>
            . Use the in-game map for an exact entrance.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
