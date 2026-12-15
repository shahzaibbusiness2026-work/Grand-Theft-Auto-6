import records from "./community-map-data.json";
import type { AdminMapMarker } from "./admin-store";
export interface CommunityLandmark {
  id: string;
  name: string;
  area: string;
  types: string[];
  position: { top: number; left: number } | null;
  counterpart: string;
  reference: string;
}
export const COMMUNITY_MAP_SPACE = "gtadb-world-32768-v1";
export const communityLandmarks = records as CommunityLandmark[];
export function applyCommunityOverrides(markers: AdminMapMarker[] = []) {
  const overrides = new Map(markers.map((item) => [item.id, item]));
  return communityLandmarks.flatMap((item) => {
    const override = overrides.get(item.id);
    if (override?.visible === false) return [];
    if (!override) return [item];
    return [
      {
        ...item,
        name: override.name || item.name,
        position: item.position && {
          top: override.coordinates.y,
          left: override.coordinates.x,
        },
      },
    ];
  });
}
export const COMMUNITY_MAP_CREDIT =
  "Map © Rockstar Games, tiles rendered by GTADB. Landmarks Data — GTADB and contributors, CC BY 4.0. Pin positions are community-placed.";
export function communityCategory(types: string[]) {
  const tokens = types.map((t) =>
    t.toLowerCase().replace(/^(#|\/\/)+/, "").trim(),
  );
  const has = (...wanted: string[]) =>
    wanted.some((w) => tokens.includes(w));
  const label = types.join(" ").toLowerCase();
  if (
    has(
      "garage",
      "safehouse",
      "modshop",
      "pay'n'spray",
      "paynspray",
      "carwash",
      "bikeshop",
    ) ||
    /garage|safehouse/.test(label)
  )
    return "garages";
  if (
    has("guns", "gun") ||
    /weapon/.test(label)
  )
    return "weapons";
  if (
    has(
      "automotive",
      "vehicle",
      "car_dealer",
      "marina",
      "boat",
      "blimp",
    ) ||
    /automotive|vehicle|car_dealer|marina|boat/.test(label)
  )
    return "vehicles";
  if (
    has(
      "shop",
      "store",
      "restaurant",
      "cafe",
      "food",
      "fastfood",
      "clothing",
      "clothes",
      "gas",
      "supermarket",
      "bar",
      "liquor",
      "drinks",
      "hair",
      "tattoos",
      "electronics",
      "pharmacy",
      "shoes",
      "vendor",
      "convenience",
      "deli",
      "streetfood",
      "beer",
      "ice",
      "jewels",
      "pawn",
      "loans",
      "bank",
      "souvenirs",
      "thrift",
      "casual",
      "formal",
    ) ||
    /shop|store|restaurant|cafe|food|clothing|gas_station|bar\b/.test(label)
  )
    return "shops";
  if (
    has("residential", "hotel", "property", "apartment", "office") ||
    /residential|hotel|property|apartment/.test(label)
  )
    return "properties";
  if (
    has(
      "tennis",
      "racetrack",
      "golf",
      "beach_volleyball",
      "gym",
      "cinema",
      "nightclub",
      "stripclub",
      "ferriswheel",
      "leisure",
      "recreation",
      "events",
    )
  )
    return "activities";
  if (
    has(
      "nature",
      "natural",
      "water",
      "forest",
      "beach",
      "mountain",
      "park",
      "island",
      "river",
      "agriculture",
    ) ||
    /nature|natural|water|forest|beach|mountain|park|island|river/.test(label)
  )
    return "nature";
  if (
    has(
      "transport",
      "transportation",
      "rail",
      "airport",
      "station",
      "bridge",
      "road",
      "highway",
      "train",
      "metro",
      "metromover",
      "bus",
      "airbase",
    ) ||
    /transport|rail|airport|station|bridge|road|highway/.test(label)
  )
    return "transport";
  return "poi";
}
export function nextUnvisited<T extends { id: string }>(
  items: T[],
  marked: Record<string, boolean>,
  currentId?: string,
) {
  const start = items.findIndex((item) => item.id === currentId);
  for (let offset = 1; offset <= items.length; offset++) {
    const candidate = items[(start + offset) % items.length];
    if (!marked[candidate.id]) return candidate;
  }
  return null;
}
export function clusterMapPins<
  T extends { id: string; top: string; left: string },
>(
  items: T[],
  zoom: number,
  pan: { x: number; y: number },
  viewport: { width: number; height: number },
  width = 1400,
  height = 1400,
) {
  const cells = new Map<
    string,
    { key: string; top: number; left: number; members: T[] }
  >();
  for (const item of items) {
    const x = (parseFloat(item.left) / 100) * width,
      y = (parseFloat(item.top) / 100) * height;
    const screenX = x * zoom + pan.x,
      screenY = y * zoom + pan.y;
    if (
      screenX < -80 ||
      screenY < -80 ||
      screenX > viewport.width + 80 ||
      screenY > viewport.height + 80
    )
      continue;
    const cellSize = zoom >= 3 ? 20 : 40;
    const key = `${Math.floor((x * zoom) / cellSize)}:${Math.floor((y * zoom) / cellSize)}`;
    const cell = cells.get(key) || { key, top: 0, left: 0, members: [] };
    cell.top += parseFloat(item.top);
    cell.left += parseFloat(item.left);
    cell.members.push(item);
    cells.set(key, cell);
  }
  return [...cells.values()].map((cell) => ({
    ...cell,
    top: cell.top / cell.members.length,
    left: cell.left / cell.members.length,
  }));
}
