import { indexReady } from "./catalog-detail-availability";
import { CATALOG_TABS, statClaimValue } from "./catalog-url-state";
import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";

/**
 * What a catalog card, filter or picker needs, without the evidence text.
 *
 * Every list page used to embed each entry's sources, locators and reviewer
 * notes: about 1.3 MB of HTML on /vehicles and every /compare/vehicles URL
 * (Bing "HTML size is too long", 24 Dec 2026). The comparison table loads full
 * entries for the picked items only.
 *
 * `keepUnlinkedClaims` keeps the evidence of entries that have no page of their
 * own, because the listing card is the only place it is shown.
 */
export function catalogListEntry(
  kind: CatalogKind,
  entry: EvidenceEntry,
  keepUnlinkedClaims = false,
): EvidenceEntry {
  const hasDetail = indexReady(entry);
  const stats: Record<string, number> = {};
  for (const { stat } of CATALOG_TABS[kind]) {
    const value = stat ? statClaimValue(entry, stat) : null;
    if (stat && value !== null) stats[stat] = value;
  }
  return {
    ...entry,
    claims: keepUnlinkedClaims && !hasDetail ? entry.claims : [],
    summary: { hasDetail, stats },
  };
}
