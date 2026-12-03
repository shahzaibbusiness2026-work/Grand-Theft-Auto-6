import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";

const identityFields = new Set([
  "GTA VI appearance", "Official name", "Editorial label", "Vehicle class", "Weapon class",
]);

export function isPublicCatalogEntry(entry: EvidenceEntry): boolean {
  return Boolean(entry.reviewedImage && entry.claims.some((claim) => claim.field === "GTA VI appearance"));
}

export function indexReady(entry: EvidenceEntry): boolean {
  return isPublicCatalogEntry(entry) && entry.claims.some((claim) => !identityFields.has(claim.field));
}

export function catalogEntryPath(kind: CatalogKind, entry: EvidenceEntry): string {
  return indexReady(entry) ? `/${kind}/${entry.slug}` : `/${kind}?q=${encodeURIComponent(entry.name)}`;
}
