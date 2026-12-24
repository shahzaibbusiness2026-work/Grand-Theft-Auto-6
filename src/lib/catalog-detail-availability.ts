import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";

const identityFields = new Set([
  "GTA VI appearance", "Official name", "Editorial label", "Vehicle class", "Weapon class",
]);

// An entry is public once a source documents it in GTA VI. Entries without an
// image matched to the exact item render a class icon instead of a photo.
export function isPublicCatalogEntry(entry: EvidenceEntry): boolean {
  return entry.claims.some((claim) => claim.field === "GTA VI appearance");
}

// A detail page is indexable with one sourced detail beyond identity when it has
// a reviewed image, or two when it is text-only, so thin pages stay out of search.
export function indexReady(entry: EvidenceEntry): boolean {
  // List summaries carry the answer, because their claims are left out.
  if (entry.summary) return entry.summary.hasDetail;
  if (!isPublicCatalogEntry(entry)) return false;
  const details = new Set(entry.claims.filter((claim) => !identityFields.has(claim.field)).map((claim) => claim.field)).size;
  return details >= (entry.reviewedImage ? 1 : 2);
}

// Fields that answer what players search a catalog item for: where it is, how
// to get it, or what it costs.
const searchIntentFields = new Set([
  "Observed location", "Spawn location", "Acquisition method", "Purchase locations",
  "Price shown", "Registration cost", "Scanned sell value",
]);

// Entries without those fields that already earned Search Console clicks by
// name (GSC, 23 Sep–21 Dec 2026). They stay indexed until the decision is
// reviewed against new data.
const provenSearchDemand = new Set([
  "vapid-dominator-65", "schyster-deviant", "crushed-velvet-double-t",
  "taci-ragno", "flipside-enduro", "status-rsx",
]);

// Search index gate (audit 21 Dec 2026). A detail page can exist (indexReady)
// without being worth a place in Google: ratings and seat counts alone repeat
// another database's table. Those pages stay live for the catalog and the
// comparison tools, but are noindex and left out of the sitemap until a
// location, acquisition method or price is sourced.
export function searchIndexable(entry: EvidenceEntry): boolean {
  if (!indexReady(entry)) return false;
  if (provenSearchDemand.has(entry.slug)) return true;
  return entry.claims.some((claim) => searchIntentFields.has(claim.field));
}

export function catalogEntryPath(kind: CatalogKind, entry: EvidenceEntry): string {
  return indexReady(entry) ? `/${kind}/${entry.slug}` : `/${kind}?q=${encodeURIComponent(entry.name)}`;
}
