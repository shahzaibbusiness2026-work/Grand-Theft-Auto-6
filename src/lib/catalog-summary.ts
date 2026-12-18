import type { CatalogKind, EvidenceEntry } from "./catalog-evidence";

/**
 * Plain-language summary for a catalog detail page, built only from the
 * entry's own reviewed claims plus rankings against other published entries
 * in the same category. Nothing is estimated or borrowed from GTA V: a field
 * with no reviewed claim is simply left out.
 */

const RATING_FIELDS: Record<CatalogKind, string[]> = {
  vehicles: [
    "Speed rating",
    "Acceleration rating",
    "Asphalt handling rating",
    "Off-road handling rating",
    "Strength rating",
  ],
  weapons: ["Damage", "Accuracy", "Handling", "Range"],
};

const RATING_LABELS: Record<string, string> = {
  "Speed rating": "speed",
  "Acceleration rating": "acceleration",
  "Asphalt handling rating": "road handling",
  "Off-road handling rating": "off-road handling",
  "Strength rating": "strength",
  Damage: "damage",
  Accuracy: "accuracy",
  Handling: "handling",
  Range: "range",
};

// Facts shown in "At a glance", in reading order, with the label used there.
const GLANCE_FIELDS: Record<CatalogKind, [string, string][]> = {
  vehicles: [
    ["Vehicle type", "Type"],
    ["Seating", "Seats"],
    ["Drivetrain", "Drivetrain"],
    ["Acquisition method", "How to get it"],
    ["Observed location", "Where it was found"],
    ["Spawn location", "Spawn location"],
    ["Registration cost", "Registration cost"],
    ["Scanned sell value", "Sell value"],
    ["Price shown", "Price"],
    ["Access", "Access"],
    ["Security", "Security"],
    ["Mod specialist", "Mod shop"],
  ],
  weapons: [
    ["Weapon class", "Class"],
    ["Price shown", "Price"],
    ["Purchase locations", "Where to buy"],
    ["Acquisition method", "How to get it"],
    ["Observed location", "Where it was found"],
    ["Magazine size", "Magazine"],
    ["Caliber", "Caliber"],
    ["Fire mode", "Fire mode"],
    ["Ammo type", "Ammo"],
  ],
};

export interface CatalogSummary {
  lead: string;
  glance: { label: string; value: string }[];
  ranks: string[];
}

function claimValue(entry: EvidenceEntry, field: string): string | undefined {
  return entry.claims.find((claim) => claim.field === field)?.value?.trim() || undefined;
}

export function ratingOf(entry: EvidenceEntry, field: string): number | null {
  const match = claimValue(entry, field)?.match(/^(\d+(?:\.\d+)?)\s*\/\s*10\b/);
  return match ? Number(match[1]) : null;
}

function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function formatRating(n: number): string {
  return Number.isInteger(n) ? n.toFixed(1) : String(n);
}

// "Shotgun" -> "shotguns", "SMG" -> "SMGs", "Off-Road" -> "off-road vehicles".
export function pluralCategory(category: string, noun: string): string {
  if (/^(off-road|commercial|industrial|emergency|military|melee|explosive|throwable|special)$/i.test(category))
    return `${category.toLowerCase()} ${noun}s`;
  if (/^[A-Z0-9]+$/.test(category)) return `${category}s`;
  const lower = category.toLowerCase();
  return /(s|x|ch|sh)$/.test(lower) ? `${lower}es` : `${lower}s`;
}

export function catalogSummary(
  kind: CatalogKind,
  entry: EvidenceEntry,
  peers: EvidenceEntry[],
): CatalogSummary {
  const noun = kind === "vehicles" ? "vehicle" : "weapon";
  const category = entry.category?.trim();
  const ratings = RATING_FIELDS[kind]
    .map((field) => ({ field, value: ratingOf(entry, field) }))
    .filter((r): r is { field: string; value: number } => r.value !== null);

  const sentences: string[] = [
    category
      ? `${entry.name} is listed under ${category} in our GTA 6 ${noun} catalog.`
      : `${entry.name} is a GTA 6 ${noun} in our catalog.`,
  ];
  if (ratings.length) {
    sentences.push(
      `Its in-game menu ratings are ${listJoin(
        ratings.map((r) => `${formatRating(r.value)}/10 for ${RATING_LABELS[r.field]}`),
      )}.`,
    );
  }

  // Rank each rating against published entries in the same category.
  const group = peers.filter(
    (peer) => peer.slug !== entry.slug && (!category || peer.category === category),
  );
  const ranks: string[] = [];
  const groupLabel = category ? pluralCategory(category, noun) : `${noun}s`;
  for (const { field, value } of ratings) {
    const others = group
      .map((peer) => ratingOf(peer, field))
      .filter((n): n is number => n !== null);
    if (others.length < 2) continue;
    const total = others.length + 1;
    const rank = others.filter((n) => n > value).length + 1;
    const tied = others.some((n) => n === value);
    const label = RATING_LABELS[field];
    const lowest = others.every((n) => n > value);
    ranks.push(
      rank === 1
        ? `${tied ? "Joint highest" : "Highest"} ${label} of the ${total} ${groupLabel} with a reviewed rating.`
        : lowest
          ? `Lowest ${label} of the ${total} ${groupLabel} with a reviewed rating.`
          : `${ordinal(rank)}${tied ? " (tied)" : ""} for ${label} out of ${total} ${groupLabel} with a reviewed rating.`,
    );
  }

  const glance = GLANCE_FIELDS[kind]
    .map(([field, label]) => ({ label, value: claimValue(entry, field) }))
    .filter((row): row is { label: string; value: string } => Boolean(row.value));

  return { lead: sentences.join(" "), glance, ranks };
}

