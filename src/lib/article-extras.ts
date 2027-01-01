import { namedPlaces, type Place } from "./place-directory";
import type { EvidenceEntry } from "./catalog-evidence";

const siteCount = new Map<string, number>();
for (const place of namedPlaces) siteCount.set(place.name, (siteCount.get(place.name) ?? 0) + 1);

// Only names with one site, and distinctive enough that a match in the text means this place.
// A region named in passing is not a place to go and find.
const NOT_A_STOP = new Set(["Mount Kalaga", "Coming Soon", "Lake Leonida", "Vice City River"]);
const findable = namedPlaces.filter((place) => !NOT_A_STOP.has(place.name) && siteCount.get(place.name) === 1 && place.name.length >= 9 && /\S\s+\S/.test(place.name));

const plain = (text: string) => text
  .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
  .replace(/\]\([^)]*\)/g, " ")
  .replace(/^\*?\*?Sources?\b.*$/gim, " ")
  .replace(/[*_`[\]]/g, "")
  .replace(/[‘’]/g, "'");

function position(text: string, name: string): number {
  const wanted = name.replace(/[‘’]/g, "'");
  let from = 0;
  for (;;) {
    const at = text.indexOf(wanted, from);
    if (at < 0) return -1;
    if (!/[\p{L}\p{N}]/u.test(text[at - 1] ?? " ") && !/[\p{L}\p{N}]/u.test(text[at + wanted.length] ?? " ")) return at;
    from = at + 1;
  }
}

/** Drops a match that sits inside a longer one, such as "Sherwin" in "Sherwin Boatworks". */
function firstMentions<T extends { name: string }>(text: string, items: readonly T[], limit: number): T[] {
  const body = plain(text);
  const found = items.map((item) => ({ item, at: position(body, item.name) })).filter(({ at }) => at >= 0);
  return found
    .filter(({ item, at }) => !found.some((other) => other.item !== item && other.item.name.length > item.name.length && other.at <= at && other.at + other.item.name.length >= at + item.name.length))
    .sort((a, b) => a.at - b.at)
    .slice(0, limit)
    .map(({ item }) => item);
}

export const placesInText = (text: string, limit = 8): Place[] => firstMentions(text, findable, limit);

export const entriesInText = (text: string, entries: readonly EvidenceEntry[], limit = 6): EvidenceEntry[] =>
  firstMentions(text, entries.filter((entry) => entry.name.length >= 8 && /\S\s+\S/.test(entry.name)), limit);
