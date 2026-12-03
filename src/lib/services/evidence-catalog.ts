import { cache } from "react";
import { getMergedVehicles, getMergedWeapons } from "./catalog";
import { canonicalCatalogSlug } from "@/lib/catalog-url-state";
import { hasVerifiedCatalogAppearance } from "@/lib/catalog-detail-availability";
import {
  publicCatalogEntry,
  type CatalogKind,
  type EvidenceEntry,
} from "@/lib/catalog-evidence";
// Only entries with reviewed GTA VI appearance evidence reach public views.
export const getEvidenceCatalog = cache(
  async (kind: CatalogKind): Promise<EvidenceEntry[]> => {
    const rows =
      kind === "vehicles"
        ? await getMergedVehicles()
        : await getMergedWeapons();
    const seen = new Set<string>();
    const directSlugs = new Set(rows.map((row) => row.slug || row.id));
    return rows
      .filter((row) => {
        const requested = row.slug || row.id;
        const slug = canonicalCatalogSlug(kind, requested);
        if (requested !== slug && directSlugs.has(slug)) return false;
        if (seen.has(slug)) return false;
        seen.add(slug);
        return true;
      })
      .map((row) => publicCatalogEntry(kind, row))
      .filter(hasVerifiedCatalogAppearance);
  },
);
