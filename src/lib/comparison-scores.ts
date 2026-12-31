import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";
import { claimFor, comparisonGroups } from "./comparison-fields";
import { ratingOf } from "./catalog-summary";

/** Only repeat the name in the column heading; both stay in the sources list. */
const NAME_FIELDS = new Set(["GTA VI appearance", "Official name"]);
const GET_FIELDS = [
  "Price shown", "Price", "Registration cost", "Scanned sell value", "Resale price",
  "Purchase locations", "Purchase location", "Acquisition method", "Availability",
  "Observed location", "Mission location", "Spawn location", "Spawn locations", "Locations", "Access", "Security", "Unlock",
];

const FACT_LABELS: Record<string, string> = {
  "Price shown": "Price",
  "Scanned sell value": "Sell value",
  "Purchase locations": "Where to buy",
  "Purchase location": "Where to buy",
  "Acquisition method": "How to get it",
  "Observed location": "Where it was found",
  "Magazine size": "Magazine",
  Seating: "Seats",
};

export type ScoreRow = { field: string; label: string; scores: (number | null)[]; leader: number | null };
export type FactRow = { field: string; label: string; values: (string | null)[]; long: boolean };

export function scoreLabel(field: string) {
  const label = field.replace(/ rating\b/, "");
  return label === "Asphalt handling" ? "Road handling" : label;
}

function list(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Splits the picks into scores out of 10, plain facts, and fields no source covers. */
export function comparisonRows(kind: CatalogKind, entries: EvidenceEntry[]) {
  const scores: ScoreRow[] = [];
  const get: FactRow[] = [];
  const specs: FactRow[] = [];
  const unconfirmed: string[] = [];
  const fields = [...new Set(comparisonGroups(kind, entries).flatMap((g) => g.fields))];
  for (const field of fields) {
    if (NAME_FIELDS.has(field)) continue;
    const values = entries.map((e) => claimFor(e, field)?.value?.trim() || null);
    if (!values.some(Boolean)) {
      unconfirmed.push(field);
      continue;
    }
    const numbers = entries.map((e) => ratingOf(e, field));
    // Every value present must be a score, or a worded one would be lost.
    if (values.every((value, i) => value === null || numbers[i] !== null)) {
      const known = numbers.filter((n): n is number => n !== null);
      const best = Math.max(...known);
      const alone = known.length > 1 && known.filter((n) => n === best).length === 1;
      scores.push({ field, label: scoreLabel(field), scores: numbers, leader: alone ? numbers.indexOf(best) : null });
      continue;
    }
    const row = { field, label: FACT_LABELS[field] ?? field, values, long: values.some((v) => (v?.length ?? 0) > 44) };
    (GET_FIELDS.includes(field) ? get : specs).push(row);
  }
  get.sort((a, b) => GET_FIELDS.indexOf(a.field) - GET_FIELDS.indexOf(b.field));
  return { scores, get, specs, unconfirmed };
}

/** One plain sentence per pick that leads something. Never names an overall winner. */
export function comparisonVerdict(entries: EvidenceEntry[], scores: ScoreRow[]): string[] {
  if (entries.length < 2) return [];
  const word = entries.length === 2 ? "higher" : "highest";
  const lines = entries.flatMap((entry, i) => {
    const led = scores.filter((row) => row.leader === i).map((row) => row.label.toLowerCase());
    return led.length ? [`${entry.name} scores ${word} for ${list(led)}.`] : [];
  });
  const tied = scores.filter(
    (row) => row.leader === null && row.scores.every((n) => n !== null && n === row.scores[0]),
  );
  if (tied.length) lines.push(`${entries.length === 2 ? "Both" : "All"} score the same for ${list(tied.map((row) => row.label.toLowerCase()))}.`);
  return lines;
}

/** Ready-made pairs for the empty page: the two top-scoring, pictured entries of a class. */
export function suggestedPairs(
  kind: CatalogKind,
  entries: EvidenceEntry[],
  hasImage: (entry: EvidenceEntry) => boolean,
  limit = 4,
): [EvidenceEntry, EvidenceEntry][] {
  const stat = kind === "vehicles" ? "Speed rating" : "Damage";
  const value = (e: EvidenceEntry) => e.summary?.stats[stat] ?? ratingOf(e, stat) ?? -1;
  const classes = new Map<string, EvidenceEntry[]>();
  for (const e of entries)
    if (value(e) >= 0 && hasImage(e)) classes.set(e.category, [...(classes.get(e.category) ?? []), e]);
  return [...classes.values()]
    .filter((group) => group.length > 1)
    .sort((a, b) => b.length - a.length)
    .slice(0, limit)
    .map((group) => {
      const [a, ...rest] = group.sort((x, y) => value(y) - value(x) || x.name.localeCompare(y.name));
      // Skip re-skins of the same gun: a pair with equal scores shows nothing.
      return [a, rest.find((e) => value(e) < value(a)) ?? rest[0]];
    });
}
