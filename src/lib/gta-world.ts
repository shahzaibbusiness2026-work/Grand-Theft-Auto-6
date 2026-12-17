import { getWorldMedia } from "./world-media";
import { WORLD_WILDLIFE_CATEGORIES } from "./world-wildlife-categories";

/**
 * GTA VI World hub + category data.
 *
 * Card order, titles and subtitles are exactly the PRD reference copy.
 * Card images are official trailer stills only. Only the
 * entries inside each category page carry evidence labels.
 */

export type EvidenceTier =
  | "Rockstar confirmed"
  | "Observed in official media"
  | "Community identification";

export type WorldCard = {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type WorldSection = {
  id: string;
  title: string;
  color: string;
  icon: "leaf" | "music" | "building" | "users";
  cards: WorldCard[];
};

const WORLD_SECTION_CONTENT: WorldSection[] = [
  {
    id: "nature-wildlife",
    title: "NATURE & WILDLIFE",
    color: "#63E6AD",
    icon: "leaf",
    cards: [
      {
        title: "Animals & Wildlife",
        subtitle: "Alligators, dogs, wild animals and more",
        href: "/gta-6-world/animals-wildlife",
        image: "",
        imageAlt: "",
      },
      {
        title: "Birds",
        subtitle: "Flamingos and wetland birds in official footage",
        href: "/gta-6-world/birds",
        image: "",
        imageAlt: "",
      },
      {
        title: "Mammals",
        subtitle: "Deer and dog sightings with direct sources",
        href: "/gta-6-world/mammals",
        image: "",
        imageAlt: "",
      },
      {
        title: "Marine Life",
        subtitle: "Sea turtle and fish in official screenshots",
        href: "/gta-6-world/marine-life",
        image: "",
        imageAlt: "",
      },
      {
        title: "Nature & Environment",
        subtitle: "Beaches, swamps, forests and islands",
        href: "/gta-6-world/nature-environment",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: sunset over the Grassrivers wetlands",
      },
      {
        title: "Weather & Climate",
        subtitle: "Rain, storms, sunshine and day/night",
        href: "/gta-6-world/weather-climate",
        image: "/img/world/weather-daytime-street.jpg",
        imageAlt: "Trailer still: a sunny daytime street in Vice City",
      },
    ],
  },
  {
    id: "music-media",
    title: "MUSIC & MEDIA",
    color: "#F13AAE",
    icon: "music",
    cards: [
      {
        title: "Radio Stations & Music",
        subtitle: "Radio channels, DJs, playlists and songs",
        href: "/radio",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: dancers on a club stage",
      },
      {
        title: "In-Game Brands & Ads",
        subtitle: "Fictional companies, products and ads",
        href: "/gta-6-world/in-game-brands-ads",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: lit signage on a Leonida street at night",
      },
      {
        title: "Social Media & Apps",
        subtitle: "In-game social platforms and apps",
        href: "/gta-6-world/social-media-apps",
        image: "",
        imageAlt: "",
      },
      {
        title: "TV Shows & Media",
        subtitle: "Television, broadcasts and fictional media",
        href: "/gta-6-world/tv-shows-media",
        image: "/img/world/tv-halloween-horrors-poster.jpg",
        imageAlt: "Trailer still: in-game Halloween Horrors poster art",
      },
    ],
  },
  {
    id: "city-life",
    title: "CITY LIFE",
    color: "#11D6ED",
    icon: "building",
    cards: [
      {
        title: "Restaurants & Food",
        subtitle: "Food outlets, chains and restaurants",
        href: "/gta-6-world/restaurants-food",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: a night street scene in Leonida",
      },
      {
        title: "Hotels & Motels",
        subtitle: "Hotels, resorts, motels and stays",
        href: "/gta-6-world/hotels-motels",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: Vice City skyline at night over the water",
      },
      {
        title: "Properties & Safehouses",
        subtitle: "Houses, apartments and hideouts",
        href: "/properties",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: a daytime street scene in Leonida",
      },
      {
        title: "Nightclubs & Entertainment",
        subtitle: "Clubs, bars, concerts and nightlife",
        href: "/locations",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: outside the Jack of Hearts club in Vice City",
      },
    ],
  },
  {
    id: "people-activities",
    title: "PEOPLE & ACTIVITIES",
    color: "#C756F7",
    icon: "users",
    cards: [
      {
        title: "Gangs & Factions",
        subtitle: "Criminal groups and rival organizations",
        href: "/gta-6-world/gangs-factions",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: bikers riding on a Leonida highway",
      },
      {
        title: "Clothing & Customization",
        subtitle: "Outfits, tattoos, hairstyles and more",
        href: "/gta-6-world/clothing-customization",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: people in street outfits in Vice City",
      },
      {
        title: "Activities & Minigames",
        subtitle: "Fishing, diving, sports and activities",
        href: "/activities",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: mini-golf in Leonida",
      },
      {
        title: "Easter Eggs & Secrets",
        subtitle: "Hidden details, references and mysteries",
        href: "/guides/gta-6-easter-eggs-found-first-24-hours",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "Trailer still: inside a car in Leonida",
      },
    ],
  },
];

export const WORLD_SECTIONS: WorldSection[] = WORLD_SECTION_CONTENT.map(section => ({
  ...section,
  cards: section.cards.map(card => {
    const media = getWorldMedia(card.href);
    return media ? { ...card, image: media.src, imageAlt: media.alt } : card;
  }),
}));

export type WorldEntry = {
  name: string;
  observation: string;
  source: string;
  sourceHref?: string;
  tier: EvidenceTier;
  /** Exact image for THIS entry only. No image = no figure on the card. */
  image?: string;
  imageAlt?: string;
};

export type RetailWorldEntry = Omit<WorldEntry, "tier" | "sourceHref"> & {
  tier: "Observed in retail gameplay";
  sourceHref: string;
};

export type WorldCategory = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  image: string;
  imageAlt: string;
  retail?: {
    title: string;
    reviewedOn: string;
    entries: RetailWorldEntry[];
  };
  /** Honest boundaries: what is NOT confirmed for this category. */
  notConfirmed: string[];
  entries: WorldEntry[];
  related: { label: string; href: string }[];
};

/**
 * World references distinguish official media and community sightings from
 * entries backed by attributed retail gameplay.
 */
