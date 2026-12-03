import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";

const identityFields = new Set([
  "GTA VI appearance", "Official name", "Editorial label", "Vehicle class", "Weapon class",
]);

export function hasVerifiedCatalogAppearance(entry: EvidenceEntry): boolean {
  return entry.claims.some((claim) => claim.field === "GTA VI appearance");
}

export function indexReady(entry: EvidenceEntry): boolean {
  return Boolean(entry.reviewedImage &&
    hasVerifiedCatalogAppearance(entry) &&
    entry.claims.some((claim) => !identityFields.has(claim.field)));
}

export function catalogEntryPath(kind: CatalogKind, entry: EvidenceEntry): string {
  return indexReady(entry) ? `/${kind}/${entry.slug}` : `/${kind}?q=${encodeURIComponent(entry.name)}`;
}
