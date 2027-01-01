import {
  Building,
  CarFront,
  ChefHat,
  Church,
  Croissant,
  Fish,
  Flame,
  Hammer,
  Mail,
  Newspaper,
  Palette,
  RadioTower,
  School,
  Signpost,
  SquareParking,
  Trees,
  WashingMachine,
  Stethoscope,
  Library,
  Ship,
  Skull,
  Sailboat,
  Anchor,
  Banknote,
  Beer,
  BedDouble,
  Bike,
  Briefcase,
  Brush,
  Building2,
  BusFront,
  Car,
  Clapperboard,
  Coffee,
  Compass,
  Cross,
  Crosshair,
  Disc3,
  Drama,
  Droplets,
  Dumbbell,
  Factory,
  FerrisWheel,
  Flag,
  Footprints,
  Gem,
  Gift,
  HandCoins,
  Fuel,
  HardHat,
  IceCreamCone,
  Home,
  Landmark,
  Lock,
  MapPin,
  Martini,
  Mountain,
  Palmtree,
  Package,
  PartyPopper,
  Pill,
  Pizza,
  Plane,
  PlugZap,
  Sandwich,
  Scissors,
  Shield,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Sparkles,
  SprayCan,
  Star,
  Store,
  Timer,
  TrainFront,
  TramFront,
  TreePine,
  Trophy,
  Tv,
  UtensilsCrossed,
  Volleyball,
  Warehouse,
  Waves,
  Wine,
  Wrench,
  createLucideIcon,
  type LucideIcon,
} from "lucide-react";

export interface LocationSubcategory {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Normalised type tokens that select this subcategory (first match wins). */
  tokens: string[];
}

/**
 * Pictogram per location type, in the thin-line style gtamap.io uses:
 * one recognisable pictogram per kind of place. Rules are ordered most
 * specific first; the first rule whose token appears in the entry's types
 * wins. Tokens are matched against normalised types (lowercased, leading
 * '#' / '//' stripped).
 */
