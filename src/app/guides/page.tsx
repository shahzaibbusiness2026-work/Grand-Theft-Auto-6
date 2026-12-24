import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { GuidesClient } from "./guides-client";
import { getPublicGuideSummaries } from "@/lib/services/guides";
import { serializeJsonLd } from "@/lib/utils";
import { itemListJsonLd } from "@/lib/page-metadata";

export const revalidate = 300;

const title = "GTA 6 Guides: Walkthroughs & Controls";
const description = "Find GTA 6 guides for PS5 and Xbox controls, your first session, weapon and vehicle pickups, the Leonida map and 100% completion.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", url: "/guides",
    title,
    description,
    images: [{ url: "/img/taish-coastal-skyline.jpg", alt: "Taish Gaming coastal skyline illustration" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/img/taish-coastal-skyline.jpg"],
    title,
    description,
  },
};

export default async function GuidesPage() {
  // Summaries only: the guide text stays on each guide's own page. A database
  // failure throws, so the last good copy of this page keeps being served.
  const guides = await getPublicGuideSummaries();

  return (
    <AppShell>
      {guides.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              itemListJsonLd(
                "GTA 6 Guides",
                "Source-linked GTA 6 guides from Taish Gaming.",
                guides
                  .filter((g) => g.slug)
                  .map((g) => ({
                    name: g.title,
                    url: `https://www.taishgaming.com/guides/${g.slug}`,
                  })),
              ),
            ),
          }}
        />
      )}
      <GuidesClient guides={guides} />
    </AppShell>
  );
}
