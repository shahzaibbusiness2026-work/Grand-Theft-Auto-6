import type { CommunityLandmark } from "./community-map";
import { placePins, type PinPlace } from "./map-blips";
import { ROCKSTAR_LEONIDA_MAP_URL } from "./regions";

export const MAP_CANVAS = 1400;
/** The map is made of vector shapes, so this limit is about usefulness, not sharpness. */
export const MAP_MAX_ZOOM = 64;
export const MAP_OVERVIEW = "/maps/taish-leonida-v2/overview.webp";
export const VICE_CITY_VIEWPORT = { x: 683, y: 663, width: 283, height: 274 };
export type ExplorerMode = "explore" | "vice-city";

export type MapPoint = { x: number; y: number };
export type MapSize = { width: number; height: number };
export type MapCamera = MapPoint & { zoom: number };
type MapParams = Record<string, string | string[] | undefined>;

export function mapView(params: MapParams) {
  if (params.edition === "legacy" || params.view === "community") return "planner";
  if (params.view === "vice-city") return "vice-city";
  if (params.item) return "full";
  if (params.place || params.style === "official") return "explore";
  // The GTA-style full map is the default view. The place-search explorer
  // stays at ?view=search and the pin planner at ?view=community.
  if (params.view === "search") return "explore";
  const plannerKeys = ["poi", "q", "category", "categories", "unnamed", "top", "left"];
  return params.style === "community" || params.style === "streets" || params.style === "satellite" ||
    plannerKeys.some((key) => params[key]) ? "planner" : "full";
}

export function mapFit(size: MapSize, mode: ExplorerMode = "explore"): MapCamera {
  const area = mode === "vice-city"
    ? VICE_CITY_VIEWPORT
    : { x: MAP_CANVAS * 0.40, y: MAP_CANVAS * 0.48, width: MAP_CANVAS * 0.42, height: MAP_CANVAS * 0.60 };
  const scaleX = (size.width - 24) / area.width;
  const scaleY = (size.height - 24) / area.height;
  const zoom = Math.max(0.01, Math.min(scaleX, scaleY, MAP_MAX_ZOOM));
  return {
    x: size.width / 2 - area.x * zoom,
    y: size.height / 2 - area.y * zoom,
    zoom,
  };
}

export function zoomAt(camera: MapCamera, target: number, anchor: MapPoint, minimum: number): MapCamera {
  const zoom = Math.max(minimum, Math.min(MAP_MAX_ZOOM, target));
  const ratio = zoom / camera.zoom;
  return { x: anchor.x - (anchor.x - camera.x) * ratio, y: anchor.y - (anchor.y - camera.y) * ratio, zoom };
}

export function keepMapVisible(camera: MapCamera, size: MapSize): MapCamera {
  const extent = MAP_CANVAS * camera.zoom;
  const fitAxis = (offset: number, viewport: number) => Math.max(
    Math.min(0, viewport - extent),
    Math.min(Math.max(0, viewport - extent), offset),
  );
  return { ...camera, x: fitAxis(camera.x, size.width), y: fitAxis(camera.y, size.height) };
}

type PreviewLink = { label: string; href: string };
type PlacePreview = {
  imageAlt: string;
  pinLabel: string;
  directions: string;
  guide: PreviewLink;
  screenshots?: PreviewLink;
  posterGrid?: string;
  searchTerms?: string;
};

export type ExplorerPlace = MapPoint & {
  id: string;
  name: string;
  area: string;
  record: string;
  types: string[];
  preview?: PlacePreview;
};

