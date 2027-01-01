import Link from "next/link";
import { entriesInText, placesInText } from "@/lib/article-extras";
import { catalogEntryPath } from "@/lib/catalog-detail-availability";
import type { CatalogKind, EvidenceEntry } from "@/lib/catalog-evidence";
import { placeHref } from "@/lib/place-directory";
import { getEvidenceCatalog } from "@/lib/services/evidence-catalog";

const fact = (entry: EvidenceEntry, ...fields: string[]) => {
  const claim = fields.map((field) => entry.claims.find((row) => row.field === field)).find(Boolean);
  return claim ? String(claim.value) : undefined;
};
const short = (text: string, limit = 110) => {
  const first = text.split(/(?<=[.;])(?<!\b(?:Mr|Mrs|Dr|St|No|vs)\.)\s/)[0];
  return first.length <= limit ? first.replace(/[.;]$/, "") : `${first.slice(0, limit).replace(/\s+\S*$/, "")}…`;
};

/** What the article mentions, from our own map and catalog: pins for its places, facts for its cars and guns. */
export async function ArticleExtras({ text }: { text: string }) {
  const places = placesInText(text);
  // The article must still open if the catalog cannot be read.
  const catalog = async (kind: CatalogKind) =>
    entriesInText(text, await getEvidenceCatalog(kind).catch(() => [])).map((entry) => ({ kind, entry }));
  const items = [...await catalog("weapons"), ...await catalog("vehicles")]
    .map(({ kind, entry }) => ({
      href: catalogEntryPath(kind, entry),
      name: entry.name,
      price: fact(entry, "Price shown", "Registration cost"),
      where: fact(entry, "Acquisition method", "Observed location", "Spawn location", "Purchase locations"),
    }))
    .filter((item) => item.price || item.where)
    .slice(0, 8);
  if (!places.length && !items.length) return null;
  return (
    <section aria-labelledby="from-our-data" className="mt-10 rounded-xl border border-border bg-card p-5">
      <h2 id="from-our-data">{places.length ? "Find it on the map" : "Cars and weapons in this article"}</h2>
      {places.length > 0 && (
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {places.map((place) => (
            <li key={place.id} className="border-t border-border py-2.5 text-sm text-muted-foreground">
              <Link href={placeHref(place)} prefetch={false} className="font-semibold text-accent underline underline-offset-4">{place.name}</Link>
              <span className="block">{[place.label === "Named building or place" ? "" : place.label, place.town].filter(Boolean).join(", ")}</span>
            </li>
          ))}
        </ul>
      )}
      {items.length > 0 && (
        <>
          {places.length > 0 && <h3 className="mt-6">Cars and weapons in this article</h3>}
          <ul className="mt-3">
            {items.map((item) => (
              <li key={item.href} className="border-t border-border py-2.5 text-sm text-muted-foreground">
                <Link href={item.href} prefetch={false} className="font-semibold text-accent underline underline-offset-4">{item.name}</Link>
                {item.price && <span className="font-semibold text-foreground"> {short(item.price, 60)}</span>}
                {item.where && <span className="block">{short(item.where)}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
