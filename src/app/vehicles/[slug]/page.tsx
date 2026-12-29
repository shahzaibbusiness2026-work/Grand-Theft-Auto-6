import { catalogDetailMetadata } from "@/lib/catalog-metadata";
import { canonicalCatalogSlug, matchingCatalogEntries } from "@/lib/catalog-url-state";
import { notFound, permanentRedirect } from "next/navigation";
import { SiteShell } from "@/components/shells";
import { VehicleDetail } from "@/components/vehicle-detail";
import { assertCatalogReadable, getEvidenceCatalog } from "@/lib/services/evidence-catalog";
import { catalogEntryPath, indexReady } from "@/lib/catalog-detail-availability";
export const revalidate = 3600;
// An explicit runtime path list enables ISR for newly published CMS slugs.
export function generateStaticParams() {
  return [];
}
async function resolve(slug: string) {
  const canonicalSlug = canonicalCatalogSlug("vehicles", slug);
  const entry = (await getEvidenceCatalog("vehicles")).find(
    (e) =>
      e.slug === canonicalSlug ||
      e.id === slug ||
      e.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug,
  );
  if (!entry) await assertCatalogReadable("vehicles");
  return entry;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const e = await resolve((await params).slug);
  if (!e) notFound();
  return catalogDetailMetadata("vehicles", e);
}
export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await resolve(slug);
  if (!entry) notFound();
  if (slug !== entry.slug || !indexReady(entry)) permanentRedirect(catalogEntryPath("vehicles", entry));
  const sorted = matchingCatalogEntries((await getEvidenceCatalog("vehicles")).filter(indexReady), {
    q: "",
    category: "",
    tab: "",
    sort: "name",
  });
  const index = sorted.findIndex((e) => e.slug === entry.slug);
  const prev = index > 0 ? sorted[index - 1] : null;
  const next =
    index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null;
  return (
    <SiteShell>
      <VehicleDetail
        entry={entry}
        peers={sorted}
        prev={prev ? { name: prev.name, slug: prev.slug } : null}
        next={next ? { name: next.name, slug: next.slug } : null}
      />
    </SiteShell>
  );
}
