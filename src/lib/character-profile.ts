/**
 * Presentation facts for the character profile pages.
 *
 * Everything here is grounded in Rockstar's published character bios
 * (see src/lib/character-evidence.ts) or in what official trailers show.
 * The DB `characters` alias/specialty fields are NOT used — they are
 * invented labels, not Rockstar wording.
 *
 * Public portraits use original site artwork and link to the official gallery.
 *
 * Ages / dates of birth (Jason, Lucia — added 25 Nov 2026) come from the
 * protagonists' in-game driver's licences, observed in-game and reported
 * by Push Square, Beebom, VGTimes and GTA6Hype (all agreeing) — OBSERVED
 * evidence, not Rockstar bio wording. Heights are NOT added: Jason's
 * licence says 6'3" but his in-game profile / police description says
 * 6'1" (Beebom, gta6.house) — unresolved discrepancy, held.
 */

import { CHARACTER_GUIDES } from "./character-guides";

export type CharacterProfileFacts = {
  roleLabel: string;
  /** Empty when no official artwork exists: the page shows an initials card. */
  portrait: string;
  portraitCredit?: { credit: string; href: string; position?: string };
  /** Character Information panel rows. */
  info: { label: string; value: string }[];
  /** Key Traits chips — only traits the bio itself supports. */
  traits: string[];
  /** Quick Facts panel rows. */
  quickFacts: { label: string; value: string }[];
  trailer: {
    videoId: string;
    title: string;
    duration: string;
    date: string;
    /** ISO upload date (YYYY-MM-DD) — explicit so no timezone shifts it. */
    uploadDate: string;
    breakdownHref: string;
  };
  relationships: { slug: string; name: string; label: string; portrait: string }[];
};

const T1 = {
  videoId: "QdBZY2fkU-0",
  title: "GTA VI — Trailer 1",
  duration: "1:31",
  date: "4 December 2023",
  uploadDate: "2023-12-04",
  breakdownHref: "/news/trailer-2-breakdown-analysis",
};
const T2 = {
  videoId: "FKUW7_I4QwA",
  title: "GTA VI — Trailer 2",
  duration: "2:47",
  date: "6 May 2025",
  uploadDate: "2025-05-06",
  breakdownHref: "/news/trailer-2-breakdown-analysis",
};

export const OFFICIAL_TRAILERS = [T1, T2] as const;

