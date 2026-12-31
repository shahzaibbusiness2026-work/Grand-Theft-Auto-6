import { SiteShell } from "@/components/shells";
import { ComparisonHeader } from "@/components/catalog-page-header";
import { EvidenceCatalog } from "@/components/evidence-catalog";
import { getEvidenceCatalog } from "@/lib/services/evidence-catalog";
import { catalogComparisonMetadata } from "@/lib/catalog-metadata";
import {
  COMPARE_PAGE_SIZE,
  catalogSearchParams,
  readCatalogState,
  type CatalogSearchParams,
} from "@/lib/catalog-url-state";
import { catalogListEntry } from "@/lib/catalog-list-entry";
import { selectionFromParams } from "@/lib/catalog-selection";

type PageProps = { searchParams: Promise<CatalogSearchParams> };

export async function generateMetadata({ searchParams }: PageProps) {
  return catalogComparisonMetadata("weapons", catalogSearchParams(await searchParams));
}

export default async function ComparisonPage({ searchParams }: PageProps) {
  const params = catalogSearchParams(await searchParams);
  const entries = await getEvidenceCatalog("weapons");
  const selection = selectionFromParams(params, "weapons", entries);
  return (
    <SiteShell>
      <ComparisonHeader kind="weapons" />
      <EvidenceCatalog
        kind="weapons"
        entries={entries.map((entry) => catalogListEntry("weapons", entry))}
        compare
        initialState={readCatalogState(params, entries, COMPARE_PAGE_SIZE, "weapons")}
        initialSelection={selection}
        initialDetails={entries.filter((entry) => selection.includes(entry.id))}
      />
    </SiteShell>
  );
}
