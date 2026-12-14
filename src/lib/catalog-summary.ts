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