export const characterProfiles: Record<string, CharacterProfileFacts> = {
  lucia: {
    roleLabel: "Main Protagonist",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Lucia Caminos" },
      { label: "Age", value: "26" },
      { label: "Date of Birth", value: "20 November 2000" },
      { label: "Role", value: "Main Protagonist" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Leonida (Vice City)" },
      { label: "Affiliation", value: "Crime duo (with Jason Duval)" },
      { label: "Key Connection", value: "Jason Duval (Partner / Ally)" },
      { label: "First Appearance", value: "GTA VI — Trailer 1" },
      {
        label: "Known For",
        value:
          "A resilient former prisoner navigating crime, trust, and survival in Leonida.",
      },
    ],
    traits: ["Determined", "Resilient", "Driven", "Loyal"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "GTA VI Trailer 1" },
      { label: "Region", value: "Leonida (Vice City)" },
      { label: "Affiliation Type", value: "Crime Duo" },
      { label: "Focus", value: "Crime, Survival, A Better Life" },
    ],
    trailer: T1,
    relationships: [
      {
        slug: "jason",
        name: "Jason Duval",
        label: "Partner / Ally",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  jason: {
    roleLabel: "Main Protagonist",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Jason Duval" },
      { label: "Age", value: "30" },
      { label: "Date of Birth", value: "1 May 1996" },
      { label: "Role", value: "Main Protagonist" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Leonida Keys" },
      { label: "Affiliation", value: "Crime duo (with Lucia Caminos)" },
      { label: "Key Connection", value: "Lucia Caminos (Partner / Ally)" },
      { label: "First Appearance", value: "GTA VI — Trailer 1" },
      {
        label: "Known For",
        value:
          "An Army veteran in the Leonida Keys working for local drug runners — until he meets Lucia.",
      },
    ],
    traits: ["Easy-going", "Resilient", "Loyal", "Determined"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "GTA VI Trailer 1" },
      { label: "Region", value: "Leonida Keys" },
      { label: "Affiliation Type", value: "Crime Duo" },
      { label: "Focus", value: "An easy life, Lucia" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "lucia",
        name: "Lucia Caminos",
        label: "Partner / Ally",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "brian-heder",
        name: "Brian Heder",
        label: "Associate",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  cal: {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Cal Hampton" },
      { label: "Role", value: "Supporting Character" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Leonida" },
      { label: "Affiliation", value: "Jason's friend; Brian's associate" },
      { label: "Key Connection", value: "Jason Duval (Friend)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "Snooping on Coast Guard communications with a few beers and plenty of paranoia.",
      },
    ],
    traits: ["Watchful", "Paranoid", "Loyal", "Laid-back"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Leonida" },
      { label: "Affiliation Type", value: "Jason's circle" },
      { label: "Focus", value: "Coast Guard radio, beers" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "jason",
        name: "Jason Duval",
        label: "Friend",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "brian-heder",
        name: "Brian Heder",
        label: "Associate",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  "boobie-ike": {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Boobie Ike" },
      { label: "Role", value: "Supporting Character" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Vice City" },
      { label: "Affiliation", value: "Only Raw Records" },
      { label: "Key Connection", value: "Dre'Quan Priest (Business partner)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "A Vice City legend whose empire spans real estate, a strip club and a recording studio.",
      },
    ],
    traits: ["Ambitious", "Charismatic", "Business-minded", "Loyal"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Vice City" },
      { label: "Affiliation Type", value: "Only Raw Records" },
      { label: "Focus", value: "Real estate, clubs, music" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "drequan-priest",
        name: "Dre'Quan Priest",
        label: "Business partner",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "real-dimez",
        name: "Real Dimez",
        label: "Artists",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  "drequan-priest": {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Dre'Quan Priest" },
      { label: "Role", value: "Supporting Character" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Vice City" },
      { label: "Affiliation", value: "Only Raw Records" },
      { label: "Key Connection", value: "Boobie Ike (Business partner)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "A hustler turned music man, signing Real Dimez to Only Raw Records.",
      },
    ],
    traits: ["Ambitious", "Hustling", "Driven", "Loyal"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Vice City" },
      { label: "Affiliation Type", value: "Only Raw Records" },
      { label: "Focus", value: "Music, artists" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "real-dimez",
        name: "Real Dimez",
        label: "Artists",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "boobie-ike",
        name: "Boobie Ike",
        label: "Business partner",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  "real-dimez": {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Real Dimez" },
      { label: "Role", value: "Supporting Character (duo)" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Vice City" },
      { label: "Affiliation", value: "Only Raw Records" },
      { label: "Key Connection", value: "Dre'Quan Priest (Label)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "A rap duo signed to Only Raw Records after an early hit with local rapper DWNPLY.",
      },
    ],
    traits: ["Savvy", "Relentless", "Ambitious", "Loyal"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Vice City" },
      { label: "Affiliation Type", value: "Only Raw Records" },
      { label: "Focus", value: "Rap, social media" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "drequan-priest",
        name: "Dre'Quan Priest",
        label: "Label",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "boobie-ike",
        name: "Boobie Ike",
        label: "Music setting",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  "raul-bautista": {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Raul Bautista" },
      { label: "Role", value: "Supporting Character" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Leonida" },
      { label: "Affiliation", value: "Bank robbery crew" },
      { label: "Key Connection", value: "Jason Duval (Central character)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "A seasoned bank robber — confidence, charm, and cunning — hunting for talent.",
      },
    ],
    traits: ["Confident", "Charming", "Cunning", "Bold"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Leonida" },
      { label: "Affiliation Type", value: "Robbery crew" },
      { label: "Focus", value: "Big scores, talent" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "jason",
        name: "Jason Duval",
        label: "Central character",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "lucia",
        name: "Lucia Caminos",
        label: "Central character",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
  "brian-heder": {
    roleLabel: "Supporting Character",
    portrait: "/img/taish-coastal-skyline.jpg",
    info: [
      { label: "Full Name", value: "Brian Heder" },
      { label: "Role", value: "Supporting Character" },
      { label: "Status", value: "Alive" },
      { label: "Location", value: "Leonida Keys" },
      { label: "Affiliation", value: "Keys smuggling (boat yard)" },
      { label: "Key Connection", value: "Jason Duval (Tenant / associate)" },
      {
        label: "First Appearance",
        value: "Trailer 2 / official character page (May 2025)",
      },
      {
        label: "Known For",
        value:
          "A classic Keys drug runner moving product through his boat yard.",
      },
    ],
    traits: ["Experienced", "Shrewd", "Easy-going", "Patient"],
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Revealed", value: "Trailer 2 / character page" },
      { label: "Region", value: "Leonida Keys" },
      { label: "Affiliation Type", value: "Boat-yard smuggling" },
      { label: "Focus", value: "Product, sangria, shakedowns" },
    ],
    trailer: T2,
    relationships: [
      {
        slug: "jason",
        name: "Jason Duval",
        label: "Tenant / associate",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
      {
        slug: "cal",
        name: "Cal Hampton",
        label: "Associate",
        portrait: "/img/taish-coastal-skyline.jpg",
      },
    ],
  },
};

// Post-launch facts from src/lib/character-guides.ts. Jason and Lucia keep
// their licence-sourced age rows from the pre-launch profiles.
for (const [slug, guide] of Object.entries(CHARACTER_GUIDES)) {
  const base = characterProfiles[slug];
  const keep = (base?.info ?? []).filter((row) => row.label === "Age" || row.label === "Date of Birth");
  characterProfiles[slug] = {
    roleLabel: guide.roleLabel,
    portrait: guide.portrait?.src ?? "",
    portraitCredit: guide.portrait ? { credit: guide.portrait.credit, href: guide.portrait.href, position: guide.portrait.position } : undefined,
    info: [
      { label: "Full Name", value: guide.name },
      ...keep,
      { label: "Role", value: guide.roleLabel },
      ...(guide.actor ? [{ label: "Voice Actor", value: guide.actor }] : []),
      { label: "First Mission", value: guide.firstMet },
      { label: "Chapter", value: guide.chapter },
      { label: "Location", value: guide.location },
    ],
    traits: guide.traits,
    quickFacts: [
      { label: "Game", value: "Grand Theft Auto VI" },
      { label: "First Mission", value: guide.firstMet },
      { label: "Region", value: guide.location },
      ...(guide.actor ? [{ label: "Played By", value: guide.actor }] : []),
    ],
    trailer: base?.trailer ?? T2,
    relationships: guide.related.map((rel) => ({
      ...rel,
      portrait: CHARACTER_GUIDES[rel.slug]?.portrait?.src ?? "",
    })),
  };
}