export const LOCATION_SUBCATEGORIES: LocationSubcategory[] = [
  { id: "guns", label: "Gun store", icon: Crosshair, tokens: ["guns", "gun"] },
  { id: "gas", label: "Gas station", icon: Fuel, tokens: ["gas"] },
  { id: "bank", label: "Bank", icon: Banknote, tokens: ["bank"] },
  { id: "fence", label: "Fence (stolen goods)", icon: Package, tokens: ["fence-shop"] },
  { id: "pawn", label: "Pawn shop", icon: HandCoins, tokens: ["pawn", "loans"] },
  { id: "jewels", label: "Jewelry store", icon: Gem, tokens: ["jewels"] },
  { id: "convenience", label: "Convenience store", icon: ShoppingBasket, tokens: ["convenience", "deli"] },
  {
    id: "supermarket",
    label: "Supermarket",
    icon: ShoppingCart,
    tokens: ["supermarket"],
  },
  {
    id: "restaurant",
    label: "Restaurant",
    icon: UtensilsCrossed,
    tokens: ["restaurant"],
  },
  { id: "fastfood", label: "Fast food", icon: Pizza, tokens: ["fastfood", "food"] },
  { id: "streetfood", label: "Street food", icon: Sandwich, tokens: ["streetfood"] },
  { id: "icecream", label: "Ice cream", icon: IceCreamCone, tokens: ["ice"] },
  { id: "bar", label: "Bar", icon: Martini, tokens: ["bar"] },
  { id: "liquor", label: "Liquor store", icon: Wine, tokens: ["liquor", "drinks"] },
  { id: "beer", label: "Beer store", icon: Beer, tokens: ["beer"] },
  { id: "clothes", label: "Clothing", icon: Shirt, tokens: ["clothes", "casual", "formal", "thrift"] },
  { id: "souvenirs", label: "Souvenir shop", icon: Gift, tokens: ["souvenirs"] },
  { id: "shoes", label: "Shoe store", icon: Footprints, tokens: ["shoes"] },
  { id: "hair", label: "Barber", icon: Scissors, tokens: ["hair"] },
  { id: "tattoos", label: "Tattoo parlor", icon: Brush, tokens: ["tattoos"] },
  { id: "electronics", label: "Electronics", icon: Tv, tokens: ["electronics"] },
  { id: "pharmacy", label: "Pharmacy", icon: Pill, tokens: ["pharmacy"] },
  { id: "airport", label: "Airport", icon: Plane, tokens: ["airport", "airbase"] },
  { id: "marina", label: "Marina", icon: Anchor, tokens: ["marina"] },
  { id: "train", label: "Train station", icon: TrainFront, tokens: ["train"] },
  {
    id: "metro",
    label: "Metro station",
    icon: TramFront,
    tokens: ["metro", "metromover"],
  },
  { id: "bus", label: "Bus stop", icon: BusFront, tokens: ["bus"] },
  { id: "police", label: "Police station", icon: Shield, tokens: ["police"] },
  { id: "hospital", label: "Hospital", icon: Cross, tokens: ["hospital"] },
  { id: "jail", label: "Jail", icon: Lock, tokens: ["jail"] },
  { id: "hotel", label: "Hotel", icon: BedDouble, tokens: ["hotel"] },
  { id: "safehouse", label: "Safehouse", icon: Home, tokens: ["safehouse"] },
  { id: "nightclub", label: "Nightclub", icon: Disc3, tokens: ["nightclub"] },
  { id: "stripclub", label: "Strip club", icon: Sparkles, tokens: ["stripclub"] },
  { id: "modshop", label: "Mod shop", icon: Wrench, tokens: ["modshop"] },
  {
    id: "paynspray",
    label: "Pay 'n' Spray",
    icon: SprayCan,
    tokens: ["paynspray", "pay'n'spray"],
  },
  { id: "garage", label: "Garage", icon: Warehouse, tokens: ["garage"] },
  { id: "carwash", label: "Car wash", icon: Droplets, tokens: ["carwash"] },
  { id: "bikeshop", label: "Bike shop", icon: Bike, tokens: ["bikeshop"] },
  { id: "gym", label: "Gym", icon: Dumbbell, tokens: ["gym"] },
  { id: "cinema", label: "Cinema", icon: Clapperboard, tokens: ["cinema"] },
  { id: "golf", label: "Golf course", icon: Flag, tokens: ["golf"] },
  { id: "tennis", label: "Tennis court", icon: Trophy, tokens: ["tennis"] },
  { id: "racetrack", label: "Racetrack", icon: Timer, tokens: ["racetrack"] },
  {
    id: "beachvolley",
    label: "Beach volleyball",
    icon: Volleyball,
    tokens: ["beach_volleyball"],
  },
  {
    id: "ferriswheel",
    label: "Ferris wheel",
    icon: FerrisWheel,
    tokens: ["ferriswheel"],
  },
  { id: "landmark", label: "Landmark", icon: Star, tokens: ["landmark", "point-of-interest", "sculpture", "curiosity"] },
  { id: "natural", label: "Nature", icon: TreePine, tokens: ["natural"] },
  { id: "residential", label: "Residential", icon: Home, tokens: ["residential"] },
  { id: "retail", label: "Shop", icon: ShoppingBag, tokens: ["retail"] },
  { id: "vendor", label: "Vendor", icon: Store, tokens: ["vendor"] },
  { id: "leisure", label: "Leisure", icon: Drama, tokens: ["leisure", "recreation"] },
  { id: "government", label: "Government", icon: Landmark, tokens: ["government"] },
  {
    id: "industrial",
    label: "Industrial",
    icon: Factory,
    tokens: ["industrial", "agriculture"],
  },
  {
    id: "transportation",
    label: "Transport",
    icon: Car,
    tokens: ["transportation"],
  },
  { id: "events", label: "Event venue", icon: PartyPopper, tokens: ["events"] },
  { id: "public", label: "Public place", icon: MapPin, tokens: ["public"] },
  {
    id: "construction",
    label: "Construction",
    icon: HardHat,
    tokens: ["construction"],
  },
  { id: "office", label: "Office", icon: Briefcase, tokens: ["office"] },
  {
    id: "utilities",
    label: "Utility",
    icon: PlugZap,
    tokens: ["utilities", "service"],
  },
];

