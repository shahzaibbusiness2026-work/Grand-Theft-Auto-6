import type { EvidenceTier } from "@/lib/gta-world";

export type WildlifeFrame = {
  src: string;
  alt: string;
  caption: string;
};

export type WildlifePage = {
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tier: EvidenceTier;
  hero: string;
  heroAlt: string;
  heroSource: string;
  tagline: string;
  intro: string[];
  footage: WildlifeFrame[];
  confirmed: string[];
  notConfirmed: string[];
  correction?: string;
  related: { label: string; href: string }[];
};

export const WILDLIFE_PAGES: WildlifePage[] = [
  {
    slug: "american-flamingo",
    name: "American Flamingo",
    title: "GTA 6 American Flamingo",
    seoTitle: "GTA 6 American Flamingo",
    seoDescription:
      "GTA 6 American flamingo: the Trailer 1 wetlands flock, what the footage shows, where the birds appear, and what is still not confirmed about them.",
    tier: "Rockstar confirmed",
    hero: "/img/wildlife/flamingo-wetlands.jpg",
    heroAlt:
      "A flock of pink flamingos flying and wading in a GTA VI wetland at daytime",
    heroSource: "Trailer 1, 0:21 — official Rockstar trailer frame",
    tagline: "A full flock in the wetlands, flying and wading in Trailer 1.",
    intro: [
      "The American flamingo is one of the bird species Rockstar has named for GTA VI, and Trailer 1 shows it in numbers: a whole flock moving through a wetland, some on the wing and some wading in the shallows.",
      "The same frame also shows alligators in the water among the birds, which is why this page and the alligator page share one image. Each species gets its own claim here; nothing is stretched beyond what the frame shows.",
    ],
    footage: [
      {
        src: "/img/wildlife/flamingo-wetlands.jpg",
        alt: "Pink flamingos flying and wading in a GTA VI wetland, with alligators in the water",
        caption:
          "Trailer 1, 0:21 — a flock of flamingos over a wetland, with alligators visible in the water below.",
      },
    ],
    confirmed: [
      "Species named by Rockstar and the Game Informer cover story (September 29, 2026).",
      "Appears in wetlands in Trailer 1, flying and wading.",
      "Part of a confirmed total of more than 60 bird species; that total is not a flamingo count.",
    ],
    notConfirmed: [
      "Interaction: no feeding, taming, or scaring mechanic is confirmed for flamingos.",
      "Tracking tier: tracking exists for certain animals, but species assignments are secret, so no tier is claimed here.",
      "Range: the footage shows wetlands only. Appearances elsewhere are not confirmed.",
    ],
    related: [
      { label: "American Alligator", href: "/wildlife/american-alligator" },
      { label: "All GTA 6 Animals", href: "/wildlife" },
    ],
  },
  {
    slug: "american-alligator",
    name: "American Alligator",
    title: "GTA 6 American Alligator",
    seoTitle: "GTA 6 American Alligator",
    seoDescription:
      "GTA 6 American alligator: the store, pool and wetlands scenes from Trailer 1, where each sighting appears, and what they do not confirm about the animal.",
    tier: "Rockstar confirmed",
    hero: "/img/wildlife/alligator-store.jpg",
    heroAlt:
      "An alligator walking through the front door of a convenience store in GTA VI Trailer 1",
    heroSource: "Trailer 1, 0:48 — official Rockstar trailer frame",
    tagline: "Three separate Trailer 1 appearances: a store, a pool, and the wetlands.",
    intro: [
      "No animal turns up in Trailer 1 more memorably than the American alligator. It walks into a convenience store on a security camera, it crashes a backyard pool under a wildlife officer's pole, and it sits in the wetlands among the flamingos.",
      "The species is Rockstar-confirmed, and the footage gives it three distinct moments rather than one background glimpse. What the footage does not show is any hunting, taming, or combat mechanic, and none is claimed here.",
    ],
    footage: [
      {
        src: "/img/wildlife/alligator-store.jpg",
        alt: "An alligator walking into a convenience store past the front door in GTA VI Trailer 1",
        caption:
          "Trailer 1, 0:48 — an alligator walks through a store's front door, seen on the shop's security camera.",
      },
      {
        src: "/img/wildlife/alligator-pool.jpg",
        alt: "A wildlife officer guiding an alligator out of a backyard swimming pool in GTA VI Trailer 1",
        caption:
          "Trailer 1, 0:43 — a POACH officer guides an alligator out of a backyard pool, captioned as an uninvited guest.",
      },
      {
        src: "/img/wildlife/flamingo-wetlands.jpg",
        alt: "Alligators in wetland water among wading flamingos in GTA VI Trailer 1",
        caption:
          "Trailer 1, 0:21 — alligators in the water of the same wetland where the flamingo flock feeds.",
      },
    ],
    confirmed: [
      "Species named by Rockstar and the Game Informer cover story (September 29, 2026).",
      "Three Trailer 1 appearances: store, backyard pool, and wetlands.",
      "POACH wildlife enforcement exists in Leonida, shown handling the pool alligator.",
      "Grassrivers screenshots show alligators swimming around airboats.",
    ],
    notConfirmed: [
      "Hunting: no confirmed hunting list names the alligator, so no hunting claim is made.",
      "Taming or keeping: nothing in the footage shows an alligator being kept or fed.",
      "Identity: the three appearances are not claimed to be the same animal.",
      "Behavior beyond the footage: attack or chase mechanics are not confirmed.",
    ],
    related: [
      { label: "American Flamingo", href: "/wildlife/american-flamingo" },
      { label: "Green Iguana", href: "/wildlife/green-iguana" },
      { label: "All GTA 6 Animals", href: "/wildlife" },
    ],
  },
  {
    slug: "green-iguana",
    name: "Green Iguana",
    title: "GTA 6 Green Iguana",
    seoTitle: "GTA 6 Green Iguana",
    seoDescription:
      "GTA 6 green iguana: the Launch Trailer road crossing and the invasive-species label, with what is confirmed and what is not.",
    tier: "Rockstar confirmed",
    hero: "/img/wildlife/iguana-road.jpg",
    heroAlt:
      "A large green iguana in close-up crossing a road in the GTA VI Launch Trailer",
    heroSource: "Launch Trailer, 0:21 — official Rockstar trailer frame",
    tagline: "A close-up crossing in the Launch Trailer, not Trailer 2 as previously listed.",
    intro: [
      "The green iguana is named by Rockstar as an invasive species in Leonida, and the Launch Trailer gives it a full close-up: crest, dewlap, and scales in detail, crossing a road with traffic behind it.",
      "This page corrects an earlier listing on this site that credited the shot to Trailer 2. A frame-by-frame review of Trailer 2 found no iguana; the frame below is from the Launch Trailer at 0:21.",
    ],
    footage: [
      {
        src: "/img/wildlife/iguana-road.jpg",
        alt: "A large green iguana crossing a road in the GTA VI Launch Trailer",
        caption:
          "Launch Trailer, 0:21 — a large green iguana in close-up, crossing a road.",
      },
    ],
    confirmed: [
      "Species named as invasive by Rockstar and the Game Informer cover story (September 29, 2026).",
      "Appears in the Launch Trailer at 0:21, crossing a road.",
    ],
    notConfirmed: [
      "Interaction: no keeping, feeding, or handling mechanic is confirmed.",
      "Habitat: the footage shows one road crossing. A home range is not confirmed.",
      "Earlier claim corrected: the shot is not from Trailer 2, and no house is visible in the frame.",
    ],
    correction:
      "Correction: an earlier version of this site credited this shot to Trailer 2 and described the iguana as heading toward a house. The frame is from the Launch Trailer at 0:21, and no house is visible in it.",
    related: [
      { label: "American Alligator", href: "/wildlife/american-alligator" },
      { label: "All GTA 6 Animals", href: "/wildlife" },
    ],
  },
  {
    slug: "sea-turtle",
    name: "Sea Turtle",
    title: "Sea Turtle in GTA 6",
    seoTitle: "GTA 6 Sea Turtle: Keys Reef Screenshot",
    seoDescription:
      "GTA 6 sea turtle: the official Keys reef screenshot, what it shows, where the turtle was spotted, and what is still not confirmed about it.",
    tier: "Rockstar confirmed",
    hero: "/img/wildlife/sea-turtle.jpg",
    heroAlt:
      "A sea turtle swimming over a coral reef with reef fish and a diver's flipper in GTA VI",
    heroSource: "GTA6Bible — official GTA VI screenshot (fan-article host; no watermark, no logo overlay)",
    tagline: "A sea turtle over a Keys reef, in an official underwater screenshot.",
    intro: [
      "Turtles are one of the marine categories Rockstar confirms for Leonida's waters, and this official underwater screenshot shows one in the Keys: a sea turtle swimming over a coral reef, with reef fish around it and a diver's flipper at the edge of frame.",
      "The image is hosted by a fan article, not by Rockstar directly — but it is eye-verified as GTA VI game graphics, clean, with no watermark and no third-party logo overlay. A TechWiser version of the same scene carries a logo overlay and was rejected; this file is the clean version.",
    ],
    footage: [
      {
        src: "/img/wildlife/sea-turtle.jpg",
        alt: "A sea turtle swimming over a coral reef with reef fish in GTA VI",
        caption:
          "Official underwater screenshot — a sea turtle over a coral reef in the Keys, with reef fish and a diver nearby.",
      },
    ],
    confirmed: [
      "Turtles confirmed as a marine category by Rockstar (Game Informer marine list).",
      "A sea turtle swims among reef fish in the Keys in official material.",
      "Reef fish appear in the same official underwater scene.",
    ],
    notConfirmed: [
      "Species: 'loggerhead' is a fan identification, not Rockstar's word.",
      "Fishing, diving, or any marine-interaction mechanic.",
      "Whether turtles are huntable, trackable, or in any tracking tier.",
    ],
    related: [
      { label: "All GTA 6 Animals", href: "/wildlife" },
    ],
  },
  {
    slug: "poach",
    name: "POACH Wildlife Enforcement",
    title: "POACH in GTA 6",
    seoTitle: "POACH in GTA 6: Trailer Evidence",
    seoDescription:
      "Trailer footage shows a POACH-branded alligator recovery scene. See what is visible and which wildlife-enforcement details remain unconfirmed.",
    tier: "Observed in official media",
    hero: "/img/wildlife/alligator-pool.jpg",
    heroAlt:
      "A POACH officer recovering an alligator from a backyard pool in GTA VI Trailer 1",
    heroSource: "Trailer 1, 0:43 — official Rockstar trailer frame",
    tagline: "Leonida's wildlife agency, seen recovering an alligator from a pool.",
    intro: [
      "POACH — Protection of Animals and Controlled Hunting — is the wildlife enforcement agency visible in GTA VI's trailers. Its logo shows a goose in crosshairs, and its officers appear in at least two scenes: recovering an alligator from a residential pool in Trailer 1, framed as an 'OfficialPOACH' social post warning residents, and pursuing apparent poachers hauling alligators in a liveried SUV (attributed to Trailer 2).",
      "The Florida FWC parallel and the 'joke acronym' reading are press/fan analysis, not Rockstar statements — and the Trailer 2 pursuit scene still needs a timestamp verification.",
    ],
    footage: [
      {
        src: "/img/wildlife/alligator-pool.jpg",
        alt: "A POACH officer with an alligator at a backyard pool in GTA VI Trailer 1",
        caption:
          "Trailer 1, 0:43 — a POACH officer recovers an alligator from a residential pool.",
      },
    ],
    confirmed: [
      "POACH (Protection of Animals and Controlled Hunting) appears in official material.",
      "A POACH officer recovers an alligator from a residential pool in Trailer 1 (~0:43).",
      "A POACH officer in a liveried SUV pursues apparent poachers hauling alligators (attributed to Trailer 2).",
    ],
    notConfirmed: [
      "POACH's role, any poaching consequences, or any wanted-level response for harming wildlife or hunting illegally — Rockstar has not stated these.",
      "POACH vehicle types beyond the liveried SUV (Bison pickup, helicopter) are fan/wiki claims, not verified here.",
      "Whether hunting links to POACH enforcement, licences, or bounties.",
    ],
    related: [
      { label: "American Alligator", href: "/wildlife/american-alligator" },
      { label: "All GTA 6 Animals", href: "/wildlife" },
    ],
  }
];

export function getWildlifePage(slug: string): WildlifePage | undefined {
  return WILDLIFE_PAGES.find((p) => p.slug === slug);
}
