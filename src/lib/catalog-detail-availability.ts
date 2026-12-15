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
  if (!isPublicCatalogEntry(entry)) return false;
  const details = new Set(entry.claims.filter((claim) => !identityFields.has(claim.field)).map((claim) => claim.field)).size;
  return details >= (entry.reviewedImage ? 1 : 2);
}

export function catalogEntryPath(kind: CatalogKind, entry: EvidenceEntry): string {
  return indexReady(entry) ? `/${kind}/${entry.slug}` : `/${kind}?q=${encodeURIComponent(entry.name)}`;
}
