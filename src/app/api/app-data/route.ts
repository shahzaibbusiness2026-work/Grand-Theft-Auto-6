import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import type { EvidenceEntry } from "@/lib/catalog-evidence";
import { applyCommunityOverrides } from "@/lib/community-map";
import { BLIP_GROUPS, mapBlips } from "@/lib/map-blips";
import { getPublicArticles } from "@/lib/services/articles";
import { getEvidenceCatalog } from "@/lib/services/evidence-catalog";
import { getMapMarkers } from "@/lib/services/map";

/**
 * Data feed for the Taish Gaming mobile app. It reads the same services as the
 * public pages, so admin edits and new deploys reach the app without a new APK.
 *
 * The app rejects a feed whose `schema` it does not know. Raise it only for a
 * change that older apps cannot read.
 */
export const dynamic = "force-dynamic";

const SCHEMA = 1;
const CACHE = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const SKIPPED_FIELDS = new Set(["GTA VI appearance", "Tracker", "Reported identification"]);
const round = (value: number) => Math.round(value * 1e6) / 1e6;

function appEntry(entry: EvidenceEntry) {
  const facts: Record<string, string> = {};
  for (const claim of entry.claims) {
    if (!SKIPPED_FIELDS.has(claim.field)) facts[claim.field] ??= claim.value;
  }
  const sources = new Set(entry.claims.map((claim) => new URL(claim.source).hostname.replace(/^www\./, "")));
  return { id: entry.slug, name: entry.name, category: entry.category, facts, sources: [...sources].sort() };
}

const byName = (a: { name: string }, b: { name: string }) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base" });

export async function GET(request: Request) {
  try {
    const [vehicles, weapons, markers, articles] = await Promise.all([
      getEvidenceCatalog("vehicles"),
      getEvidenceCatalog("weapons"),
      getMapMarkers(),
      // News is optional: the app keeps its current list when this is empty.
      getPublicArticles().catch(() => []),
    ]);

    const body = JSON.stringify({
      schema: SCHEMA,
      vehicles: vehicles.map(appEntry).sort(byName),
      weapons: weapons.map(appEntry).sort(byName),
      map: {
        groups: BLIP_GROUPS.map(({ id, label, color, defaultOn }) => ({ id, label, color, on: defaultOn })),
        pins: mapBlips(applyCommunityOverrides(markers), 1).map((pin) => [
          pin.id,
          pin.name,
          pin.area,
          pin.group.id,
          pin.subcategoryLabel,
          round(pin.x),
          round(pin.y),
          pin.nameUnconfirmed ? 1 : 0,
        ]),
      },
      news: articles
        .filter((article) => article.slug)
        .slice(0, 10)
        .map((article) => ({
          slug: article.slug,
          title: article.title,
          category: article.category || article.tag || "News",
          summary: article.excerpt,
          date: (article.publishedAt || "").slice(0, 10),
        })),
    });

    const etag = `"${createHash("sha256").update(body).digest("hex").slice(0, 32)}"`;
    const headers = { "Cache-Control": CACHE, ETag: etag };
    // Proxies may turn a strong ETag into a weak one (W/"...") when compressing.
    if (request.headers.get("if-none-match")?.replace(/^W\//, "") === etag) {
      return new NextResponse(null, { status: 304, headers });
    }
    return new NextResponse(body, {
      headers: { ...headers, "Content-Type": "application/json; charset=utf-8" },
    });
  } catch (error) {
    console.error("app-data feed failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Data is temporarily unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
