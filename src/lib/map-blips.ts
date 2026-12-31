import type { CommunityLandmark } from "./community-map";
import { locationSubcategoryForTypes } from "./map-icons";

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
  { id: "vehicles", label: "Mod shops & garages", color: "#3b9eff", subcategories: ["modshop", "paynspray", "garage", "carwash", "bikeshop"], defaultOn: true },
  { id: "safehouses", label: "Safehouses & hotels", color: "#a970ff", subcategories: ["safehouse", "hotel"], defaultOn: true },
  { id: "money", label: "Banks, pawn & fences", color: "#f5c542", subcategories: ["bank", "pawn", "fence", "jewels"], defaultOn: true },
  { id: "shops", label: "Shops & clothing", color: "#30c56a", subcategories: ["convenience", "supermarket", "clothes", "shoes", "electronics", "pharmacy", "souvenirs", "liquor", "beer", "vendor", "retail"], defaultOn: true },
  { id: "style", label: "Barbers & tattoos", color: "#ff6fb5", subcategories: ["hair", "tattoos"], defaultOn: true },
  { id: "food", label: "Food & bars", color: "#ff9f3a", subcategories: ["restaurant", "fastfood", "streetfood", "icecream", "bar", "nightclub", "stripclub"], defaultOn: true },
  { id: "fuel", label: "Gas stations", color: "#9aa7b3", subcategories: ["gas"], defaultOn: true },
  { id: "travel", label: "Airports, marinas & trains", color: "#4fd1e8", subcategories: ["airport", "marina", "train", "metro"], defaultOn: true },
  { id: "activities", label: "Activities", color: "#e879f9", subcategories: ["gym", "cinema", "golf", "tennis", "racetrack", "beachvolley", "ferriswheel"], defaultOn: true },
  { id: "services", label: "Police & hospitals", color: "#f1f5f9", subcategories: ["police", "hospital", "jail"], defaultOn: false },
  { id: "landmarks", label: "Landmarks", color: "#c4b5fd", subcategories: ["landmark"], defaultOn: false },
  { id: "bus", label: "Bus stops", color: "#94a3b8", subcategories: ["bus"], defaultOn: false },
  { id: "nature", label: "Lakes, hills & nature", color: "#84cc16", subcategories: ["natural"], defaultOn: false },
  { id: "venues", label: "Public buildings & venues", color: "#fda4af", subcategories: ["government", "public", "events", "leisure"], defaultOn: false },
  { id: "homes", label: "Homes & apartments", color: "#0ea5a4", subcategories: ["residential"], defaultOn: false },
  { id: "industry", label: "Industry & offices", color: "#b45309", subcategories: ["industrial", "construction", "utilities", "office"], defaultOn: false },
  { id: "roads", label: "Bridges, parking & transport", color: "#6366f1", subcategories: ["transportation"], defaultOn: false },
  // Named by GTADB but with no type we can group. Keeps every named place on the map.
  { id: "other", label: "Other named places", color: "#475569", subcategories: ["poi"], defaultOn: false },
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
  /** GTADB marks names it hasn't confirmed with a trailing "?". */
  nameUnconfirmed: boolean;
};

export function mapBlips(landmarks: CommunityLandmark[], canvas = 1400): Blip[] {
  const blips: Blip[] = [];
  for (const row of landmarks) {
    if (!row.position || !row.name || row.name.startsWith("Unnamed ")) continue;
    const sub = locationSubcategoryForTypes(row.types);
    const group = groupBySubcategory.get(sub.id) ?? OTHER_GROUP;
    blips.push({
      id: row.id,
      name: row.name.replace(/^["“](.*)["”]$/, "$1").replace(/\?+$/, "").trim(),
      nameUnconfirmed: /\?\s*$/.test(row.name),
      area: row.area,
      group,
      subcategory: sub.id,
      subcategoryLabel: sub.label,
      x: (row.position.left / 100) * canvas,
      y: (row.position.top / 100) * canvas,
      inGame: row.types.some((type) => type.startsWith("#")),
    });
  }
  // In-game services first so they win screen-space collisions, untyped places last.
  return blips.sort((a, b) => Number(b.inGame) - Number(a.inGame) || Number(a.group === OTHER_GROUP) - Number(b.group === OTHER_GROUP));
}

/** Drops blips that would overlap on screen, keeping higher-priority ones. */
export function visibleBlips(
  blips: Blip[],
  view: { x: number; y: number; zoom: number },
  size: { width: number; height: number },
  gap: number,
): Blip[] {
  const cell = gap;
  const taken = new Set<string>();
  const shown: Blip[] = [];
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
