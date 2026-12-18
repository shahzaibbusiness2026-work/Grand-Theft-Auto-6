export type RegionImage = {
  src: string;
  alt: string;
  caption: string;
};

export const ROCKSTAR_LEONIDA_MAP_URL = "https://www.rockstargames.com/VI/media/artwork-wallpapers";
export const ROCKSTAR_LEONIDA_PLACES_URL = "https://www.rockstargames.com/VI/only-in-leonida";
export const ROCKSTAR_LEONIDA_SCREENSHOTS_URL = "https://www.rockstargames.com/VI/media/screenshots";

export type RegionPage = {
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  hero: string;
  heroAlt: string;
  heroSource: string;
  tagline: string;
  intro: string[];
  images: RegionImage[];
  confirmed: string[];
  notConfirmed: string[];
  related: { label: string; href: string }[];
};

export const REGION_PAGES: RegionPage[] = [
  {
    slug: "vice-city",
    name: "Vice City",
    title: "Vice City in GTA 6",
    seoTitle: "Vice City in GTA 6: Official Details",
    seoDescription:
      "Explore Rockstar's confirmed Vice City details, including Ocean Beach, Little Cuba and VC Port. Exact district boundaries remain unconfirmed.",
    hero: "/img/gta-6-vice-city-aerial-trailer.jpg",
    heroAlt: "Aerial view of a crowded Vice City beach with hotel towers behind it",
    heroSource: "Official GTA VI trailer frame (Rockstar Games)",
    tagline: "Beaches, neighbourhoods and the harbour",
    intro: [
      "Vice City puts several kinds of neighbourhood within a short drive. Use Ocean Beach for the beachfront hotels, Little Cuba for the bakeries and VC Port for the cruise docks. These are names Rockstar publishes for the city.",
      "The trailers offer street-level views by day and at night. For route planning, head to the community map and check whether the pin is linked to a primary source or based on a community placement.",
    ],
    images: [],
    confirmed: [
      "Ocean Beach: pastel art deco hotels and bright white sands — Rockstar, Only in Leonida.",
      "Little Cuba: bustling panaderías — Rockstar, Only in Leonida.",
      "Tisha-Wocka flea market: bootleg brands — Rockstar, Only in Leonida.",
      "VC Port: “the cruise ship capital of the world” — Rockstar, Only in Leonida.",
      "Neon-soaked streets at night and packed beaches with lifeguard towers — observed in official trailers.",
    ],
    notConfirmed: [
      "County names and road numbers — community-mapped from signage, not Rockstar text.",
      "Fan-mapped venues from real-Miami counterparts (e.g. Sahara Arena, Galina Ballet Opera House) — not Rockstar names.",
      "Malibu Club — explicitly not confirmed for GTA VI.",
      "Exact district boundaries and the coordinates of community pins remain unverified here.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "Leonida Keys", href: "/regions/leonida-keys" },
      { label: "GTA VI World: Nature & Environment", href: "/gta-6-world/nature-environment" },
      { label: "Where to order food in Vice City", href: "/gta-6-world/restaurants-food" },
      { label: "Hotel interiors and access", href: "/gta-6-world/hotels-motels" },
      { label: "Interactive Vice City map", href: "/map?view=vice-city" },
      { label: "Locations", href: "/locations" },
    ],
  },
  {
    slug: "leonida-keys",
    name: "Leonida Keys",
    title: "Leonida Keys in GTA 6",
    seoTitle: "GTA 6 Leonida Keys: Official Details",
    seoDescription:
      "Explore GTA 6’s Leonida Keys, including Jason’s Chapter 1 safehouse on the Key Lento waterfront. See the region and open the house pin.",
    hero: "/img/regions/leonida-keys-boats.webp",
    heroAlt: "Boats and yachts on the water in the Leonida Keys",
    heroSource: "IGTA screenshot archive — official GTA VI screenshot",
    tagline: "Island roads and boatyards",
    intro: [
      "Bridges connect the islands of the Leonida Keys. Look for low waterfront buildings, working boatyards and small roadside businesses in Rockstar’s location material. The Keys also provide the setting for Jason’s arrangement with Brian Heder.",
      "The community map puts Jason’s Chapter 1 home beside Gambit Bay on Key Lento. Use the house pin as a navigation aid. Jason’s accommodation is introduced through the story.",
    ],
    images: [
      {
        src: "/img/regions/leonida-keys-street.jpg",
        alt: "A Keys street with a woman on a mobility scooter and an iguana crossing the road",
        caption:
          "Keys street life: an iguana crossing the road in front of a food truck (official screenshot rehost).",
      },
    ],
    confirmed: [
      "Tropical archipelago of bridge-linked islands — Rockstar, Only in Leonida.",
      "Relaxed waterfront homes and heavy boat activity — Rockstar description; bridge crossings and stilt housing appear in trailers.",
      "Rockstar describes a relaxed nightlife scene in the Keys. Its location profile leaves individual bars unnamed.",
      "Jason's story begins in the Keys; Brian Heder's boat yard is here — Rockstar character copy.",
    ],
    notConfirmed: [
      "Community pin coordinates and proposed identifications for islands remain unverified here.",
      "Individual named Keys bars — none named by Rockstar.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "Jason’s house on the map", href: "/map?place=jasons-house" },
      { label: "Vice City", href: "/regions/vice-city" },
      { label: "Grassrivers", href: "/regions/grassrivers" },
      { label: "GTA VI World: Nature & Environment", href: "/gta-6-world/nature-environment" },
    ],
  },
  {
    slug: "grassrivers",
    name: "Grassrivers",
    title: "Grassrivers in GTA 6",
    seoTitle: "GTA 6 Grassrivers: Official Details",
    seoDescription:
      "Explore Rockstar's description of Grassrivers' wetlands and mangroves. Exact region borders and some community map placements remain unverified.",
    hero: "/img/regions/grassrivers-airboat.jpg",
    heroAlt: "An airboat in dark wetland water surrounded by lily pads and alligators",
    heroSource: "Rockstar Games official CDN — official screenshot",
    tagline: "Wetlands and narrow waterways",
    intro: [
      "In Grassrivers, water is the main feature. The official images show low mangroves, shallow channels and wetland wildlife. Rockstar’s airboat images give a sense of the terrain visitors will see here.",
      "The visual evidence also shows buildings on stilts. Compare the view with the wildlife guide before relying on any individual animal sighting as a repeatable spawn.",
    ],
    images: [],
    confirmed: [
      "Primordial wetlands of mangroves and flooded plains — Rockstar, Only in Leonida.",
      "Airboats as a signature vehicle — Rockstar description and official screenshots.",
      "Stilt towns in the wetlands — reported from official screenshots and trailer imagery.",
      "Ecosystem context: 170+ animal species, 60+ bird types, 30+ land mammals (Rockstar via Game Informer).",
    ],
    notConfirmed: [
      "“Everglades” — a fan and press comparison; Rockstar's word is “wetlands.”",
      "The exact boundary between Grassrivers and Port Gellhorn remains unverified here.",
      "Watson Bay as a Grassrivers stilt settlement — community placement from trailer geography, not Rockstar text.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "American Alligator", href: "/wildlife/american-alligator" },
      { label: "GTA VI World: Animals & Wildlife", href: "/gta-6-world/animals-wildlife" },
      { label: "GTA VI World: Nature & Environment", href: "/gta-6-world/nature-environment" },
    ],
  },
  {
    slug: "port-gellhorn",
    name: "Port Gellhorn",
    title: "Port Gellhorn in GTA 6",
    seoTitle: "GTA 6 Port Gellhorn: Official Details",
    seoDescription:
      "Rockstar describes Port Gellhorn as Leonida's forgotten coast. Review the official details and keep fan-mapped places separate.",
    hero: "/img/regions/port-gellhorn-starlet-motel.webp",
    heroAlt: "The Starlet Motel neon sign at dusk in Port Gellhorn",
    heroSource: "GTA Vice screenshot archive — official GTA VI screenshot",
    tagline: "Roadside motels and commercial strips",
    intro: [
      "Port Gellhorn grew around tourism, and the remaining motels and commercial strips still shape the way the town looks. Use the Starlet Motel’s neon sign as a visual reference when comparing the promotional footage with the area guide.",
      "The characters are shown around the motel in Rockstar’s material. The hotel guide tracks separate evidence for scripted interiors and practical room access.",
    ],
    images: [],
    confirmed: [
      "Rockstar’s location profile focuses on a former resort area with inexpensive lodging and buildings left over from tourism.",
      "Starlet Motel: roadside motel with tall neon sign; motel-room scenes in Trailer 1 (~1:12), Trailer 2 (1:54 and 2:25), official screenshot and artwork — observed in official trailers and screenshots.",
      "Delights / Delights Cabaret: second strip club, less premium than Jack of Hearts — shown in official screenshots and trailers.",
      "Storefront signage (Hank's Waffles, Gellhorn Roadhouse, Port Gellhorn Pawn & Gun, Uncle Jack's Liquor) — observed in trailers; robberies at Uncle Jack's Liquor (Trailer 1 closing) and a flee scene from Pawn & Gun are observed trailer actions, not confirmed gameplay systems.",
    ],
    notConfirmed: [
      "Starlet Motel as a safehouse, stayable or purchasable property — its role beyond a story location is not confirmed by Rockstar.",
      "Easy Inn and Ocean View Hotel — community sources / rumored only.",
      "Any property-buying, hotel-stay, or room-rental system — none confirmed by Rockstar.",
      "“Grassrivers Hideout” — pure speculation, excluded.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "GTA VI World: Hotels & Motels", href: "/gta-6-world/hotels-motels" },
      { label: "GTA VI World: Restaurants & Food", href: "/gta-6-world/restaurants-food" },
      { label: "Port Gellhorn article", href: "/news/gta-6-port-gellhorn-forgotten-coast-guide" },
    ],
  },
  {
    slug: "ambrosia",
    name: "Ambrosia",
    title: "Ambrosia in GTA 6",
    seoTitle: "GTA 6 Ambrosia: Official Details",
    seoDescription:
      "Rockstar identifies Ambrosia's sugar refinery and local biker presence. Details beyond its official description need attributed reporting.",
    hero: "/img/regions/ambrosia-refinery.webp",
    heroAlt: "The Allied Crystal sugar refinery at sunset in Ambrosia",
    heroSource: "OutlawDB — official GTA VI imagery (refinery)",
    tagline: "The refinery and the biker scene",
    intro: [
      "Allied Crystal’s refinery is a useful landmark for Ambrosia. Rockstar presents it as a local employer and connects the town’s culture to a biker gang. The industrial setting and the clubhouse scenes offer two different ways to recognize the area.",
      "Game Informer reporting identifies the gang as the First Chapter and gives context for the Thirsty Wolf. Our faction guide marks which details come from that reporting and which come from the published images.",
    ],
    images: [],
    confirmed: [
      "Allied Crystal sugar refinery provides the jobs — Rockstar, Only in Leonida.",
      "Rockstar presents the local bikers as a social force in Ambrosia.",
      "The First Chapter: motorcycle gang based in Ambrosia; Thirsty Wolf appears to serve as a hangout; members wear rank-marking clothing and badges, including a Sergeant-at-Arms — Game Informer via press reports. The rank marker is a visual detail in a screenshot, not a confirmed system.",
      "The Thirsty Wolf interior appears in Game Informer's 12 exclusive screenshots — “gang hangout” is press characterization, not a Rockstar statement.",
    ],
    notConfirmed: [
      "Gang name variants (“Final Chapter”) — inference only; Rockstar has not named the gang beyond the GI reporting.",
      "Gang rivalries, territories, and hierarchies as a gameplay system — not confirmed.",
      "Lost MC presence in GTA VI — press notes the Ambrosia gang appears different from the Lost MC; presence is not confirmed.",
      "Real-world gang counterparts — fan theory; Rockstar has never named a real gang as a model.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "GTA VI World: Gangs & Factions", href: "/gta-6-world/gangs-factions" },
      { label: "Mount Kalaga", href: "/regions/mount-kalaga" },
    ],
  },
  {
    slug: "mount-kalaga",
    name: "Mount Kalaga",
    title: "Mount Kalaga in GTA 6",
    seoTitle: "GTA 6 Mount Kalaga: Official Details",
    seoDescription:
      "Rockstar describes Mount Kalaga as a northern landmark with hunting, fishing and off-road trails. Its exact map position remains unknown.",
    hero: "/img/regions/mount-kalaga-kayak.webp",
    heroAlt: "A kayaker on a river under a train bridge in Mount Kalaga backwoods",
    heroSource: "GTAFinder screenshot archive — official GTA VI screenshot",
    tagline: "Forest roads, rivers and trails",
    intro: [
      "Mount Kalaga marks the northern edge of the state in Rockstar’s description. Its published outdoor activities include hunting, fishing and off-road driving. In the gallery, the river and railway bridge offer practical landmarks for recognizing the area.",
      "The landscape includes wooded slopes, a canyon and river access. Use the region guide for the published details and the community map for provisional positions.",
    ],
    images: [],
    confirmed: [
      "National landmark on the state's northern border — Rockstar, Only in Leonida. Rockstar's media gallery also uses the name Mount Kalaga National Park.",
      "Prime hunting, fishing, and off-road trails — Rockstar, Only in Leonida.",
      "Pine forests, winding rivers clear enough for kayaking, a canyon, off-road trails — Rockstar description and official screenshots.",
      "Rockstar’s profile mentions secluded communities in the forest.",
    ],
    notConfirmed: [
      "Real-world parallels (Providence Canyon, Suwannee River, Table Rock) — press and fan comparisons, not Rockstar statements.",
      "The exact boundaries and coordinates of community pins remain unverified here.",
    ],
    related: [
      { label: "All six regions", href: "/regions" },
      { label: "Ambrosia", href: "/regions/ambrosia" },
      { label: "GTA VI World: Nature & Environment", href: "/gta-6-world/nature-environment" },
      { label: "GTA VI World: Weather & Climate", href: "/gta-6-world/weather-climate" },
    ],
  },
];

export function getRegionPage(slug: string): RegionPage | undefined {
  return REGION_PAGES.find((p) => p.slug === slug);
}
