import type { CommunityLandmark } from "./community-map";
import { placeKind } from "./map-icons";

/**
 * GTA-style map legend: each in-game service gets a coloured round blip.
 * Groups are ordered as they appear in the legend.
 */
export type BlipGroup = {
  id: string;
  label: string;
  color: string;
  /** Subcategory ids from map-icons.ts that belong to this group. */
  subcategories: string[];
  /** Shown when the map first opens. */
  defaultOn: boolean;
};

export const BLIP_GROUPS: BlipGroup[] = [
  { id: "weapons", label: "Gun stores", color: "#e5484d", subcategories: ["guns"], defaultOn: true },
  { id: "vehicles", label: "Mod shops & garages", color: "#3b9eff", subcategories: ["modshop", "paynspray", "garage", "carwash", "bikeshop", "auto"], defaultOn: true },
  { id: "safehouses", label: "Safehouses & hotels", color: "#a970ff", subcategories: ["safehouse", "hotel"], defaultOn: true },
  { id: "money", label: "Banks, pawn & fences", color: "#f5c542", subcategories: ["bank", "pawn", "fence", "jewels"], defaultOn: true },
  { id: "shops", label: "Shops & clothing", color: "#30c56a", subcategories: ["convenience", "supermarket", "clothes", "shoes", "electronics", "pharmacy", "souvenirs", "liquor", "beer", "vendor", "retail", "hardware", "fishing", "laundry"], defaultOn: true },
  { id: "style", label: "Barbers & tattoos", color: "#ff6fb5", subcategories: ["hair", "tattoos"], defaultOn: true },
  { id: "food", label: "Food & bars", color: "#ff9f3a", subcategories: ["restaurant", "eatery", "cafe", "bakery", "fastfood", "streetfood", "icecream", "bar", "nightclub", "stripclub"], defaultOn: true },
  { id: "fuel", label: "Gas stations", color: "#9aa7b3", subcategories: ["gas"], defaultOn: true },
  { id: "travel", label: "Airports, marinas & trains", color: "#4fd1e8", subcategories: ["airport", "marina", "boats", "ship", "train", "metro"], defaultOn: true },
  { id: "activities", label: "Activities", color: "#e879f9", subcategories: ["gym", "cinema", "golf", "tennis", "racetrack", "beachvolley", "ferriswheel"], defaultOn: true },
  { id: "services", label: "Police, fire & hospitals", color: "#f1f5f9", subcategories: ["police", "hospital", "clinic", "fire", "jail"], defaultOn: true },
  { id: "landmarks", label: "Landmarks", color: "#c4b5fd", subcategories: ["landmark", "museum", "mast", "sign", "wreck"], defaultOn: true },
  { id: "bus", label: "Bus stops", color: "#94a3b8", subcategories: ["bus"], defaultOn: true },
  { id: "nature", label: "Lakes, hills & nature", color: "#84cc16", subcategories: ["natural", "water", "hill", "beach", "park"], defaultOn: true },
  { id: "venues", label: "Public buildings & venues", color: "#fda4af", subcategories: ["government", "public", "events", "leisure", "church", "school", "library", "post", "news"], defaultOn: true },
  { id: "homes", label: "Homes & apartments", color: "#0ea5a4", subcategories: ["residential"], defaultOn: true },
  { id: "industry", label: "Industry & offices", color: "#d98a5b", subcategories: ["industrial", "construction", "utilities", "office"], defaultOn: true },
  { id: "roads", label: "Bridges, parking & transport", color: "#8f91ff", subcategories: ["transportation", "parking"], defaultOn: true },
  // Named by GTADB, but neither the type nor the name says what it is. Keeps every named place on the map.
  { id: "other", label: "Other named places", color: "#a8b3c4", subcategories: ["poi", "building"], defaultOn: true },
];

const groupBySubcategory = new Map(
  BLIP_GROUPS.flatMap((group) => group.subcategories.map((sub) => [sub, group] as const)),
);

const OTHER_GROUP = BLIP_GROUPS[BLIP_GROUPS.length - 1];

