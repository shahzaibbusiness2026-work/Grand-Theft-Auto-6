import { cache } from "react";
import { getMergedVehicles, getMergedWeapons } from "./catalog";
import { createPublicClient } from "@/lib/supabase/public";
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

/**
 * Call before answering 404. The catalog falls back to the bundled entries when
 * the database is down, so an entry that exists only in the database would look
 * deleted, and that 404 would be cached. Throwing keeps the last good page.
 */
export async function assertCatalogReadable(kind: CatalogKind) {
  const { error } = await createPublicClient().from(kind).select("id").limit(1);
  if (error) throw new Error(`Catalog data unavailable: ${error.message}`);
}