const WORLD_CATEGORY_CONTENT: WorldCategory[] = [
  {
    slug: "animals-wildlife",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: a marina on the Leonida Keys",
    title: "Animals & Wildlife",
    seoTitle: "GTA 6 Animals & Wildlife in Leonida",
    seoDescription:
      "Animals spotted in official GTA 6 trailers, from alligators to dogs, with the footage for each sighting — and what each one does and does not confirm.",
    intro:
      "Leonida's wildlife is one of the most freeze-framed parts of the trailers. This page lists animals confirmed by Rockstar, animals visible in official footage, and fan-spotted animals — each labelled. A visible animal is not proof of taming or of any interaction mechanic beyond what is listed here.",
    notConfirmed: [
      "No taming mechanic has been confirmed by Rockstar.",
      "No official full species list has been published; rare animals are deliberately kept secret.",
      "No huntable species list or full hunting mechanics have been confirmed."
    ],
        entries: [
      {
            "name": "American alligator",
            "observation": "Trailer 1 shows one walking into a convenience store, and Grassrivers screenshots show gators swimming around airboats and under a swamp dock at night.",
            "source": "Game Informer cover story, Sept 29, 2026; Trailer 1",
            "tier": "Rockstar confirmed",
            "image": "/img/wildlife/alligator-store.jpg",
            "imageAlt": "An American alligator inside a store in GTA VI Trailer 1"
      },
      {
            "name": "Green iguana",
            "observation": "Named as an invasive species; the Launch Trailer shows a large green iguana crossing a road.",
            "source": "Game Informer cover story, Sept 29, 2026; Trailer 2",
            "tier": "Rockstar confirmed",
            "image": "/img/wildlife/iguana-road.jpg",
            "imageAlt": "A green iguana crossing a road in the GTA VI Launch Trailer"
      },
      {
            "name": "Cane toad, feral cat & rhesus macaque",
            "observation": "Named invasive species present in Leonida; no footage specifics have been published for these three.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Nine-banded armadillo",
            "observation": "Listed as confirmed/invasive in press summaries of Game Informer coverage \u2014 but it does not appear in the directly quoted GI species lists, so its Rockstar-named status is less directly evidenced than the eight named species. \u201cNine-banded\u201d is a press/fan qualifier.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "170+ species, 60+ birds, 30+ land mammals",
            "observation": "Rockstar's totals for Leonida's wildlife; no full roster has been published, and rare animals are deliberately kept secret for players to discover.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Wildlife tracking: Rare, Discoverable, Legendary",
            "observation": "Certain animals can be tracked under Rare, Discoverable, and Legendary categories; Rockstar keeps the identities of the hardest-to-find creatures secret.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Dogs",
            "observation": "A beach dog, a dog Jason pets in the Extended Look (an interaction icon appears), and dogs walking with owners are visible. No breeds are officially named.",
            "source": "Trailers + Extended Look (Aug 27, 2026)",
            "tier": "Observed in official media"
      },
      {
            "name": "POACH wildlife enforcement",
            "observation": "An agency called POACH appears in Trailer 2: an officer in a liveried SUV pursues apparent poachers hauling alligators, and an officer recovers an alligator from a residential pool. Rockstar has not stated the agency's role or any poaching consequences.",
            "source": "Trailer 2",
            "tier": "Observed in official media",
            "image": "/img/wildlife/alligator-pool.jpg",
            "imageAlt": "A POACH officer recovering an alligator from a backyard pool in GTA VI Trailer 1"
      },
      {
            "name": "Fishing",
            "observation": "Jason holds a fishing rod on a boat in an official screenshot, and Jason and Cal Hampton fish together in Trailer 2.",
            "source": "Official screenshot + Trailer 2",
            "tier": "Observed in official media"
      },
      {
            "name": "Hunting",
            "observation": "NPC hunters appear in official screenshots, and hunting earns money according to Rockstar North's Rob Nelson. No huntable species list has been confirmed.",
            "source": "Official screenshots; Famitsu interview",
            "tier": "Observed in official media"
      },
      {
            "name": "Pet python",
            "observation": "Jason and Lucia keep a python in their house, visible in Trailer 2.",
            "source": "Trailer 2 (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Raccoon",
            "observation": "Fan lists claim raccoons digging through trash cans, but trailer attribution conflicts: this site previously said Trailer 2, another fan source says Trailer 1 \u2014 neither attribution is verified. Presence is community-claimed only.",
            "source": "Fan lists (trailer attribution disputed)",
            "tier": "Community identification"
      },
      {
            "name": "Deer herds",
            "observation": "Deer appear in official screenshots, including a hunter with a scoped rifle on an ATV nearby, and a buck in the Game Informer Grassrivers sunrise screenshot. Species is fan analysis (\u201cwhite-tailed\u201d vs \u201cKey deer\u201d \u2014 neither Rockstar-named); \u201cherds\u201d as a behaviour is fan description, not a confirmed mechanic. Whether deer are huntable is not confirmed.",
            "source": "Official screenshots (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Large wild cat stalking deer",
            "observation": "Screenshots show a large cat stalking deer in Mount Kalaga screenshots \u2014 fan-identified as Florida panther/cougar. No cat species is Rockstar-named.",
            "source": "Official screenshots (fan analysis)",
            "tier": "Community identification"
      },
      {
            "name": "Dead small wildcat at Grassrivers dock",
            "observation": "A dead small wildcat lies on a cooler at a Grassrivers airboat dock in a May 2025 official screenshot \u2014 species disputed, possibly bobcat per fan lists. A separate observation from the deer-stalking cat; do not merge them.",
            "source": "Official screenshot (fan analysis, species disputed)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "Locations & POIs", href: "/locations" },
      { label: "Interactive Map", href: "/map" },
      { label: "Activities", href: "/activities" },
      { label: "Easter Eggs", href: "/guides/gta-6-easter-eggs-found-first-24-hours" },
    ],
  },
  {
    slug: "birds-marine-life",
    image: "/img/wildlife/brown-pelican.webp",
    imageAlt: "GTA VI screenshot: a brown pelican in wetland grass",
    title: "Birds & Marine Life",
    seoTitle: "GTA 6 Birds & Marine Life",
    seoDescription:
      "Birds, sharks, dolphins and fish spotted in official GTA 6 footage, with sources for every sighting — plus what each appearance does and does not confirm.",
    intro:
      "From flamingos in the wetlands to sharks off the coast, this page collects the birds and sea creatures visible in Rockstar's official trailers and screenshots. Decorative background creatures are not given invented names or behaviors.",
    notConfirmed: [
      "No fishing, diving, or marine-interaction mechanics have been confirmed by Rockstar.",
      "Unnamed background creatures are not assigned species names.",
    ],
        entries: [
      {
            "name": "American flamingo",
            "observation": "Named by Rockstar and pictured on the official cover art.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed",
            "image": "/img/wildlife/flamingo-wetlands.jpg",
            "imageAlt": "American flamingos flying and wading in a GTA VI wetland"
      },
      {
            "name": "Brown pelican",
            "observation": "Named by Rockstar; no pelican footage found in a frame-by-frame review of Trailer 2.",
            "source": "Game Informer cover story, Sept 29, 2026; Trailer 2",
            "tier": "Rockstar confirmed",
            "image": "/img/wildlife/brown-pelican.webp",
            "imageAlt": "A brown pelican in close-up among wetland grass in GTA VI"
      },
      {
            "name": "Manatee",
            "observation": "Named by Rockstar (\u201cmanatees\u201d) and seen in the Extended Look water sequence. \u201cWest Indian\u201d is a fan/press qualifier, not Rockstar\u2019s species word.",
            "source": "Game Informer cover story, Sept 29, 2026; Extended Look",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Sharks",
            "observation": "Rockstar confirms several shark species exist in Leonida's waters. Individual species identifications conflict among fans and are not stated here.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Whales, rays & jellyfish",
            "observation": "Named only as categories by Rockstar; no species given.",
            "source": "Game Informer cover story, Sept 29, 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Bottlenose dolphin",
            "observation": "Dolphins swim in Trailer 1 and in an Extended Look water sequence. \u201cBottlenose\u201d is a fan species identification, not Rockstar\u2019s word \u2014 and Trailer 1 ~0:11\u2019s dark shapes are claimed as dolphins by some fan sources and as a tiger shark by others, so that frame is genuinely ambiguous: label it \u201cprobable dolphins\u201d or \u201cmarine life,\u201d never certain.",
            "source": "Trailer 1 + Extended Look",
            "tier": "Observed in official media",
            "image": "/img/wildlife/yacht-marine-life.jpg",
            "imageAlt": "Dark marine shapes, most likely dolphins, near a yacht in GTA VI Trailer 1"
      },
      {
            "name": "Seagulls",
            "observation": "Small distant birds fly over the Keys aerial in Trailer 2 (0:07), verified at full resolution \u2014 too distant to identify as seagulls, let alone herring gulls, and too few to call a flock. Seagull presence in Leonida generally is fan-observed.",
            "source": "Trailer 2 (0:07, full-resolution check)",
            "tier": "Community identification",
            "image": "/img/wildlife/t2-keys-birds-007.jpg",
            "imageAlt": "Small distant birds over a Keys aerial in GTA VI Trailer 2"
      },
      {
            "name": "Sea turtle",
            "observation": "A sea turtle swims among reef fish in the Keys in official material. The 'loggerhead' species label is fan identification, not Rockstar's.",
            "source": "Official material (fan-spotted)",
            "tier": "Community identification",
            "image": "/img/wildlife/sea-turtle.jpg",
            "imageAlt": "A sea turtle swimming over a coral reef in GTA VI"
      },
      {
            "name": "Herring gull, roseate spoonbill, mottled duck, wood stork, red-crowned crane",
            "observation": "Identified by fans from Game Informer screenshots; none of these five are named by Rockstar. Crane species is disputed among fan sources (whooping vs red-crowned); neither is settled. Mottled duck ID is tentative \u2014 the ducks in Trailer 1 ~0:21 are small and distant.",
            "source": "Game Informer screenshots (fan analysis)",
            "tier": "Community identification"
      },
      {
            "name": "Reef fish & eel",
            "observation": "Fish and an eel appear in an official underwater screenshot with divers and a coral reef; a stingray presence in high-bitrate trailer footage is a fan-sighting claim, not verified here.",
            "source": "Official screenshot/footage (fan-spotted)",
            "tier": "Community identification",
            "image": "/img/wildlife/american-eel.webp",
            "imageAlt": "A long eel swimming underwater in GTA VI"
      }
    ],
    related: [
      { label: "Interactive Map", href: "/map" },
      { label: "Locations & POIs", href: "/locations" },
    ],
  },
  {
    slug: "nature-environment",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: sunset over the Grassrivers wetlands",
    title: "Nature & Environment",
    seoTitle: "GTA 6 Leonida Regions, Beaches & Swamps",
    seoDescription:
      "The regions and natural landscapes of Leonida shown in official GTA 6 material, from beaches to swamps and islands — with sources for every location.",
    intro:
      "Leonida is bigger than Vice City alone. This page maps the regions and terrain Rockstar has actually shown — beaches, wetlands, islands, and the Keys — using only place names Rockstar itself uses. Map scale and exact boundaries are not confirmed.",
    notConfirmed: [
      "Exact region boundaries and total map scale are not confirmed by Rockstar.",
      "No interactive map features beyond the trailers have been confirmed.",
    ],
        entries: [
      {
            "name": "Vice City",
            "observation": "'The glamour, hustle, and greed of America captured in a single city.' Neon streets, beaches, downtown glass towers, and a port.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-coastal-skyline.jpg",
            "imageAlt": "The Vice City skyline at dusk"
      },
      {
            "name": "Leonida Keys",
            "observation": "Tropical archipelago 'right on the doorstep of some of the most beautiful and dangerous waters in all of America.' Jason's post-Army work for local drug runners happens here.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-location-guide.jpg",
            "imageAlt": "Boats on the water in the Leonida Keys"
      },
      {
            "name": "Grassrivers",
            "observation": "Wetlands and mangroves: 'the gators may be famous, but there are far deadlier predators and weirder discoveries among the mangroves.' Airboats appear in official screenshots.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-location-guide.jpg",
            "imageAlt": "An airboat in the Grassrivers wetlands"
      },
      {
            "name": "Port Gellhorn",
            "observation": "'Leonida's forgotten coast,' its new economy 'fueled by malt liquor, painkillers, and truck stop energy drinks.' Faded beach resort of cheap motels, closed attractions, and a working port.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-location-guide.jpg",
            "imageAlt": "The Starlet Motel in Port Gellhorn"
      },
      {
            "name": "Ambrosia",
            "observation": "'In the heart of Leonida.' 'The Allied Crystal sugar refinery provides the jobs, while the local biker gang provides almost everything else.' Flat farmland, sugarcane fields, and industrial yards.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-location-guide.jpg",
            "imageAlt": "The Ambrosia refinery"
      },
      {
            "name": "Mount Kalaga",
            "observation": "On the state's northern border, home to 'hillbilly mystics and paranoid radicals' in the backwoods. Forests, canyons, and rivers; Rockstar's tagline is 'Wild, wild country.' Outlets append 'National Park'; Rockstar's wording is 'Mount Kalaga,' a national landmark.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed",
            "image": "/img/taish-location-guide.jpg",
            "imageAlt": "A kayak on the water near Mount Kalaga"
      },
      {
            "name": "Lake Leonida",
            "observation": "Named water; official edition copy calls One-Eyed Willie's 'Lake Leonida's storied mod shop.'",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Leonida Penitentiary",
            "observation": "Lucia's official bio: fighting for her family 'landed her in the Leonida Penitentiary.'",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Watson Bay",
            "observation": "Official edition copy places the Paradise Garage (Ultimate Edition) in Watson Bay.",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Vice Beach / Ocean Beach",
            "observation": "Beachfront districts of Vice City with an art-deco hotel row and bright white sands, shown across trailers and screenshots.",
            "source": "Official trailers and screenshots",
            "tier": "Observed in official media"
      },
      {
            "name": "Vice-Dale County",
            "observation": "County name read from a Mega Noticias prosecution report graphic in Trailer 1. A fan reading of on-screen text, not a Rockstar place page.",
            "source": "Trailer 1 (fan reading)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "Interactive Map", href: "/map" },
      { label: "Locations & POIs", href: "/locations" },
      { label: "Leonida region guides", href: "/regions" },
    ],
  },
  {
    slug: "weather-climate",
    image: "/img/world/weather-daytime-street.jpg",
    imageAlt: "Official-media still used to illustrate daytime atmosphere in Leonida",
    title: "Weather & Climate",
    seoTitle: "GTA 6 Weather: What Is Shown",
    seoDescription: "Separate the atmosphere depicted in official GTA VI media from unverified weather frequency, flooding, tides and clock-rate claims.",
    intro: "Official media depicts Leonida with different lighting and atmospheric conditions. A visual scene does not establish a playable weather system, its frequency or its effects. Earlier precise weather claims on this page have been withdrawn pending traceable source review. What the trailers actually show is a range of conditions, not a system. Trailer 1 moves between rain and bright sun, and the Grassrivers are shown flooded, with an airboat cutting through the water at 0:19. Trailer 2 shows the same range — daylight, dusk and night across Vice City and the Keys. That is the full extent of what is confirmed: the footage shows weather, not a weather system, and this page makes no claim about frequency, flooding mechanics or tides.",
    notConfirmed: ["We have not verified weather frequency, seasonal hurricanes, flood mechanics or tides against a precise primary-source passage.", "The GTA VI day-night clock rate remains unverified here. The linked converter is a hypothetical model."],
    entries: [
      { name: "Official visual reference", observation: "Use Rockstar's official GTA VI media to inspect the depicted setting. This reference establishes a visual source, not a measured weather or gameplay rule.", source: "Rockstar Games: GTA VI official media", sourceHref: "https://www.rockstargames.com/VI", tier: "Observed in official media" },
      { name: "Day-night planning model", observation: "Our converter uses editable example inputs. Its results are simulations, not measurements from GTA VI.", source: "Day-night converter assumptions", sourceHref: "/tools/day-night-converter", tier: "Community identification" }

    ],
    related: [
      { label: "Day-Night Converter", href: "/tools/day-night-converter" },
      { label: "Leonida region guides", href: "/regions" },
    ],
  },
  {
    slug: "in-game-brands-ads",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: lit signage on a Leonida street at night",
    title: "In-Game Brands & Ads",
    seoTitle: "GTA 6 In-Game Brands & Fake Ads",
    seoDescription:
      "Fictional companies, products and parody ads spotted in official GTA 6 footage, with sources for every brand — and what each ad does and does not confirm.",
    intro:
      "GTA's parody advertising is back. This page lists fictional brands and ads only where their names are legible in official trailers or on Rockstar's official pages. Nothing here is taken from fan art or the reference mockup.",
    notConfirmed: [
      "No brand list, product catalog, or purchasable product set has been confirmed by Rockstar.",
      "Signage glimpsed but not legible is not listed as a brand name.",
      "Miami marketing brand names (Dix, Juice Loose, Kronos, Vault Nightclub, Y Hotel, Big Chug, Chamber 106.6, Fruit, Coil) prove Rockstar created the names, not that each appears in-game. The Kaseya Center Burger Shot pop-up is real-world marketing, not a confirmed in-game storefront.",],
        entries: [
      {
            "name": "No real-world product placement",
            "observation": "Take-Two CEO Strauss Zelnick confirmed GTA VI has no real-world product placement: 'all the brands are made up.' Every brand on this page is fictional.",
            "source": "Variety interview, April 2026",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Phil's Ammu-Nation",
            "observation": "In-game TV commercial in Trailer 2 (2:09). Owner Phil's tagline, legible on screen: 'We got more guns than the law allows!'",
            "source": "Trailer 2 (2:09)",
            "tier": "Observed in official media"
      },
      {
            "name": "Ammu-Nation (franchise)",
            "observation": "The game's fictional firearms retail brand; Phil's is an owner-branded branch.",
            "source": "Trailer 2",
            "tier": "Observed in official media"
      },
      {
            "name": "Port Gellhorn Pawn and Gun",
            "observation": "Second firearms dealer shown in official material. Inventory and prices unpublished.",
            "source": "Official material",
            "tier": "Observed in official media"
      },
      {
            "name": "Pißwasser & Logger Beer",
            "observation": "Beer bottles visible in the Trailer 1 liquor-store robbery scene.",
            "source": "Trailer 1",
            "tier": "Observed in official media"
      },
      {
            "name": "Sprunk & eCola",
            "observation": "Soft drinks on Trailer 1 signage and vending machines, and cans in Jason's fridge in the Extended Look.",
            "source": "Trailer 1 + Extended Look",
            "tier": "Observed in official media"
      },
      {
            "name": "Vehicle makers",
            "observation": "Badges and models visible across trailer footage: Vapid, Bravado, Declasse, Grotti, Pfister, Albany, Pegassi. The Declasse Tulip is the Trailer 2 getaway car.",
            "source": "Trailers",
            "tier": "Observed in official media"
      },
      {
            "name": "Stock 305",
            "observation": "Clothing store with exclusive streetwear looks for both protagonists (Ultimate Edition).",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Allied Crystal",
            "observation": "Sugar refinery company and Ambrosia's main employer.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Only Raw Records",
            "observation": "Music label; Boobie Ike's partnership with Dre'Quan Priest, with Real Dimez signed to it.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Fleeca Bank",
            "observation": "Fridge magnets in Jason's home, legible only in the high-bitrate trailer file.",
            "source": "Trailer (high-bitrate, fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Prairie restaurant ad",
            "observation": "Advertises a sandwich 'north of 30,000 calories,' legible in high-bitrate trailer footage.",
            "source": "Trailer (high-bitrate, fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Megamundo / Mega Noticias",
            "observation": "Media company and its Spanish-language news division, from Trailer 1 news graphics covering a Vice-Dale County prosecution report.",
            "source": "Trailer 1 (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Brian's Boat Works & Marina",
            "observation": "Sign readable at night in Trailer 2 (~1:25).",
            "source": "Trailer 2 (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Peekhole",
            "observation": "Name on a Jack of Hearts strip-club poster in the Extended Look (17:31) beside a working QR code to the game's website. Rockstar has not said what it is; the OnlyFans-parody reading is fan inference.",
            "source": "Extended Look (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "iFruit",
            "observation": "Spotted in Extended Look brand signage.",
            "source": "Extended Look (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Trailer fashion labels",
            "observation": "Labels visible across trailers and marketing boards: Nola, Ferruccio Tucci, This/That, Caliber, Blagueurs, and Eris sportswear (on character clothing in Trailer 2). Fan-wiki compiled from footage; a marketing-board appearance does not prove in-game availability.",
            "source": "Trailer survey (fan-wiki compiled)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "Locations & POIs", href: "/locations" },
      { label: "News", href: "/news" },
    ],
  },
  {
    slug: "social-media-apps",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Lucia on a phone call",
    title: "Social Media & Apps",
    seoTitle: "GTA 6 Social Media in Trailers",
    seoDescription:
      "GTA 6 social media in trailers: imagery from Trailer 1 and Rockstar's bios, with visible details separated from unverified app features.",
    intro:
      "Social media is part of GTA VI's presentation and character stories. Trailer 1 includes in-world clips with account names and comments, while Rockstar's character biographies describe internet use and music promotion. Those sources establish the fictional setting; they do not by themselves establish which phone apps the player can operate. This guide separates the visible evidence from questions about posting, browsing, rides and vehicle scanning.",
    notConfirmed: [
      "The sources linked here do not establish whether Jason or Lucia can create posts, upload photos, gain followers or monetize an account.",
      "A character biography mentioning internet use does not confirm a player-operated web browser or a complete in-game internet.",
      "Trailer overlays do not establish a playable app interface or whether livestreams can affect police behavior.",
      "Earlier notes about Snapmatic restrictions, WAINK scanning, rideshare, fitness, vehicle retrieval and floating text messages have been removed pending exact supporting sources. These notes should not be treated as verified features.",
    ],
    entries: [
      {
        name: "Social-media clips in Trailer 1",
        observation:
          "The clip around 0:45 includes an account name and comments. These are visible presentation details; the image does not show the player opening an app, creating a post or interacting with a feed.",
        source: "Rockstar Games, GTA VI Trailer 1, 0:45",
        sourceHref: "https://www.youtube.com/watch?v=QdBZY2fkU-0&t=45s",
        tier: "Observed in official media",
        image: "/img/taish-coastal-skyline.jpg",
        imageAlt: "An in-world social-media clip with an account name and comments in GTA 6 Trailer 1.",
      },
      {
        name: "Cal Hampton's internet habits",
        observation:
          "Rockstar describes Cal spending time at home monitoring Coast Guard communications and browsing online. This is character background, not an announcement of a playable internet browser.",
        source: "Rockstar Games, Only in Leonida: Cal Hampton",
        sourceHref: "https://www.rockstargames.com/VI/only-in-leonida",
        tier: "Rockstar confirmed",
      },
      {
        name: "Real Dimez and social-media promotion",
        observation:
          "Rockstar's Real Dimez biography links the duo's music career with viral videos and a persistent social-media presence. It establishes their story, without promising player-controlled music uploads, accounts or influencer careers.",
        source: "Rockstar Games, Only in Leonida: Real Dimez",
        sourceHref: "https://www.rockstargames.com/VI/only-in-leonida",
        tier: "Rockstar confirmed",
      },
    ],
    related: [
      { label: "Characters", href: "/characters" },
      { label: "News", href: "/news" },
    ],
  },
  {
    slug: "tv-shows-media",
    image: "/img/world/tv-halloween-horrors-poster.jpg",
    imageAlt: "Trailer still: in-game Halloween Horrors poster art",
    title: "GTA 6 TV Shows and Channels",
    seoTitle: "All GTA 6 TV Shows, Channels & How to Watch",
    seoDescription:
      "GTA 6 has three TV channels: Weazel, Megamundo and Visit Leonida. See every show reported on each, from Barnyard Blue to The Tyrone Show, and how to watch.",
    intro:
      "GTA 6 has three TV channels: Weazel, Megamundo and Visit Leonida. Coverage of the released game names about nine shows across them. To watch on PS5, walk up to a safehouse TV such as the Starlet Motel room in Port Gellhorn (Chapter 2) and hold L2 at the TV prompt. Press left or right on the d-pad to change channel, up or down for volume, Triangle to hide the controls, and R3 to get up.",
    retail: {
      title: "Every GTA 6 TV show by channel",
      reviewedOn: "2026-12-17",
      entries: [
        {
          name: "Weazel News · Weazel",
          observation:
            "Weazel's newscast covers Leonida crime, odd local stories and events tied to Jason and Lucia.",
          source: "Gfinity TV and channel guide",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Barnyard Blue · Weazel",
          observation:
            "An animated police show set among farm animals. Gfinity reports it was made with the animation studio Titmouse; Inverse describes a child officer and her cat partner.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "The Johnsons · Weazel",
          observation:
            "An adult animated sitcom about a dysfunctional suburban family, in the style of Family Guy.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Right Wing · Weazel",
          observation:
            "An animated superhero satire about a patriotic, culture-war hero.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Macca show · Weazel",
          observation:
            "An animated comedy about a pink alligator. Gfinity lists it as Macca & Friends; Inverse calls it Macca’s Magical Smokeboat Tour. The on-screen title is unconfirmed here.",
          source: "Gfinity TV guide; Inverse show ranking (titles conflict)",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "The Tyrone Show · Weazel",
          observation:
            "A live-action sitcom. Gfinity reports The Boondocks creator Aaron McGruder co-wrote it.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "El Destino Extiende Sus Alas · Megamundo",
          observation:
            "A Spanish-language telenovela parody full of melodrama and family scheming.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Where Does It Hurt? · Megamundo",
          observation:
            "A Spanish-language hospital comedy following a confident doctor and her co-workers.",
          source: "Gfinity TV guide; Inverse show ranking",
          sourceHref: "https://www.gfinityesports.com/article/every-tv-show-and-channel-in-gta-6-complete-leonida-broadcast-guide",
          tier: "Observed in retail gameplay",
        },
        {
          name: "The Doctor Will See You Now · channel unconfirmed",
          observation:
            "A daytime health talk show with a flamboyant host. Only Inverse lists it, and it does not name the channel.",
          source: "Inverse show ranking",
          sourceHref: "https://www.inverse.com/entertainment/grand-theft-auto-6-fake-tv-shows-ranked",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Visit Leonida · state channel",
          observation:
            "Live-action tourism blocks, state public-service announcements and local business infomercials rather than named series.",
          source: "All Things How motel TV walkthrough; Gfinity TV guide",
          sourceHref: "https://allthings.how/?p=366864",
          tier: "Observed in retail gameplay",
        },
      ],
    },
    notConfirmed: [
      "Show names come from retail-game coverage, not a Rockstar list. Gfinity and Inverse disagree on the Macca show’s title.",
      "No episode counts or broadcast schedules have been published.",
      "The controls above are the PS5 layout from one walkthrough; Xbox buttons are not yet verified here.",
      "The GTA Wiki channel numbers (Weazel 107, CCC 108, CNT 109, MeTV 110) are leak-sourced and excluded.",
    ],
        entries: [
      {
            "name": "Phil's Ammu-Nation commercial",
            "observation": "In-game TV ad in Trailer 2 (2:09), watched by Jason on a couch. One of several fictional TV ads in the game.",
            "source": "Trailer 2",
            "tier": "Observed in official media"
      },
      {
            "name": "Watchable in-game TV",
            "observation": "In the Extended Look, a TV plays commercials in the background; the player can watch with the room visible or switch to a full-screen view.",
            "source": "Extended Look (preview coverage)",
            "tier": "Observed in official media"
      },
      {
            "name": "Weazel News",
            "observation": "TV news network, returning from earlier GTA games. Trailer 1 (1:04) shows the 'WEAZEL NEWS 10:34 ET' bug, headline 'NO (OVER) TURNING ZONE!', and a ticker about a Peewees dine-and-dash arrest.",
            "source": "Trailer 1 (1:04)",
            "tier": "Observed in official media",
            "image": "/img/world/trailer1-weazel-news-104.jpg",
            "imageAlt": "A Weazel News broadcast frame from GTA VI Trailer 1"
      },
      {
            "name": "Mega Noticias",
            "observation": "Spanish-language news network (division of Megamundo); Trailer 1 shows it covering a Vice-Dale County prosecution report.",
            "source": "Trailer 1 (fan-spotted)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "GTA 6 radio stations", href: "/radio" },
      { label: "GTA 6 Easter egg locations", href: "/guides/gta-6-easter-eggs-found-first-24-hours" },
      { label: "News", href: "/news" },
    ],
  },
  {
    slug: "restaurants-food",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: a night street scene in Leonida",
    title: "Restaurants & Food",
    seoTitle: "Where to Eat in GTA 6: Food Locations",
    seoDescription:
      "Where to eat in GTA 6: Burger Shot, Robusta Coffee House and Hank’s Waffles locations, how to order food, eat it and get stat buffs.",
    intro:
      "Open the in-game map and select Food & Drink (the cutlery icon), then Fast Food to find discovered restaurants. At a staffed fast-food counter on PS5, hold L2 to focus on the server, press Triangle for Order, then Cross to buy a meal. Use R1 to take bites. Some meals temporarily buff stats, with icons on the order menu indicating the affected stats.",
    retail: {
      title: "Where to buy food in GTA 6",
      reviewedOn: "2026-11-29",
      entries: [
        {
          name: "Burger Shot · Ocean Beach",
          observation:
            "Find Burger Shot in Ocean Beach, Vice-Dale County. Look for the blue burger icon after revealing that part of the map, or select the location in Food & Drink → Fast Food.",
          source: "PowerPyx fast-food locations",
          sourceHref: "https://www.powerpyx.com/gta-6-all-fast-food-stores-locations/",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Robusta Coffee House · Ocean Beach",
          observation:
            "Enter through the back patio door under the round Robusta sign. At the rack beside the counter, buy Quads Chips for $3 in-game. The walkthrough shows the Eat prompt and a health buff after the bag is finished.",
          source: "All Things How gameplay screenshots and purchase walkthrough",
          sourceHref: "https://allthings.how/gta-6-how-to-buy-food-eat/",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Hank’s Waffles · Kelly County",
          observation:
            "Look for Hank’s Waffles in the Fast Food map filter in Kelly County. There is a separate Frank’s Waffles listing in Vice-Dale County.",
          source: "PowerPyx fast-food locations",
          sourceHref: "https://www.powerpyx.com/gta-6-all-fast-food-stores-locations/",
          tier: "Observed in retail gameplay",
        },
      ],
    },
    notConfirmed: [
      "Cluckin’ Bell’s Miami Heat concession was a real-world promotion. Its availability as a place to order food in GTA 6 remains unverified here.",
      "Signage and cutscenes establish a venue sighting. Opening hours, menus and player access need their own gameplay evidence.",
    ],
        entries: [
      {
            "name": "Prairie",
            "observation": "Parody restaurant ad for a sandwich 'north of 30,000 calories,' legible in high-bitrate trailer footage. No menu, price, or in-game function confirmed.",
            "source": "Trailer (high-bitrate, fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Chaco's",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Juicy Joes",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Perkins Deli",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Lickety Split Ice Cream Parlor",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Edgy Veggie",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Wow That's Fowl",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Homeslice",
            "observation": "Signage spotted in Extended Look footage. No further details confirmed.",
            "source": "Extended Look (fan-spotted)",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Community identification"
      },
      {
            "name": "Jack of Hearts",
            "observation": "Strip club in Crosstown, Vice City, owned by Boobie Ike; Dre’Quan Priest handles entertainment booking. Interior in Trailer 1, appearances in Trailer 2, official screenshots and artwork, and the Extended Look (“Make It Rain Mondays” poster; Jason throwing money at a dancer).",
            "source": "Trailer 1 + Trailer 2 + official screenshots + Extended Look",
            "sourceHref": "https://www.youtube.com/watch?v=QdBZY2fkU-0",
            "tier": "Observed in official media",
            "image": "/img/taish-coastal-skyline.jpg",
            "imageAlt": "The Jack of Hearts neon sign outside the club in GTA VI"
      },
      {
            "name": "Delights / Delights Cabaret",
            "observation": "Second strip club, in Port Gellhorn; less premium presentation than Jack of Hearts (press characterization). Shown in official screenshots and trailers.",
            "source": "Official screenshots + trailers",
            "tier": "Observed in official media"
      },
      {
            "name": "NINE1NINE",
            "observation": "Nightclub in Vice City; seen in Trailer 1 signage and visited in Trailer 2.",
            "source": "Trailer 1 + Trailer 2",
            "sourceHref": "https://www.youtube.com/watch?v=QdBZY2fkU-0",
            "tier": "Observed in official media"
      },
      {
            "name": "Effluvia",
            "observation": "Rooftop bar in Downtown Vice City; scene of the Extended Look meeting with Brian and Lori Heder.",
            "source": "Extended Look",
            "sourceHref": "https://www.youtube.com/watch?v=tJbzMqJGH4k",
            "tier": "Observed in official media"
      },
      {
            "name": "The Thirsty Wolf",
            "observation": "Biker bar in Ambrosia; interior shown in Game Informer’s exclusive screenshots. “Gang hangout” is press characterization, not a Rockstar statement. No menu, prices, or services confirmed.",
            "source": "Game Informer exclusive screenshots (press)",
            "tier": "Community identification"
      },
      {
            "name": "Uncle Jack’s Liquor",
            "observation": "Port Gellhorn liquor store; trailers show a robbery here in Trailer 1’s closing scene (Jason + Lucia). An observed trailer action, not a confirmed gameplay system.",
            "source": "Trailer 1",
            "sourceHref": "https://www.youtube.com/watch?v=QdBZY2fkU-0",
            "tier": "Observed in official media"
      },
      {
            "name": "Gellhorn Roadhouse",
            "observation": "Port Gellhorn bar; storefront signage in trailer material. No function confirmed.",
            "source": "Trailer material (fan-spotted)",
            "tier": "Community identification"
      },
      {
            "name": "Keys bars (generic)",
            "observation": "Rockstar’s Keys description says “the bars are loaded.” No individual Keys bar is named by Rockstar.",
            "source": "rockstargames.com/VI",
            "sourceHref": "https://www.rockstargames.com/VI",
            "tier": "Rockstar confirmed"
      }
    ],
    related: [
      { label: "Interactive Map", href: "/map" },
      { label: "Vice City region guide", href: "/regions/vice-city" },
      { label: "Hotels & Motels", href: "/gta-6-world/hotels-motels" },
    ],
  },
  {
    slug: "hotels-motels",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: Vice City skyline at night over the water",
    title: "Hotels and Motels You Can Enter",
    seoTitle: "GTA 6 Hotel Rooms: Can You Rent One?",
    seoDescription:
      "Can you rent a hotel room in GTA 6? Reported: no. The Starlet Motel is a story safehouse where you can save, and the Marbelle Hotel is explorable.",
    intro:
      "Reported answer: no. Game databases report that motels have no rooms to rent, so you sleep and save at your story safehouse instead. The Starlet Motel room in Port Gellhorn, where Jason and Lucia stay in Chapter 2, is that safehouse: you can save there and store one vehicle. You can also enter its lobby to start the missing-persons trail, and use the rear door to explore the abandoned Marbelle Hotel in Vice City.",
    retail: {
      title: "Entrances and story access",
      reviewedOn: "2026-12-04",
      entries: [
        {
          name: "Marbelle Hotel · Crosstown, Vice City",
          observation:
            "Find the boarded-up hotel on NW 8th Street near the Nine1Nine nightclub. Walk around to the rear door. The ground floor has a safe, and going upstairs leads to the Silent Hill-style encounter.",
          source: "VGC location and walkthrough",
          sourceHref: "https://www.videogameschronicle.com/guide/gta-6-marbelle-hotel-location-and-safe-code-how-to-find-the-silent-hill-easter-egg/",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Starlet Motel · Port Gellhorn",
          observation:
            "For the Chapter 2 lobby route, inspect the missing-persons posters inside. If you are still playing as Jason in Chapter 1, the same investigation can start at the abandoned warehouse near Mo’s shop. You need access to both Jason and Lucia to finish it in Chapter 2.",
          source: "PC Gamer missing-persons walkthrough and map",
          sourceHref: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-missing-persons-locations/",
          tier: "Observed in retail gameplay",
          image: "/img/taish-location-guide.jpg",
          imageAlt: "The Starlet Motel in Port Gellhorn",
        },
        {
          name: "Starlet Motel room · Safehouse",
          observation:
            "GTABase lists the Starlet Motel room as a free safehouse in Port Gellhorn, Kelly County. You can save your game there, and it holds one vehicle.",
          source: "GTABase Starlet Motel safehouse entry",
          sourceHref: "https://www.gtabase.com/properties/gta-6/starlet-motel-safehouse",
          tier: "Observed in retail gameplay",
        },
        {
          name: "Renting a room · Not available",
          observation:
            "MeowDB’s list of features missing from GTA 6 reports that motels have no rooms to rent and that you cannot sleep in your car.",
          source: "MeowDB: What's not in GTA 6",
          sourceHref: "https://meowdb.com/gta6/not-in-gta-6",
          tier: "Observed in retail gameplay",
        },
      ],
    },
    notConfirmed: [
      "No Rockstar statement on hotel rentals; the no-rentals answer comes from game databases, not an official list.",
      "Which named Vice City hotels have enterable lobbies is not verified here.",
    ],
        entries: [
      {
            "name": "Port Gellhorn cheap motels",
            "observation": "Rockstar's official Port Gellhorn description includes cheap motels as part of the town's fabric. No individual motel names are given.",
            "source": "rockstargames.com/VI",
            "sourceHref": "https://www.rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      }
    ],
    related: [
      { label: "Starlet Motel on the Port Gellhorn map", href: "/map?place=port-gellhorn" },
      { label: "Missing-persons walkthrough from the Starlet Motel", href: "/news/gta-6-missing-tourists-serial-killer-guide" },
      { label: "Marbelle Hotel and other Easter eggs", href: "/guides/gta-6-easter-eggs-found-first-24-hours" },
      { label: "Properties & Safehouses", href: "/properties" },
      { label: "Restaurants & Food", href: "/gta-6-world/restaurants-food" },
    ],
  },
  {
    slug: "gangs-factions",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: bikers riding on a Leonida highway",
    title: "Gangs & Factions",
    seoTitle: "GTA 6 Gangs & Factions",
    seoDescription:
      "The groups and crews named in official GTA 6 material, with character relationships and sources for every group, plus what is still unconfirmed.",
    intro:
      "This page covers groups and crews named in official material or character bios, plus the Ambrosia biker gang whose name is disputed. Rivalries, territories, and ranks are not invented — where the official record is silent, this page says so.",
    notConfirmed: [
      "No gang territories, rivalry map, or rank structure has been confirmed by Rockstar.",
      "The Ambrosia biker gang’s name (First Chapter vs Final Chapter) — Rockstar has not named it.",
      "Lost MC presence in GTA VI is not confirmed.",
      "San4San = Zoe Pound, Boobie Ike = a real person, and Kodak Black as a character are fan inferences, excluded.",
      "No other Rockstar-named gang has been found in authentic sources.",],
        entries: [
      {
            "name": "PTT Youngin$",
            "observation": "The only gang Rockstar has explicitly named in public material. Southside Vice City, hydroponic operation, Illegal Goods Store/compound; an Ultimate mission raids their compound for contraband.",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Ambrosia biker gang (name disputed)",
            "observation": "Outlaw motorcycle club in Ambrosia. Rockstar's Ambrosia copy confirms a local biker gang's role ('the local biker gang provides almost everything else'). Game Informer reporting names it the First Chapter; 'Final Chapter' patch readings also circulate — Rockstar has not named the gang in its own text. The Thirsty Wolf appears to serve as a hangout (press characterization); a Sergeant-at-Arms rank marker is visible in a screenshot, not a confirmed rank system. No named members, no confirmed missions or business role.",
            "source": "Game Informer via press reports + rockstargames.com/VI",
            "tier": "Community identification",
            "image": "/img/taish-coastal-skyline.jpg",
            "imageAlt": "Ambrosia bikers with Final Chapter patches riding through town in GTA VI"
      },
      {
            "name": "Brian Heder's smuggling operation",
            "observation": "Keys drug runner with a boat yard; Jason lives rent-free at one of his properties in exchange for shakedowns. A smuggling operation, not a named gang.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Raul Bautista's crew",
            "observation": "Seasoned bank robber 'always on the hunt for talent'; crew members unnamed; scores and heists are the business.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Only Raw Records",
            "observation": "Music label, NOT a gang: Boobie Ike's partnership with Dre'Quan Priest, with Real Dimez signed to it.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Real Dimez",
            "observation": "Rap act, NOT a gang: Bae-Luxe and Roxy, with a relentless social media presence, signed to Only Raw Records.",
            "source": "rockstargames.com/VI/only-in-leonida",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Allied Crystal",
            "observation": "Sugar refinery corporation, NOT a gang: Ambrosia's main employer.",
            "source": "rockstargames.com/VI",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Law enforcement (roster incomplete)",
            "observation": "Agencies appear in footage, including POACH for wildlife. A full named roster is not published; some names are only read off screen livery by fans.",
            "source": "Trailers (fan analysis)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "Characters", href: "/characters" },
      { label: "News", href: "/news" },
    ],
  },
  {
    slug: "clothing-customization",
    image: "/img/taish-coastal-skyline.jpg",
    imageAlt: "Trailer still: people in street outfits in Vice City",
    title: "Clothing & Customization",
    seoTitle: "GTA 6 Clothing & Customization",
    seoDescription:
      "Outfits and styles visible in official GTA 6 footage, plus only the customization Rockstar has confirmed — and what the footage does not confirm.",
    intro:
      "The trailers show a wide range of outfits, but clothes on a character are not proof the player can buy or select them. This page separates visible styles from explicitly confirmed customization functionality.",
    notConfirmed: [
      "Trailer outfits alone are not proof an item is player-selectable.",
      "Hair growth over time and body/physique systems are not in any Rockstar-published feature list.",
      "The in-field clothing wheel's exact function has not been detailed by Rockstar.",
      "An unsourced store list naming Fashion Fwd, Urban Outfitters and others is rejected (it includes a real-world brand).",
      "Specific store locations beyond Stock 305’s Stockyard district, store inventories, and prices are not confirmed.",],
        entries: [
      {
            "name": "Thousands of outfits",
            "observation": "Rob Nelson (Rockstar North co-studio head) told Famitsu: 'We have thousands of outfits. There are more options for character customization than ever before. You'll obtain outfits by completing missions or purchasing them from stores.' No per-character count given.",
            "source": "Famitsu interview",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Clothing stores, hair salons & hideout haircuts",
            "observation": "Nelson: 'There are countless clothing stores and hair salons scattered around the map. You can cut your hair at a hideout as well, but the customization options there are limited. If you want to try lots of hairstyles, you'll have to go to a salon.'",
            "source": "Famitsu interview",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Clothes affect police descriptions",
            "observation": "Police build a description of what you're wearing; changing clothes can clear a police description under the Heat system. Corroborated across IGN preview coverage.",
            "source": "IGN interview + preview coverage",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Stock 305",
            "observation": "Clothing store with exclusive streetwear looks for both protagonists (Ultimate Edition).",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Sara's Unisex Salon",
            "observation": "Hair salon: styles for Jason and Lucia, facial hair, makeup, nails (Ultimate Edition).",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Electric Fang Tattoo",
            "observation": "Tattoo parlour with 50+ signature designs by artist collective FAILE, in the Stockyard area (Ultimate Edition).",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Goodtime gear",
            "observation": "Cosmetics/clothing store listed in official Ultimate Edition contents.",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Vintage Vice City Pack",
            "observation": "Retro 1980s outfits for Jason and Lucia (pre-order bonus).",
            "source": "Official pre-order copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "In-field clothing wheel",
            "observation": "A clothing-change wheel is shown in the August 2026 Extended Look. Its exact function is not detailed by Rockstar.",
            "source": "Extended Look",
            "tier": "Observed in official media"
      },
      {
            "name": "Signature trailer outfits",
            "observation": "Jason: tank tops, workwear, backward caps. Lucia: gold hoop earrings, boxing-glove pendant necklace, dark red paisley bandana (also used as a robbery mask), sunglasses, hats. Trailer outfits alone are not proof these items are player-selectable.",
            "source": "Trailers",
            "tier": "Observed in official media"
      },
      {
            "name": "Rideout Customs",
            "observation": "Vehicle mod shop (interiors, rims, donk-style upgrades) in the Ultimate Edition store set.",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "One-Eyed Willie’s",
            "observation": "Off-road mod shop with hand-painted vehicle art, at Lake Leonida, in the Ultimate Edition store set.",
            "source": "Official edition copy",
            "tier": "Rockstar confirmed"
      },
      {
            "name": "Vanity & trend cycles (DAZED)",
            "observation": "Rockstar hired Miami stylist Jillian Carr full-time in 2023 to architect Vice City’s fashion ecosystem; DAZED reports appearances carry significant weight and trend cycles turn over quickly, with NPC dress tailored to micro-environments (Little Cuba vs Mount Kalaga).",
            "source": "DAZED cover story (press)",
            "tier": "Community identification"
      }
    ],
    related: [
      { label: "Characters", href: "/characters" },
      { label: "News", href: "/news" },
    ],
  },
];

export const WORLD_CATEGORIES: WorldCategory[] = [
  ...WORLD_CATEGORY_CONTENT,
  ...WORLD_WILDLIFE_CATEGORIES,
].map(category => {
  const media = getWorldMedia(`/gta-6-world/${category.slug}`);
  return {
    ...category,
    ...(media ? { image: media.src, imageAlt: media.alt } : {}),
    entries: category.entries.map(entry =>
      entry.image === "/img/world/tv-halloween-horrors-poster.jpg" ||
      entry.image === "/img/world/weather-daytime-street.jpg"
        ? { ...entry, image: undefined, imageAlt: undefined }
        : entry),
  };
});

export function getWorldCategory(slug: string): WorldCategory | undefined {
  return WORLD_CATEGORIES.find((c) => c.slug === slug);
}
