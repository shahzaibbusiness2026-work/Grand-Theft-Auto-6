import { VICE_CITY_VIEWPORT, type ExplorerPlace } from "./map-explorer";
import { normalizeMapType } from "./map-icons";
import { ROCKSTAR_LEONIDA_MAP_URL, ROCKSTAR_LEONIDA_PLACES_URL } from "./regions";

const rockstarMap = { label: "Rockstar’s printable Leonida map", href: ROCKSTAR_LEONIDA_MAP_URL };
const rockstarPlaces = { label: "Rockstar’s Vice City overview", href: ROCKSTAR_LEONIDA_PLACES_URL };

// Each featured area reuses a nearby point from the licensed community map.
// Editorial links give playable directions independently of the pin precision.
const districts = [
  {
    id: "downtown", record: "gtadb-L441", name: "Downtown", type: "city",
    near: "Vice City Arts Center Metro Station",
    text: "Downtown sits on the mainland, east of Little Cuba and across the bay from Vice Beach.",
    source: rockstarMap, grid: "G7", terms: "Vice City skyline mainland",
  },
  {
    id: "little-cuba", record: "gtadb-L3079", name: "Little Cuba", type: "district",
    near: "Little Cuba Souvenir Shop",
    text: "Look west of Downtown. Rockstar highlights the district’s Cuban bakeries.",
    source: rockstarPlaces, grid: "G6–G7", terms: "panadería bakery",
  },
  {
    id: "washington-beach", record: "gtadb-L2262", name: "Washington Beach", type: "beach",
    near: "a Washington Beach lifeguard tower",
    text: "Washington Beach runs north of Ocean Beach on the coast of Vice Beach.",
    source: { label: "PC Gamer’s Washington Beach landmarks", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-truffade-thrax-andrew-node-no-flusher/" },
    grid: "F8–F9", terms: "shore coast beach",
  },
  {
    id: "ocean-beach", record: "gtadb-L2183", name: "Ocean Beach", type: "beach",
    near: "Ocean Beach Pharmacy",
    text: "Explore the Art Deco hotels and shoreline. The food guide gives the documented Ocean Beach Burger Shot location and ordering steps.",
    source: { label: "Ocean Beach food and ordering guide", href: "/gta-6-world/restaurants-food" },
    grid: "G8–G9", terms: "Shore Drive Burger Shot Vice Beach",
  },
  {
    id: "vcia", record: "gtadb-L345", name: "Vice City International Airport", type: "airport",
    near: "the VCIA control tower",
    text: "VCIA is west of the city centre. The aircraft guide covers access and aircraft seen at the airport.",
    source: { label: "Airport and aircraft guide", href: "/guides/gta-6-planes-helicopters-locations" },
    grid: "H6", terms: "runway plane airport VCIA",
  },
  {
    id: "vc-port", record: "gtadb-L692", name: "Port Vice City", type: "marina",
    near: "the container docks",
    text: "Port Vice City sits on the dock island southeast of Downtown, across the bay. The pin is a dockside reference. For the whole island, use H8 on Rockstar’s poster.",
    source: rockstarMap, grid: "H8", terms: "VC Port docks cruise shipping",
  },
  {
    id: "starfish-island", record: "gtadb-L2731", name: "Starfish Island", type: "island",
    near: "the eastern side of Starfish Island",
    text: "PC Gamer’s retail walkthrough describes gated road access and approaching the island by boat.",
    source: { label: "PC Gamer’s Starfish Island access notes", href: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-truffade-thrax-andrew-node-no-flusher/" },
    grid: "G8", terms: "bay islands boat",
  },
  {
    id: "tisha-wocka", record: "gtadb-L1006", name: "Tisha-Wocka Flea Market", type: "market",
    near: "the market in the community map",
    text: "Rockstar introduces the flea market in its Vice City overview.",
    source: rockstarPlaces, grid: "G5–G6", terms: "Tisha Wocka shopping market",
  },
  {
    id: "crosstown", record: "gtadb-L613", name: "Crosstown", type: "district",
    near: "a Crosstown Metro Station",
    text: "Explore north of Downtown. Use the Marbelle Hotel walkthrough for the hotel’s NW 8th Street entrance.",
    source: { label: "Marbelle Hotel entrance guide", href: "/gta-6-world/hotels-motels" },
    grid: "G7", terms: "Marbelle Silent Hill hotel",
  },
];

export function viceCityExplorerPlaces(places: ExplorerPlace[]) {
  const records = new Map(places.filter(({ id }) => id.startsWith("gtadb-")).map((place) => [place.id, place]));
  const featured = districts.flatMap(({ id, record, name, type, near, text, source, grid, terms }) => {
    const anchor = records.get(record);
    if (!anchor) return [];
    return [{
      ...anchor, id, name, area: "Vice City area", types: [type],
      preview: {
        imageAlt: `Street map of ${name} and its surrounding area`,
        pinLabel: `Approximate area near ${near}`,
        directions: text,
        guide: source,
        posterGrid: grid,
        searchTerms: terms,
      },
    }];
  });
  const { x, y, width, height } = VICE_CITY_VIEWPORT;
  const nearby = [...records.values()].filter((place) =>
    Math.abs(place.x - x) <= width / 2 && Math.abs(place.y - y) <= height / 2 &&
    !place.types.some((type) => normalizeMapType(type) === "unconfirmed"));
  return [...featured, ...nearby];
}