const placePreviews: Partial<Record<string, PlacePreview>> = {
  "jasons-house": {
    imageAlt: "The Key Lento waterfront by Jason’s house on the community map",
    pinLabel: "Key Lento, Leonida Keys · Approximate community pin",
    directions: "Jason’s Chapter 1 safehouse is the green stilt house on Key Lento’s northwest waterfront, beside Gambit Bay. In the game, open the map’s Personal list and select Jason’s House. Look for his roadside mailbox and the outside stairs to the deck.",
    guide: { label: "In-game map and approach to Jason’s house", href: "https://gitm.gg/guides/gta-6-jason-house/" },
    posterGrid: "K6 (Key Lento)",
    screenshots: { label: "See Jason’s house in Rockstar’s Trailer 2", href: "https://www.rockstargames.com/VI/trailer-2" },
    searchTerms: "Jason house Jasons house Jason Duval Leonida Keys Safehouse Gambit Bay waterfront",
  },
  southwind: {
    imageAlt: "Goose Key and Mile Zero Air Station on the Leonida community map",
    pinLabel: "Approximate area on Goose Key near Mile Zero Air Station",
    directions: "Follow the Keys highway west toward Mile Zero Air Station. Rockstar’s poster marks this corridor as Route 1A. At Southwind, look for the Sherwin Boatworks and Chicki’s Tiki Bar signs.",
    guide: { label: "Sherwin Boatworks turnoff and docks", href: "/news/gta-6-watercraft-aircraft-guide" },
    posterGrid: "L3–L4 (Southwind and Goose Key)",
    searchTerms: "Sherwin Boatworks Chicki’s Tiki Bar Mammoth Dodo seaplane",
  },
  "port-gellhorn": {
    imageAlt: "Port Gellhorn’s roads and west coast on the Leonida community map",
    pinLabel: "Approximate town pin near Port Gellhorn Train Station",
    directions: "Look for the Starlet Motel’s tall neon sign. The Chapter 2 walkthrough starts at reception.",
    guide: { label: "Starlet Motel reception guide", href: "/news/gta-6-missing-tourists-serial-killer-guide" },
    posterGrid: "E3 (Port Gellhorn)",
    screenshots: { label: "Port Gellhorn screenshots", href: "/regions/port-gellhorn" },
  },
  ambrosia: {
    imageAlt: "The Allied Crystal industrial area in Ambrosia on the community map",
    pinLabel: "Approximate area near the Allied Crystal sugar mill",
    directions: "Look for Allied Crystal south of the Ambrosia label on Rockstar’s map, on the west side of Lake Leonida.",
    guide: { label: "Rockstar’s printable Leonida map", href: ROCKSTAR_LEONIDA_MAP_URL },
    posterGrid: "E5–E6 (Allied Crystal area)",
    searchTerms: "Allied Crystal sugar mill",
  },
  grassrivers: {
    imageAlt: "Wetlands and roads around Grassrivers Visitor Center on the Leonida community map",
    pinLabel: "Approximate region pin near Grassrivers Visitor Center",
    directions: "From the parking area, cross toward the pink-and-teal building and take the courtyard ramp to the upper entrance.",
    guide: { label: "Visitor Center entrance guide", href: "https://nerdschalk.com/grassrivers-visitor-center-grand-theft-auto-vi/" },
    screenshots: { label: "Grassrivers screenshots", href: "/regions/grassrivers" },
  },
};

// Reuse the community snapshot for featured landmarks and representative area pins.
const featuredPlaces = [
  ["vice-city", "Vice City", "gtadb-L441", ["city"]],
  ["leonida-keys", "Leonida Keys", "gtadb-L328", ["island"]],
  ["jasons-house", "Jason's House", "gtadb-L266", ["safehouse"], "Key Lento, Leonida Keys"],
  ["grassrivers", "Grassrivers", "gtadb-L625", ["wetland"]],
  ["port-gellhorn", "Port Gellhorn", "gtadb-L538", ["city"]],
  ["ambrosia", "Ambrosia", "gtadb-L399", ["industrial"], "Allied Crystal, Ambrosia"],
  ["mount-kalaga", "Mount Kalaga National Park", "gtadb-L530", ["mountain"]],
  ["vcia", "Vice City International Airport", "gtadb-L345", ["airport"]],
  // The guard booth places the viewer on Goose Key. The boatworks turnoff is in the linked guide.
  ["southwind", "Southwind", "gtadb-L277", ["marina"], "Goose Key, Leonida Keys"],
] as const;