export interface RatingRow {
  field: string;
  label: string;
  value: number;
  /** 1-based position in the category, or null with fewer than 3 rated peers. */
  rank: number | null;
  total: number;
  tied: boolean;
  lowest: boolean;
}

/** Menu ratings with their standing in the entry's category, for stat bars. */
export function ratingRows(
  kind: CatalogKind,
  entry: EvidenceEntry,
  peers: EvidenceEntry[],
): RatingRow[] {
  const category = entry.category?.trim();
  const group = peers.filter(
    (peer) => peer.slug !== entry.slug && (!category || peer.category === category),
  );
  return RATING_FIELDS[kind]
    .map((field) => ({ field, value: ratingOf(entry, field) }))
    .filter((r): r is { field: string; value: number } => r.value !== null)
    .map(({ field, value }) => {
      const others = group.map((peer) => ratingOf(peer, field)).filter((n): n is number => n !== null);
      const label = RATING_LABELS[field][0].toUpperCase() + RATING_LABELS[field].slice(1);
      if (others.length < 2) return { field, label, value, rank: null, total: others.length + 1, tied: false, lowest: false };
      return {
        field,
        label,
        value,
        rank: others.filter((n) => n > value).length + 1,
        total: others.length + 1,
        tied: others.some((n) => n === value),
        lowest: others.every((n) => n >= value) && others.some((n) => n > value),
      };
    });
}

/** "3rd of 12" style standing, or "" when there aren't enough rated peers. */
export function standing(row: RatingRow): string {
  if (row.rank === null) return "";
  if (row.rank === 1) return `${row.tied ? "Joint best" : "Best"} of ${row.total}`;
  if (row.lowest) return `${row.tied ? "Joint lowest" : "Lowest"} of ${row.total}`;
  return `${row.tied ? "Joint " : ""}${ordinal(row.rank)} of ${row.total}`;
}

export interface SimilarEntry {
  entry: EvidenceEntry;
  /** Up to two shared ratings, for a one-line comparison. */
  shared: { label: string; mine: number; theirs: number }[];
}

/**
 * The closest published entries in the same category, by the menu ratings
 * both entries have reviewed values for. Entries need at least three shared
 * ratings to be compared, so a page with no stats gets no suggestions rather
 * than a guess. Ties break by name, so the list is stable between builds.
 */
export function similarEntries(
  kind: CatalogKind,
  entry: EvidenceEntry,
  peers: EvidenceEntry[],
  limit = 4,
): SimilarEntry[] {
  const category = entry.category?.trim();
  if (!category) return [];
  const fields = RATING_FIELDS[kind].filter((field) => ratingOf(entry, field) !== null);
  if (fields.length < 3) return [];
  return peers
    .filter((peer) => peer.slug !== entry.slug && peer.category === category)
    .map((peer) => {
      const pairs = fields
        .map((field) => ({ field, mine: ratingOf(entry, field)!, theirs: ratingOf(peer, field) }))
        .filter((p): p is { field: string; mine: number; theirs: number } => p.theirs !== null);
      const distance = pairs.length
        ? Math.sqrt(pairs.reduce((sum, p) => sum + (p.mine - p.theirs) ** 2, 0) / pairs.length)
        : Infinity;
      return { peer, pairs, distance };
    })
    .filter((row) => row.pairs.length >= 3)
    .sort((a, b) => a.distance - b.distance || a.peer.name.localeCompare(b.peer.name))
    .slice(0, limit)
    .map((row) => ({
      entry: row.peer,
      shared: row.pairs.slice(0, 2).map((p) => ({ label: RATING_LABELS[p.field], mine: p.mine, theirs: p.theirs })),
    }));
}

const KEY_FACTS: Record<CatalogKind, { label: string; fields: string[] }[]> = {
  vehicles: [
    { label: "where to find it or how to get it", fields: ["Acquisition method", "Observed location", "Spawn location"] },
    { label: "its price or registration cost", fields: ["Registration cost", "Price shown", "Scanned sell value"] },
    { label: "its menu ratings", fields: RATING_FIELDS.vehicles },
  ],
  weapons: [
    { label: "how to get it", fields: ["Acquisition method", "Observed location", "Purchase locations"] },
    { label: "its price", fields: ["Price shown"] },
    { label: "its menu ratings", fields: RATING_FIELDS.weapons },
  ],
};

/** Key facts this entry has no reviewed claim for, in plain words. */
export function missingKeyFacts(kind: CatalogKind, entry: EvidenceEntry): string[] {
  return KEY_FACTS[kind]
    .filter(({ fields }) => !fields.some((field) => claimValue(entry, field)))
    .map(({ label }) => label);
}

export function formatRatingValue(n: number): string {
  return formatRating(n);
}