export type Blip = {
  id: string;
  name: string;
  area: string;
  group: BlipGroup;
  subcategory: string;
  subcategoryLabel: string;
  /** Canvas coordinates on the 1400-unit map canvas. */
  x: number;
  y: number;
  /** In-game service tags (GTADB "#") outrank inferred categories. */
  inGame: boolean;
  /** False for a service whose name is not known; `name` then says what it is. */
  named?: boolean;
  /** GTADB marks names it hasn't confirmed with a trailing "?". */
  nameUnconfirmed: boolean;
};

export function mapBlips(landmarks: CommunityLandmark[], canvas = 1400): Blip[] {
  const blips: Blip[] = [];
  for (const row of landmarks) {
    if (!row.position || !row.name) continue;
    // A shop or service without a known name still gets its pin, called by its kind.
    const unnamed = row.name.startsWith("Unnamed ");
    if (unnamed && !row.types.some((type) => type.startsWith("#"))) continue;
    const sub = placeKind(unnamed ? "" : row.name, row.types);
    if (unnamed && (sub.id === "building" || sub.id === "poi")) continue;
    const group = groupBySubcategory.get(sub.id) ?? OTHER_GROUP;
    blips.push({
      id: row.id,
      named: !unnamed,
      name: unnamed ? sub.label : row.name.replace(/^["“](.*)["”]$/, "$1").replace(/^\?+\s*(\([NSEW]\))?|\?+$/g, "").trim() || sub.label,
      nameUnconfirmed: /^\?|\?\s*$/.test(row.name),
      area: row.area,
      group,
      subcategory: sub.id,
      subcategoryLabel: sub.label,
      x: (row.position.left / 100) * canvas,
      y: (row.position.top / 100) * canvas,
      inGame: row.types.some((type) => type.startsWith("#")),
    });
  }
  // When two pins would overlap the lower number stays: services first, then sights,
  // then everyday things such as homes, bus stops and parking, unknown places last.
  const quiet = new Set(["bus", "homes", "industry", "roads"]);
  const rank = (blip: Blip) =>
    blip.group === OTHER_GROUP ? 3 : quiet.has(blip.group.id) || blip.subcategory === "sign" || /^turn\b/i.test(blip.name) ? 2 : blip.inGame && blip.named ? 0 : 1;
  return blips.sort((a, b) => rank(a) - rank(b));
}

/** Drops blips that would overlap on screen, keeping higher-priority ones. */
export function visibleBlips<T extends Blip>(
  blips: T[],
  view: { x: number; y: number; zoom: number },
  size: { width: number; height: number },
  gap: number,
): T[] {
  const cell = gap;
  const taken = new Set<string>();
  const shown: T[] = [];
  for (const blip of blips) {
    const sx = view.x + blip.x * view.zoom;
    const sy = view.y + blip.y * view.zoom;
    if (sx < -20 || sy < -20 || sx > size.width + 20 || sy > size.height + 20) continue;
    const cx = Math.floor(sx / cell);
    const cy = Math.floor(sy / cell);
    let blocked = false;
    for (let dx = -1; dx <= 1 && !blocked; dx++)
      for (let dy = -1; dy <= 1 && !blocked; dy++)
        if (taken.has(`${cx + dx}:${cy + dy}`)) blocked = true;
    if (blocked) continue;
    taken.add(`${cx}:${cy}`);
    shown.push(blip);
  }
  return shown;
}

const METRES_PER_UNIT = 32768 / 1400;
const USEFUL: [label: string, subcategories: string[]][] = [
  ["Gun store", ["guns"]],
  ["Mod shop", ["modshop", "paynspray"]],
  ["Clothes", ["clothes"]],
  ["Gas station", ["gas"]],
];

/** The closest useful services to a spot, in a straight line. */
export function nearestServices<T extends Blip>(from: Pick<Blip, "id" | "x" | "y">, blips: T[]) {
  return USEFUL.flatMap(([label, kinds]) => {
    let best: T | undefined, reach = Infinity;
    for (const blip of blips) {
      if (blip.id === from.id || !kinds.includes(blip.subcategory)) continue;
      const distance = Math.hypot(blip.x - from.x, blip.y - from.y);
      if (distance < reach) [best, reach] = [blip, distance];
    }
    return best ? [{ label, blip: best, metres: Math.round((reach * METRES_PER_UNIT) / 10) * 10 }] : [];
  });
}