export const FALLBACK_SUBCATEGORY: LocationSubcategory = {
  id: "poi",
  label: "Point of interest",
  icon: MapPin,
  tokens: [],
};

/** Normalise one raw type tag: lowercase, strip leading '#' / '//'. */
export function normalizeMapType(raw: string): string {
  return raw.toLowerCase().replace(/^(#|\/\/)+/, "").trim();
}

/**
 * Metadata-only tags that never describe a kind of place (floor/level tags,
 * review flags, duplicate markers, author tags). They are skipped when
 * picking a subcategory so a real type on the same entry wins.
 */
const IGNORED_TOKENS = new Set([
  "l1",
  "l2",
  "l3",
  "l4",
  "l5",
  "l6",
  "l7",
  "l8",
  "enterable",
  "unconfirmed",
  "demolished",
  "closed",
  "reused",
  "mirrored",
  "gtav",
  "fictional",
  "cancelled",
  "scarface",
  "badboys",
  "dexter",
  "fence",
]);

export function locationSubcategoryForTypes(
  types: string[],
): LocationSubcategory {
  // GTADB marks in-game services with '#'. "#fence" is the stolen-goods
  // buyer; a bare "fence" tag is an old physical-fence note and stays ignored.
  const tokens = types
    .map((raw) => (raw.trim().toLowerCase() === "#fence" ? "fence-shop" : normalizeMapType(raw)))
    .filter((t) => t && !IGNORED_TOKENS.has(t) && !t.startsWith("//") && !t.startsWith("@") && !t.startsWith("duplicate-of") && !t.startsWith("doesnt"));
  if (!tokens.length) return FALLBACK_SUBCATEGORY;
  for (const sub of LOCATION_SUBCATEGORIES) {
    if (sub.tokens.some((token) => tokens.includes(token))) return sub;
  }
  return FALLBACK_SUBCATEGORY;
}

const IslandIcon = createLucideIcon("Island", [
  ["path", { d: "M3 16c2-1.8 4.7-2.7 9-2.7s7 .9 9 2.7M7 13.6c.5-3 2.3-5.5 5-7.5M12 6c-2.5-.6-4.7 0-6 1.7M12 6c.4-1.8 1.7-3 3.4-3.4M12 6c2.1-.2 3.8 1 4.5 3", key: "island" }],
  ["path", { d: "M3 20c1.5 0 2.4-.7 3-.7s1.5.7 3 .7 2.4-.7 3-.7 1.5.7 3 .7 2.4-.7 3-.7 1.5.7 3 .7", key: "water" }],
]);

const explorerSymbols = [
  { id: "city", label: "City or town", icon: Building2, tone: "city", match: /\bcity hall\b/i },
  { id: "district", label: "District", icon: Landmark, tone: "city" },
  { id: "beach", label: "Beach", icon: Palmtree, tone: "nature" },
  { id: "island", label: "Island", icon: IslandIcon, tone: "water" },
  { id: "wetland", label: "Wetlands", icon: Waves, tone: "water" },
  { id: "mountain", label: "Mountain or park", icon: Mountain, tone: "nature" },
  { id: "market", label: "Market", icon: ShoppingBasket, tone: "food", match: /\b(?:flea market|market hall)\b/i },
  { id: "cafe", label: "Café", icon: Coffee, tone: "food", match: /\b(?:coffee|caf[eé])\b/i },
] as const;

const explorerTones: Record<string, string> = {
  airport: "transport", train: "transport", metro: "transport", bus: "transport", transportation: "transport",
  marina: "water", restaurant: "food", fastfood: "food", bar: "food", supermarket: "food",
  natural: "nature", hotel: "lodging", safehouse: "lodging", residential: "lodging",
};

// Some imported records only have an access flag or a generic retail tag.
const namedLandmarkTypes = [
  [/\b(?:airfield|air station|airport|vcia|control tower)\b/i, "airport"],
  [/\b(?:tunnel|bridge|highway)\b/i, "transportation"],
  [/\b(?:marina|boatworks|boatyard|docks?|cruise terminal|port vice city)\b/i, "marina"],
  [/\b(?:hotel|motel|inn|resort)\b/i, "hotel"],
  [/\bmetro(?:mover)? station\b/i, "metro"],
  [/\b(?:train|railway) station\b/i, "train"],
  [/\b(?:burger shot|pizzeria|pizza)\b/i, "fastfood"],
  [/\b(?:waffles|restaurant|diner|grill)\b/i, "restaurant"],
  [/\b(?:pharmacy|drugstore)\b/i, "pharmacy"],
] as const;

export function explorerLocationSymbol(name: string, types: string[]) {
  const explicit = explorerSymbols.find((symbol) =>
    types.includes(symbol.id) || ("match" in symbol && symbol.match.test(name)));
  if (explicit) return explicit;

  const tag = namedLandmarkTypes.find(([pattern]) => pattern.test(name))?.[1];
  const subcategory = locationSubcategoryForTypes(tag ? [tag, ...types] : types);
  if (subcategory.id === "poi" || subcategory.id === "public") {
    return { id: subcategory.id, label: "Landmark", icon: Compass, tone: "city" };
  }
  return { ...subcategory, tone: explorerTones[subcategory.id] ?? "city" };
}

/**
 * Subcategories hidden by default on first load: the generic / noisy ones
 * that would drown the map (untyped records, housing, generic shops and
 * roads, industrial yards). The user can turn any of them back on.
 */
export const DEFAULT_HIDDEN_SUBCATEGORIES: string[] = [
  "residential",
  "retail",
  "transportation",
  "industrial",
  "public",
  "utilities",
  // Noisy generic kinds that drown the first load (nature spots,
  // government buildings, bus stops, generic leisure). The user can
  // turn any of them back on in the filter sidebar.
  "natural",
  "government",
  "bus",
  "leisure",
];

/**
 * Kinds of place read from the name, for the many landmarks that have a name but
 * no usable type. Used by the full map only.
 */
const NAMED_KINDS: (LocationSubcategory & { match: RegExp })[] = [
  { id: "parking", label: "Parking", icon: SquareParking, tokens: [], match: /\bparking\b|^p$|\bvalet\b/i },
  { id: "fire", label: "Fire station", icon: Flame, tokens: [], match: /\bfire (?:station|rescue|dep|house)|\bfirehouse\b/i },
  { id: "church", label: "Church or temple", icon: Church, tokens: [], match: /\b(?:church|chapel|cathedral|temple(?! parks)|synagogue|mosque|ministr(?:y|ies)|iglesia|funeral|cemetery)\b/i },
  { id: "school", label: "School", icon: School, tokens: [], match: /\b(?:school|college|university|academy|kindergarten)\b/i },
  { id: "museum", label: "Museum or gallery", icon: Palette, tokens: [], match: /\b(?:museum|gallery|mural|art (?:center|centre))\b/i },
  { id: "library", label: "Library", icon: Library, tokens: [], match: /\blibrary\b/i },
  { id: "post", label: "Post and parcels", icon: Mail, tokens: [], match: /\b(?:post office|go postal|postal|courier|parcel|mail service)\b/i },
  { id: "clinic", label: "Clinic", icon: Stethoscope, tokens: [], match: /\b(?:clinic|medical|dentist|dental|doctor|health|veterinar\w*|surgery|surgeon)\b/i },
  { id: "laundry", label: "Laundry", icon: WashingMachine, tokens: [], match: /\b(?:laundry|laundromat|laundrette|cleaners|wash haus)\b/i },
  { id: "cafe", label: "Café", icon: Coffee, tokens: [], match: /\b(?:coffee|caf[eé]|espresso|tea house|juice)\b/i },
  { id: "bakery", label: "Bakery", icon: Croissant, tokens: [], match: /\b(?:bakery|donuts?|doughnuts?|panader[ií]a|cupcakes?)\b/i },
  { id: "eatery", label: "Restaurant", icon: ChefHat, tokens: [], match: /\b(?:restaurant|kitchen|diner|grill|seafood|pizz(?:a|eria)|taco\w*|burger\w*|chicken|sushi|bbq|barbecue|steak\w*|bistro|cuisine|foods?|sandwich\w*|waffles?|eatery|cantina|noodles?|deli|oysters|tapas|creps?|grilled cheese|flamingrill)\b/i },
  { id: "auto", label: "Car repair and sales", icon: CarFront, tokens: [], match: /\b(?:autocare|auto|autos|motors?|tires?|tyres?|used cars|car sales|dealership|mechanic\w*|customs|collision|muffler|towing|rental|motorsports|rent-a-car)\b/i },
  { id: "hardware", label: "Hardware and repairs", icon: Hammer, tokens: [], match: /\b(?:hardware|repair|salvage|tools?|glass services|plumbing|electric(?:al)?|appliances|lumber|scrap\w*|junkyard)\b/i },
  { id: "fishing", label: "Bait and tackle", icon: Fish, tokens: [], match: /\b(?:bait|tackle|fishing|fish market)\b/i },
  { id: "boats", label: "Boats and docks", icon: Sailboat, tokens: [], match: /\b(?:marina|pier|docks?|boat\w*|yacht\w*|jetty|wharf|harbou?r|ramp|sailing|dry dock|cruise|shipyard|sea port|berth|breakwater|coast guard)\b/i },
  { id: "wreck", label: "Wreck", icon: Skull, tokens: [], match: /\b(?:wreck|shipwreck|derelict|crash site)\b/i },
  { id: "ship", label: "Ship", icon: Ship, tokens: [], match: /\b(?:ship|ferry|vessel|barge|tanker)\b/i },
  { id: "mast", label: "Tower or mast", icon: RadioTower, tokens: [], match: /\b(?:radio|mast|antenna|radar|water tower|control tower|lighthouse|observatory|transmitter)\b/i },
  { id: "sign", label: "Sign", icon: Signpost, tokens: [], match: /\b(?:sign|billboard|entrance|gate|guard ?(?:booth|house)|checkpoint)\b/i },
  { id: "news", label: "Media", icon: Newspaper, tokens: [], match: /\b(?:news|press|studios?|tv|television|broadcast\w*)\b/i },
  { id: "beach", label: "Beach", icon: Palmtree, tokens: [], match: /\b(?:beach access|beach|sandbars?|lifeguard tower)$/i },
  { id: "water", label: "Water", icon: Waves, tokens: [], match: /(?<!\bon the )\b(?:lake|river|creek|canal|bay|swamp|lagoon|reservoir|spring|pond|bight|sound|pool|falls)$/i },
  { id: "hill", label: "Hill or mountain", icon: Mountain, tokens: [], match: /^mount \w|\b(?:mountain|hill|peak|canyon|ridge|cave|quarry)$/i },
  { id: "park", label: "Park", icon: Trees, tokens: [], match: /\b(?:park|gardens?|playground|square|nature|preserve|orchard|farm|trail|campground|camp)\b/i },
];
/** Names that clearly belong to an existing kind. */
const NAMED_TYPES: [RegExp, string][] = [
  [/^turn\b/i, "racetrack"],
  [/\bcar wash\b/i, "carwash"],
  [/\b(?:binco|suburban)\b/i, "clothes"],
  [/\bbean machine\b/i, "restaurant"],
  [/\b(?:police|sheriff|v?cpd)\b/i, "police"],
  [/\bhospital\b/i, "hospital"],
  [/\b(?:prison|jail|correctional)\b/i, "jail"],
  [/\b(?:pharmacy|drugstore)\b/i, "pharmacy"],
  [/\b(?:bank|credit union|fleeca|lombank)\b/i, "bank"],
  [/\bpawn\b/i, "pawn"],
  [/\b(?:jewel\w*|diamonds?)\b/i, "jewels"],
  [/\b(?:liquor|wine)\b/i, "liquor"],
  [/\b(?:bar|pub|tavern|saloon|brewery|lounge)\b/i, "bar"],
  [/\b(?:nightclub|disco)\b/i, "nightclub"],
  [/\b(?:barber\w*|salon|hair|cutz|nails|beauty|spa)\b/i, "hair"],
  [/\btattoos?\b/i, "tattoos"],
  [/\b(?:gym|fitness|boxing)\b/i, "gym"],
  [/\b(?:golf|links)\b/i, "golf"],
  [/\b(?:cinema|theat(?:er|re)|movies)\b/i, "cinema"],
  [/\b(?:supermarket|grocer\w*|organic food market)\b/i, "supermarket"],
  [/\b(?:mini ?mart|food mart|mart|24.?7|megamart|convenience)\b/i, "convenience"],
  [/\b(?:clothing|fashion|apparel|boutique|suits?|outfitters)\b/i, "clothes"],
  [/\bshoes?\b/i, "shoes"],
  [/\b(?:souvenirs?|gifts?|emporium)\b/i, "souvenirs"],
  [/\b(?:electronics|phones?|computers?)\b/i, "electronics"],
  [/\b(?:gas|fuel|oil|petrol)\b/i, "gas"],
  [/\b(?:airfield|airport|airstrip|runway|hangars?|aviation|seaplane|helipad|air station)\b/i, "airport"],
  [/\bmetro(?:mover)?\b/i, "metro"],
  [/\b(?:train|rail\w*) (?:station|depot)\b/i, "train"],
  [/\b(?:bridge|tunnel|interchange|bus loop|intersection|highway|overpass|causeway|toll\w*|roundabout|crossing)\b/i, "transportation"],
  [/\b(?:hotel|motel|inn|resort|lodge|aparthotel|hostel)\b/i, "hotel"],
  [/\b(?:apartments?|apts|condo\w*|residences?|villas?|house|home|mansion|heights|trailer|cottage|cabin|mobile homes?|lofts?|manor|estates?|flats?|shack)\b/i, "residential"],
  [/\b(?:city hall|court\w*|county|embassy|town hall|visitor center|department|monument|memorial)\b/i, "government"],
  [/\b(?:warehouse|factory|storage|distribution|industr\w*|logistics|shipping|refinery|crane|depot|plant|mill|works|mining|aggregates|supply|supplies|freight|citrus|packing)\b/i, "industrial"],
  [/\b(?:construction|empty lot|site office)\b/i, "construction"],
  [/\b(?:power|substation|pump\w*|utility|sewage|drain|dam)\b/i, "utilities"],
  [/\b(?:office\w*|building|tower|center|centre|hq|financial|capital|law firm|law group|insurance|realty|real estate|holdings|partners|associates|consult\w*|agency|unlimited)\b/i, "office"],
  [/\b(?:shop|store|market|mall|antiques|florist|flowers|pets?|smoke|vape|books?|furniture|toys|sports|trading)\b/i, "retail"],
  [/\b(?:club|arcade|bowling|casino|stadium|arena|oceanarium|speedway|raceway)\b/i, "leisure"],
  [/\b(?:key|island|islands|keys)$/i, "natural"],
];
const ISLAND: LocationSubcategory = { id: "island", label: "Island or key", icon: Palmtree, tokens: [] };
/** Names that say what a place is more surely than its listed type. In-game service tags still win. */
const SURE_NAMES: [RegExp, string][] = [
  [/\b(?:car park|parking (?:lot|garage))\b/i, "parking"],
  [/\bsign$/i, "sign"],
  [/\b(?:ammu.?nation|gun supply|gunsmith|firearms|outlet guns)\b/i, "guns"],
  [/\b(?:sheriff(?:'s)?|police (?:station|department))\b/i, "police"],
  [/\b(?:church|praise)\b/i, "church"],
  [/\b(?:(?:radio|cell|water|watch|broadcast|radar) tower|radio mast|lighthouse|weather radar|radar (?:station|base))$/i, "mast"],
  [/\b(?:substation|transformer station|power plant)\b/i, "utilities"],
  [/^fleeca field$|\bopera house\b|\bamphitheater\b/i, "events"],
  [/\bfood mart$/i, "convenience"],
  [/\b(?:animal hospital|veterinary|dentistry)\b/i, "clinic"],
  [/\bseashark\b|\bmarine repair\b/i, "boats"],
  [/\bstrip club\b/i, "stripclub"],
  [/\bbasketball courts?\b/i, "leisure"],
  [/\b(?:food (?:market|store)|groceries)\b/i, "supermarket"],
  [/\b(?:bean machine|coffee|caf[eé])\b/i, "cafe"],
  [/\bnail bar\b/i, "hair"],
  [/\btire co\b/i, "auto"],
  [/\b(?:shopping plaza|minimall)\b/i, "retail"],
  [/\b(?:foot|train )bridge$/i, "transportation"],
  [/^lake\b|\S \b(?:lake|bayou|basin|pass)$/i, "water"],
];
const NATURE_NAMES: [RegExp, string][] = [
  [/\b(?:mount|mountain|hills?|ridge|canyon)\b/i, "hill"],
  [/\b(?:lake|river|creek|canal|bay|sound|inlet|straits|gulf|ocean|cove|reservoir|waterfall|swamp|bight)\b/i, "water"],
  [/\b(?:keys?|islands?|sandbars|peninsula)\b/i, "island"],
  [/\bpark\b/i, "park"],
];
const NAMED_PLACE: LocationSubcategory = { id: "building", label: "Named building or place", icon: Building, tokens: [] };
export const PLACE_KINDS: LocationSubcategory[] = [...LOCATION_SUBCATEGORIES, ...NAMED_KINDS, ISLAND, NAMED_PLACE];
const kindById = new Map(PLACE_KINDS.map((kind) => [kind.id, kind]));

/** The best kind for a place: in-game service tags first, then a clear name, then the listed type. */
export function placeKind(rawName: string, types: string[]): LocationSubcategory {
  const name = rawName.replace(/^["“\s]+|["”?\s]+$/g, "");
  const typed = locationSubcategoryForTypes(types);
  const service = types.some((type) => type.startsWith("#")) && !["landmark", "poi"].includes(typed.id);
  const sure = SURE_NAMES.find(([match]) => match.test(name))?.[1]
    ?? (typed.id === "natural" ? NATURE_NAMES.find(([match]) => match.test(name))?.[1] : undefined);
  const coffee = sure === "cafe" && ["restaurant", "fastfood"].includes(typed.id);
  if (sure && (!service || coffee) && typed.id !== "airport") return kindById.get(sure) ?? typed;
  const vague = ["poi", "public", "retail", "transportation", "leisure", "industrial"].includes(typed.id);
  if (!vague) return typed;
  const kind = NAMED_KINDS.find(({ match }) => match.test(name));
  const known = NAMED_TYPES.find(([match]) => match.test(name))?.[1];
  // "Beach Hotel" is a hotel, "Marina Warehouse" a warehouse: weak words lose to clear ones.
  const weak = kind && ["park", "water", "beach", "hill", "sign", "news", "museum", "boats", "ship", "mast"].includes(kind.id);
  const byType = known && LOCATION_SUBCATEGORIES.find(({ id }) => id === known);
  if (kind && !(weak && byType && !(["natural", "transportation", "leisure"].includes(byType.id) || (byType.id === "office" && kind.id !== "water")))) return kind;
  if (byType) return byType;
  return typed.id === "poi" || typed.id === "public" ? NAMED_PLACE : typed;
}