export function explorerPlaces(landmarks: CommunityLandmark[]) {
  const located = landmarks.flatMap((row) => {
    if (!row.position || !row.name || row.name.startsWith("Unnamed ")) return [];
    const { left, top } = row.position;
    if (!(left > 0 && left < 66 && top > 0 && top < 100)) return [];
    return [{ id: row.id, name: row.name, area: row.area, record: row.id, types: row.types, x: left * 14, y: top * 14 }];
  });
  const byId = new Map(located.map((row) => [row.id, row]));
  const featured = featuredPlaces.flatMap(([id, name, record, types, area]) => {
    const row = byId.get(record);
    return row ? [{ ...row, id, name, types: [...types], area: area ?? `Near ${row.name}`, preview: placePreviews[id] }] : [];
  });
  const repeatedNames = new Set(featured.filter((place) => byId.get(place.record)?.name === place.name).map(({ record }) => record));
  return [...featured, ...located.filter(({ id }) => !repeatedNames.has(id)).sort((a, b) => a.name.localeCompare(b.name))];
}

function normalize(text: string) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}

export function findExplorerPlace(places: ExplorerPlace[], id: string) {
  const direct = places.find((place) => place.id === id);
  if (direct) return direct;
  if (id.startsWith("gtadb-")) return places.find((place) => place.record === id);
  const matches = places.filter((place) => normalize(place.name) === normalize(id));
  return matches.length === 1 ? matches[0] : undefined;
}

export function searchExplorerPlaces(places: ExplorerPlace[], query: string) {
  const term = normalize(query);
  if (!term) return places;
  const byName: ExplorerPlace[] = [];
  const byContext: ExplorerPlace[] = [];
  for (const place of places) {
    if (normalize(place.name).includes(term)) byName.push(place);
    else if (normalize(`${place.area} ${place.types.join(" ")} ${place.preview?.searchTerms ?? ""}`).includes(term)) byContext.push(place);
  }
  return [...byName, ...byContext];
}

const orders = new WeakMap<ExplorerPlace[], { gap: number; ordered: ExplorerPlace[]; placed: Map<string, PinPlace> }>();

/** Pins for this zoom that are on screen. Which ones show depends on the zoom only, so dragging never swaps them. */
export function explorerPins(places: ExplorerPlace[], view: MapCamera, size: MapSize, selected?: ExplorerPlace) {
  const gap = size.width < 600 ? 62 : 74;
  let order = orders.get(places);
  if (order?.gap !== gap) {
    // Featured places first, then in-game services (GTADB '#' tags such as
    // #guns, #modshop, #safehouse), then other named landmarks.
    const rank = (place: ExplorerPlace) => !place.id.startsWith("gtadb-") || place.preview ? 0
      : place.types.some((type) => type.startsWith("#")) ? 1 : 2;
    const records = new Set<ExplorerPlace["record"]>();
    const ordered = places.map((place, index) => ({ place, index }))
      .sort((a, b) => rank(a.place) - rank(b.place) || a.index - b.index)
      .map(({ place }) => place)
      .filter(({ record }) => !records.has(record) && records.add(record));
    order = { gap, ordered, placed: placePins(ordered, gap) };
    orders.set(places, order);
  }
  const { ordered, placed } = order;
  const shown = ordered.filter((place) => {
    const spot = placed.get(place.id);
    if (!spot || view.zoom < spot.zoom || spot.dx || spot.dy) return false;
    const x = view.x + place.x * view.zoom;
    const y = view.y + place.y * view.zoom;
    if (x < -60 || y < -20 || x > size.width + 60 || y > size.height + 80) return false;
    return !selected || (place.record !== selected.record && Math.hypot(place.x - selected.x, place.y - selected.y) * view.zoom >= 44);
  });
  return selected ? [selected, ...shown] : shown;
}
