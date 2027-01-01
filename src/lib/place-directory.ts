import { communityLandmarks } from "./community-map";
import { mapBlips, type Blip } from "./map-blips";

/** Names that say what a place is, not what it is called. */
const GENERIC = new Set([
  "fast food", "street food", "bar", "restaurant", "pizza", "cafe", "coffee", "bakery", "ice cream", "food", "diner",
  "barber", "beauty salon", "hair salon", "hair styl", "tattoo parlor", "clothes shop", "clothing store", "shoes", "shoe store",
  "hotel", "motel", "park", "lake", "beach", "pier", "church", "bridge", "parking lot", "warehouse", "garage", "trailer",
  "for rent", "for lease", "gas station", "train bridge", "water tower", "train tunnel", "lifeguard tower", "metro station",
  "construction site", "tennis court", "tennis courts", "cell tower", "convenience store", "dentist", "empty lot", "strip mall", "tank", "tanks",
  "train station", "footbridge", "guard booth", "parking garage", "public restrooms", "radio tower", "residential",
  "tunnel", "under development", "airfield", "bunker", "car wash", "container crane", "electronics", "lighthouse", "lock",
  "marina", "psychic", "basketball court", "basketball courts", "soccer field", "playground", "helipad", "office building", "apartments", "house",
  "moorings", "coast guard", "electrical", "motel room", "pond", "island", "swamp", "creek", "canal", "sandbar", "pool", "river", "cove", "peninsula", "fence", "food mart", "liquor store", "waterfall", "campsite", "billboard",
]);

export type Place = { id: string; name: string; area: string; town: string; subcategory: string; label: string };

const STREET = /\b(?:st|ave|blvd|dr|rd|ct|cir|hwy|pkwy|way|ln|terrace|route|level)\b|\b(?:sr|us|cr|i)[- ]?\d/i;
const COUNTY = /^(?:leonida|vice-dale|.* county)$/i;

/** "SW 4th St, Tequesta, Vice City" is Tequesta, Vice City; "I-404, Port Gellhorn" is Port Gellhorn. */
export function townOf(area: string): string {
  const parts = area.replace(/Vice BEach/g, "Vice Beach").split(",").map((part) => part.trim()).filter(Boolean);
  const last = parts.at(-1) ?? "";
  if (last === "Vice City" || last === "Vice Beach") {
    const district = parts.slice(0, -1).filter((part) => !STREET.test(part)).at(-1);
    return district && !/mall|market|station|village|plaza/i.test(district) ? `${district}, ${last}` : last;
  }
  if (COUNTY.test(last)) return parts.slice(0, -1).filter((part) => !STREET.test(part)).at(-1) ?? last;
  return STREET.test(last) ? (parts.filter((part) => !STREET.test(part)).at(-1) ?? "Elsewhere in Leonida") : last || "Elsewhere in Leonida";
}

const toPlace = (blip: Blip): Place => ({
  id: blip.id, name: blip.name, area: blip.area, town: townOf(blip.area), subcategory: blip.subcategory, label: blip.subcategoryLabel,
});

/** Every place on our map whose name is known. */
export const namedPlaces: Place[] = mapBlips(communityLandmarks)
  .filter((blip) => blip.named && !blip.nameUnconfirmed && !GENERIC.has(blip.name.toLowerCase()))
  .map(toPlace);

export const placeHref = (place: { id: string }) => `/map?place=${place.id}`;

export type TownGroup = { town: string; places: Place[] };

/** Places of the given kinds, by town, the town with most of them first. */
export function placesByTown(kinds: readonly string[]): TownGroup[] {
  const wanted = new Set(kinds);
  const towns = new Map<string, Place[]>();
  for (const place of namedPlaces) {
    if (!wanted.has(place.subcategory)) continue;
    // GTADB files farms and a gas station under nature.
    if ((place.label === "Park" || place.label === "Nature") && /farm|orchard|24\/7|^rv\b|ranger station/i.test(place.name)) continue;
    const list = towns.get(place.town) ?? [];
    if (!list.some((other) => other.name === place.name)) list.push(place);
    towns.set(place.town, list);
  }
  const groups = [...towns].map(([town, places]) => ({ town, places: places.sort((a, b) => a.name.localeCompare(b.name)) }));
  const small = groups.filter((group) => group.places.length < 3).flatMap((group) => group.places);
  const large = groups.filter((group) => group.places.length >= 3).sort((a, b) => b.places.length - a.places.length || a.town.localeCompare(b.town));
  return small.length ? [...large, { town: "Smaller towns and islands", places: small.sort((a, b) => a.name.localeCompare(b.name)) }] : large;
}

export type Chain = { name: string; label: string; count: number; towns: string[]; first: Place };

/** Names that appear at two or more separate sites. */
export function chains(kinds?: readonly string[], minimum = 2): Chain[] {
  const wanted = kinds && new Set(kinds);
  const found = new Map<string, Place[]>();
  for (const place of namedPlaces) {
    if (wanted && !wanted.has(place.subcategory)) continue;
    found.set(place.name, [...(found.get(place.name) ?? []), place]);
  }
  return [...found]
    .filter(([, places]) => places.length >= minimum)
    .map(([name, places]) => ({ name, label: places[0].label, count: places.length, towns: [...new Set(places.map((place) => place.town))], first: places[0] }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

const pinNames = new Map<string, Place>();
const pinKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
for (const place of namedPlaces) if (!pinNames.has(pinKey(place.name))) pinNames.set(pinKey(place.name), place);

/** The pin for an exact place name, whatever its apostrophes and capitals. */
export const pinFor = (name: string): Place | undefined => pinNames.get(pinKey(name));
