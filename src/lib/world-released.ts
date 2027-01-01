import type { RetailWorldEntry, WorldCategory } from "./gta-world";

/**
 * World pages rewritten for the finished game (1 Jan 2027). Each entry links its
 * source, and the lists of places are counted from our own map.
 */
export type WorldPlaces = { title: string; intro: string; kinds: readonly string[]; chains?: number };
type Released = Partial<Pick<WorldCategory, "title" | "seoTitle" | "seoDescription" | "intro" | "retail" | "notConfirmed" | "related">> & {
  places?: WorldPlaces[];
  table?: { title: string; intro: string; head: string[]; rows: string[][] };
};

const reviewedOn = "2027-01-01";
const played = (name: string, observation: string, source: string, sourceHref: string): RetailWorldEntry =>
  ({ name, observation, source, sourceHref, tier: "Observed in retail gameplay" });
const rockstar = (name: string, observation: string, source: string, sourceHref: string): RetailWorldEntry =>
  ({ name, observation, source, sourceHref, tier: "Rockstar confirmed" });

const gangSource = "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-illegal-operations-list-all-gangs-and-hideouts/";
const NOT_ENTERABLE = "Having a pin does not mean you can walk in: the map data records the sign and the building, not the door.";

export const RELEASED_WORLD: Record<string, Released> = {
  "restaurants-food": {
    places: [{
      title: "Every named place to eat and drink, by town",
      intro: `Our map has {total} named restaurants, cafés, takeaways and bars. Pick a town, then tap a name to open its pin. ${NOT_ENTERABLE}`,
      kinds: ["fastfood", "restaurant", "eatery", "cafe", "bakery", "icecream", "bar"],
    }],
    notConfirmed: [
      "Which of these places serve food you can buy. We list an order route only where a walkthrough shows it.",
      "Opening hours and full menus.",
    ],
  },
  "tv-shows-media": {
    notConfirmed: [
      "Show names come from coverage of the finished game, not a Rockstar list. Gfinity and Inverse disagree on the Macca show’s title.",
      "Episode counts and broadcast times.",
      "The Xbox buttons for the TV. The controls above are from a PS5 walkthrough.",
    ],
  },
  "hotels-motels": {
    places: [{
      title: "Every named hotel and motel, by town",
      intro: `Our map has {total} of them, most on the Ocean Beach strip. Tap a name to see where it stands. ${NOT_ENTERABLE}`,
      kinds: ["hotel"],
    }],
  },
  "weather-climate": {
    title: "GTA 6 Weather",
    seoTitle: "GTA 6 Weather: Rain, Storms and Hurricanes",
    seoDescription: "How weather works in GTA 6: where it rains, what storms do to boats and planes, how to unlock hurricanes, and the Cycle Weather cheat.",
    intro: "Weather in GTA 6 is local: it can rain on one town while the next stays sunny. You get sun, rain, thunderstorms and fog from the start. Hurricanes are different, because you unlock them with a side mission near Lake Leonida. To choose the weather yourself, finish the story and use the Cycle Weather cheat.",
    retail: {
      title: "How the weather works",
      reviewedOn,
      entries: [
        rockstar("Rain and storms are local", "Rockstar told Game Informer that one area can be wet while another is dry, and that puddles stay after a shower.", "Game Informer on storms and hurricanes", "https://gameinformer.com/exclusive/2026/09/28/exclusive-grand-theft-auto-vi-features-tropical-storms-and-hurricanes"),
        played("Yes, it rains", "Early players said it never rained. Kotaku checked and found rainstorms, thunderstorms and fog in the finished game.", "Kotaku on thunderstorms in GTA 6", "https://kotaku.com/yes-despite-what-some-say-online-there-are-thunderstorms-in-gta-6-2001000112"),
        played("How to unlock hurricanes", "Break into Paranoid Freddie’s compound above Lake Leonida. He gets in touch a few in-game days later and asks you to do it again. That mission, Retest Freddie’s Defenses, brings the hurricane and adds it to the game’s weather.", "Forbes hurricane walkthrough", "https://www.forbes.com/sites/paultassi/2026/11/25/how-to-unlock-hurricane-weather-in-gta-6/"),
        played("What storms change", "Guides report slicker roads, high waves and turbulence. Shelter a boat behind an island or building, and don’t keep a plane in a storm: it takes damage over time.", "GTA Scoop storm guide", "https://gtascoop.com/guides/gta-6-weather-hurricanes/"),
        played("Cycle Weather cheat", "On the D-pad: Down, Right, Up, Down, Right, Up, Right. Each use moves to the next weather type. It unlocks after the story, and cheats switch off trophies and achievements.", "GTABase cheat list", "https://www.gtabase.com/gta-6/gta-6-cheats-ps5-cheat-codes"),
        rockstar("Stuck weather was a bug", "Rockstar’s notes list a fix on 23 November 2026 and another on 30 November for weather that stayed the same or changed too fast. Update the game if yours never changes.", "Rockstar Support launch updates", "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s"),
      ],
    },
    notConfirmed: [
      "How often a hurricane returns once it is unlocked.",
      "Whether the Cycle Weather cheat includes the hurricane.",
      "Exact numbers for grip or braking on wet roads.",
    ],
    related: [
      { label: "Does it snow in GTA 6?", href: "/news/does-it-snow-in-gta-6" },
      { label: "All 61 cheat codes", href: "/news/gta-6-cheat-codes" },
      { label: "Lake Leonida on the map", href: "/map" },
    ],
  },
  "gangs-factions": {
    title: "GTA 6 Gangs and Their Hideouts",
    seoTitle: "All GTA 6 Gangs and Hideouts",
    seoDescription: "The eight named gangs in GTA 6, where each one operates and the hideouts you can rob, plus how the Pest Control trophy counts them.",
    intro: "GTA 6 has eight named gangs. Between them they run 26 hideouts that the game calls Illegal Operations, and a ninth group, Other Criminals, has 13 more. That makes 39 you can rob. Open the map, choose Robberies and filter for Illegal Operations to see the ones you have found.",
    table: {
      title: "Every gang, its area and its hideouts",
      intro: "The PTT Youngin$ Illegal Goods Store in Southside is an extra for Ultimate Edition owners and is not part of the 39.",
      head: ["Gang", "Area", "Hideouts"],
      rows: [
        ["Kingfishers", "Grassrivers swamps", "Fishing Shacks, Sunrise RV Park, Manatee Motel"],
        ["Kolt & Associates", "Port Gellhorn", "Kingpin Bowling, June Warehouse, La Cascara Motel, Brooks Boatworks, Stash House"],
        ["Final Chapter", "Ambrosia", "Farm Fix Meth Lab, Biker Hideout, Hog Stars Garage, Irons Building Supply"],
        ["San4San", "La Perle and Stockyard, Vice City", "Sound4Sound Studio, La Perle Trap House, Illegal Sneaker Trade, JanJak’s Garage, Parlor Apartments"],
        ["Guardia Brothers", "Little Cuba and Balsero, Vice City", "Saber Shipping Yard, Casa Guardia, Saber Shipping Facility"],
        ["PTT Youngin$", "Southside, Vice City", "Southside Trap House, Kamar Devon Community Center"],
        ["M7", "Hamlet, and East Lummox County", "M7 Compound, Weed Grow"],
        ["La Polilla Negra", "Watson Bay and Bobcat Key", "Palmer Fishing Warehouse, Watson Bay Safehouse"],
        ["Other Criminals", "All over Leonida", "Exotic Animals Front, Mill Station Radar Base, Industrial Weed Grow, Slator Towing Inc, Leonida Carrier Warehouse, Cigar Import Front, Chatfield Storage and Logistics, Ocean Beach Lab, Vespucci Mansion, Gas Station Meth Front, Walker Farm, Backroom Weed Front, Carter Mining Boathouse"],
      ],
    },
    retail: {
      title: "What the hideouts count toward",
      reviewedOn,
      entries: [
        played("Pest Control trophy", "Rob one hideout from each group, Other Criminals included. That is nine robberies at the least, and you can still do them after the story.", "The Game Extras hideout guide", "https://thegameextras.com/guides/gta-6-illegal-operations-all-39-gang-hideouts-9-gangs-and-the-pest-control-trophy/"),
        played("When a hideout is done", "Take every key valuable inside. Highlight its icon on the map first to see how many it holds.", "Games.gg hideout list", gangSource),
      ],
    },
    notConfirmed: ["Spelling differs between guides: some write Kolts & Associates, and some add MC to Final Chapter."],
    related: [
      { label: "La Perle Trap House walkthrough", href: "/guides/gta-6-la-perle-trap-house" },
      { label: "Sound4Sound Studio walkthrough", href: "/guides/gta-6-sound4sound-studio" },
      { label: "Weed Grow walkthrough", href: "/guides/gta-6-weed-grow-guide" },
      { label: "Stealth guide, with the Guardia safe codes", href: "/guides/gta-6-stealth-guide" },
    ],
  },
  "clothing-customization": {
    title: "Clothes, Hair and Tattoos in GTA 6",
    seoTitle: "GTA 6 Clothes, Hair and Tattoos: Where to Go",
    seoDescription: "Where to change Jason and Lucia’s look in GTA 6: clothing and shoe shops, salons, barbers and tattoo parlours by town, each with a map pin.",
    intro: "To change how Jason or Lucia looks, open the in-game map, choose Style and pick clothing, hair or tattoos. Branches of the same brand usually sell the same clothes, so one visit per brand is enough. What you buy goes to your wardrobe at home, where you can save up to 15 outfits.",
    retail: {
      title: "Worth knowing before you spend",
      reviewedOn,
      entries: [
        played("67 clothing stores", "Two separate store lists agree on 67, in five types: casual, sportswear, formal, souvenir and swimwear, and thrift.", "Leonida Interactive store list", "https://leonidainteractive.com/wiki/locations/gta-6-clothing-stores/"),
        played("17 hidden tattoo designs", "Scan certain magazines with the WAiNK phone app and the design appears at the tattoo studio.", "GameSpot magazine tattoos guide", "https://www.gamespot.com/articles/gta-6-magazine-tattoos-guide/"),
        played("Two challenges pay you back", "Well Dressed asks you to spend over $5,000 on clothes, and Well Groomed over $1,000 at barbers and salons. Both count toward the Shopping challenges.", "Sportskeeda challenge list", "https://www.sportskeeda.com/esports/all-challenges-gta-6-complete"),
        rockstar("Ultimate Edition shops", "Stock 305, Sara’s Unisex Salon and the Electric Fang Tattoo parlour come with the Ultimate Edition.", "Rockstar Games: GTA VI", "https://www.rockstargames.com/VI"),
      ],
    },
    places: [
      { title: "Clothing and shoe shops, by town", intro: "{total} named shops from our map, including shoe shops, which the game counts separately from the 67. Tap a name to open its pin. Some of them may be storefronts you cannot enter.", kinds: ["clothes", "shoes"] },
      { title: "Barbers, salons and tattoo parlours, by town", intro: "{total} named places from our map. Tap a name to open its pin. Some of them may be storefronts you cannot enter.", kinds: ["hair", "tattoos"] },
    ],
    notConfirmed: ["Prices for each store, and which of the smaller storefronts open their doors."],
    related: [
      { label: "All 67 clothing stores", href: "/guides/gta-6-clothing-stores" },
      { label: "Secret tattoo locations", href: "/guides/gta-6-secret-tattoo-locations" },
      { label: "How to get gloves", href: "/guides/gta-6-how-to-get-gloves" },
    ],
  },
  "in-game-brands-ads": {
    title: "GTA 6 Brands and Chains",
    seoTitle: "GTA 6 Brands: Every Chain, Counted",
    seoDescription: "Every shop, bank, gas station and restaurant chain with two or more sites in GTA 6, counted from our map, with the towns where you’ll find them.",
    intro: "Every brand in GTA 6 is made up. Xero is the biggest gas station name on our map and Fleeca the biggest bank. We counted every shop, bank, gas station and restaurant name that appears at two or more places in Leonida, so you can see which chain is near you.",
    places: [{
      title: "Chains with two or more sites",
      intro: "Counted from the named places on our map, so an unnamed branch is missing here. Tap a brand to open one of its sites.",
      kinds: ["fastfood", "restaurant", "eatery", "cafe", "convenience", "supermarket", "gas", "bank", "clothes", "shoes", "electronics", "pharmacy", "hardware", "retail", "jewels", "liquor", "souvenirs", "pawn"],
      chains: 2,
    }],
    notConfirmed: ["GTADB names these places from signs in the game. Some gas stations carry two names, one for the pumps and one for the shop, and are counted under each."],
    related: [
      { label: "TV shows and channels", href: "/gta-6-world/tv-shows-media" },
      { label: "Restaurants and bars", href: "/gta-6-world/restaurants-food" },
      { label: "Car makers and models", href: "/vehicles" },
    ],
  },
  "nature-environment": {
    title: "Lakes, Islands and Wild Places in Leonida",
    seoTitle: "GTA 6 Nature: Lakes, Islands and Hills on the Map",
    seoDescription: "Every named lake, river, bay, island, hill and park in GTA 6, by county, each with a map pin. Useful for fishing, hunting and boat trips.",
    intro: "Use this page to find a named stretch of water, an island, a hill or a park. It is handy when a guide says “north of Lake Tallaloko” and you don’t know where that is. Mariana County in the south is mostly swamp and water, and the hills are in Lummox and Kelly counties in the north.",
    places: [{
      title: "Named water, islands, hills and parks",
      intro: "{total} places from our map, by county or town. Tap a name to open its pin.",
      kinds: ["water", "hill", "island", "natural", "beach", "park"],
    }],
    notConfirmed: ["Depths and which waters hold which fish."],
    related: [
      { label: "GTA 6 wildlife", href: "/wildlife" },
      { label: "How to get a boat", href: "/guides/gta-6-how-to-get-a-boat" },
      { label: "The six regions", href: "/regions" },
    ],
  },
};
