import { cache } from "react";
import { getMergedVehicles, getMergedWeapons } from "./catalog";
import { isPublicCatalogEntry } from "@/lib/catalog-detail-availability";
import {
  publicCatalogEntry,
  type CatalogKind,
  type EvidenceEntry,
} from "@/lib/catalog-evidence";
// Every public catalog and comparison entry is documented in GTA VI by a source.
// Entries without a matched image render a class icon.
export const getEvidenceCatalog = cache(
  async (kind: CatalogKind): Promise<EvidenceEntry[]> => {
    const rows =
      kind === "vehicles"
        ? await getMergedVehicles()
        : await getMergedWeapons();
    const candidates = rows.map((row) => ({
      originalSlug: row.slug || row.id,
      entry: publicCatalogEntry(kind, row),
    })).filter(({ entry }) => isPublicCatalogEntry(entry));
    const directSlugs = new Set(candidates.map(({ originalSlug }) => originalSlug));
    const seen = new Set<string>();
    return candidates
      .filter(({ originalSlug, entry }) => {
        if (originalSlug !== entry.slug && directSlugs.has(entry.slug)) return false;
        if (seen.has(entry.slug)) return false;
        seen.add(entry.slug);
        return true;
      })
      .map(({ entry }) => entry);
  },
);
