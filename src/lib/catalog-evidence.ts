/**
 * Only reviewed, field-specific evidence can publish a GTA VI claim.
 * Editorial catalog data and values carried forward from older GTA games are
 * never proof. Add records to catalog-evidence.json after reviewing a source.
 */
import records from "./catalog-evidence.json";
import { canonicalCatalogSlug } from "./catalog-url-state";
import { reviewedCatalogImage, type ReviewedCatalogImage } from "./catalog-image-evidence";
export { indexReady, searchIndexable } from "./catalog-detail-availability";
export type CatalogKind = "vehicles" | "weapons";
export interface EvidenceClaim {
  kind: CatalogKind;
  id: string;
  field: string;
  value: string;
  source: string;
  locator: string;
  reviewedAt: string;
  reviewer: string;
}
export interface EvidenceEntry {
  id: string;
  slug: string;
  name: string;
  category: string;
  img: string;
  reviewedImage?: ReviewedCatalogImage;
  claims: EvidenceClaim[];
  /** Set only on list summaries (catalogListEntry), whose claims are dropped. */
  summary?: { hasDetail: boolean; stats: Record<string, number> };
}

const evidenceRows = records as EvidenceClaim[];
const claimsByRecord: Record<CatalogKind, Map<string, number[]>> = {
  vehicles: new Map(),
  weapons: new Map(),
};
evidenceRows.forEach((claim, index) => {
  const claimsById = claimsByRecord[claim.kind];
  if (!claimsById) return;
  const positions = claimsById.get(claim.id);
  if (positions) positions.push(index);
  else claimsById.set(claim.id, [index]);
});

export function validClaim(c: EvidenceClaim): boolean {
  try {
    const url = new URL(c.source);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !!c.id?.trim() &&
      !!c.field?.trim() &&
      !!c.value?.trim() &&
      !!c.locator?.trim() &&
      !!c.reviewer?.trim() &&
      Number.isFinite(Date.parse(c.reviewedAt)) &&
      Date.parse(c.reviewedAt) <= Date.now()
    );
  } catch {
    return false;
  }
}
export function claimsFor(kind: CatalogKind, id: string, slug = id): EvidenceClaim[] {
  const claimsById = claimsByRecord[kind];
  const ids = claimsById.get(id) ?? [];
  const slugIds = slug === id ? [] : claimsById.get(slug) ?? [];
  // Alias and record IDs can have interleaved field evidence in the source file.
  const candidates = ids.length && slugIds.length ? [...ids, ...slugIds].sort((a, b) => a - b) : ids.length ? ids : slugIds;
  const claims = candidates.map((position) => evidenceRows[position]).filter(
    (claim) => validClaim(claim) && !/\bREPORTED\b/.test(claim.locator),
  );
  const fieldsById = new Set(claims.filter((claim) => claim.id === id).map((claim) => claim.field));
  return claims.filter((claim) => claim.id === id || !fieldsById.has(claim.field));
}

export function publicCatalogEntry(
  kind: CatalogKind,
  row: { id: string; slug?: string; name: string; klass: string; img?: string },
): EvidenceEntry {
  const slug = canonicalCatalogSlug(kind, row.slug || row.id);
  const reviewedImage = reviewedCatalogImage(kind, slug);
  const claims = claimsFor(kind, row.id, slug);
  const name =
    claims.find((claim) => claim.field === "Official name")?.value ??
    claims.find((claim) => claim.field === "Editorial label")?.value ??
    row.name;
  const classField = kind === "vehicles" ? "Vehicle class" : "Weapon class";
  const category = claims.find((claim) => claim.field === classField)?.value ?? row.klass;
  return {
    id: row.id,
    slug,
    name,
    category: editorialCategory(category),
    img: reviewedImage?.src || "",
    reviewedImage,
    claims: claims.filter((claim) => claim.field !== "Editorial label"),
  };
}
export function editorialCategory(value: string): string {
  const aliases: Record<string, string> = {
    boats: "Boat",
    boat: "Boat",
    motorcycles: "Motorcycle",
    motorcycle: "Motorcycle",
    super: "Super Car",
    "super car": "Super Car",
    sports: "Sports Car",
    "sports car": "Sports Car",
    planes: "Plane",
    helicopters: "Helicopter",
    "assault rifles": "Assault Rifle",
    pistols: "Pistol",
    shotguns: "Shotgun",
    smgs: "SMG",
    muscle: "Muscle Car",
    // One shelf per kind of weapon. The shop's exact wording ("Service Pistol")
    // stays on the weapon's page as its Weapon class.
    "compact pistol": "Pistol",
    "heavy pistol": "Pistol",
    "military pistol": "Pistol",
    "service pistol": "Pistol",
    "magnum revolver": "Revolver",
    "machine pistol": "SMG",
    "micro smg": "SMG",
    "tactical smg": "SMG",
    "carbine rifle": "Assault Rifle",
    "tactical rifle": "Assault Rifle",
    "hunting sniper rifle": "Sniper Rifle",
    "sporting sniper rifle": "Sniper Rifle",
    "pump action shotgun": "Shotgun",
    "stubby shotgun": "Shotgun",
    "unarmed combat": "Melee",
  };
  const trimmed = value.trim();
  return aliases[trimmed.toLowerCase()] || trimmed || "Uncategorized";
}
