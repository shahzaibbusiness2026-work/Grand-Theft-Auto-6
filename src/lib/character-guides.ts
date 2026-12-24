/**
 * Post-launch character guides (15 Dec 2026).
 *
 * Every fact is attributed to the sources listed on each guide:
 * - Actors: Rockstar's launch credits as listed by VGC.
 * - Roles and missions: Output Lag and Clutchbase character guides, written
 *   from the released game.
 * - Original eight bios: Rockstar's "Only in Leonida" pages.
 *
 * Portraits: only official Rockstar Games artwork or screenshots. Characters
 * without official artwork use an initials card until a reviewed in-game
 * capture is added under /img/characters/<slug>.jpg.
 */

export const GUIDE_REVIEWED_AT = "2026-12-15";

const VGC_CAST = { label: "VGC: GTA 6 full cast from Rockstar’s credits", href: "https://www.videogameschronicle.com/guide/gta-6-full-cast-confirmed-every-actor-in-grand-theft-auto-6/" };
const OUTPUT_LAG = { label: "Output Lag: GTA 6 characters guide", href: "https://outputlag.com/guides/gta-6-characters/" };
const CLUTCHBASE = { label: "Clutchbase: GTA 6 characters", href: "https://clutchbase.app/gta6/guides/gta-6-characters" };
const ROCKSTAR_BIOS = { label: "Rockstar Games: Only in Leonida", href: "https://www.rockstargames.com/VI/only-in-leonida" };
const ROCKSTAR_PEOPLE_ART = "https://www.rockstargames.com/VI/only-in-leonida";
const ROCKSTAR_SCREENSHOTS = "https://www.rockstargames.com/VI/media/screenshots";

export type CharacterGuide = {
  name: string;
  /** Page <title>, at most 60 characters. */
  seoTitle: string;
  /** Meta description, at most 155 characters. Also the hero summary. */
  description: string;
  roleLabel: string;
  actor?: string;
  firstMet: string;
  chapter: string;
  location: string;
  /** Chapter 4+ or ending details: the page opens with a spoiler warning. */
  spoiler?: boolean;
  portrait?: { src: string; credit: string; href: string; position?: string };
  traits: string[];
  sections: { heading: string; body: string[] }[];
  missions: string[];
  faq: [string, string][];
  related: { slug: string; name: string; label: string }[];
  sources: { label: string; href: string }[];
};

const art = (src: string, position?: string) => ({ src, credit: "Official Rockstar Games artwork", href: ROCKSTAR_PEOPLE_ART, position });
const shot = (src: string, position?: string) => ({ src, credit: "Official Rockstar Games screenshot", href: ROCKSTAR_SCREENSHOTS, position });

export const CHARACTER_GUIDES: Record<string, CharacterGuide> = {
  jason: {
    name: "Jason Duval",
    seoTitle: "Jason Duval in GTA 6: Story, Voice Actor & Missions",
    description: "Jason Duval is one of GTA 6’s two playable leads, an ex-Army man doing jobs for Keys smugglers. Who voices him, his first mission and his story role.",
    roleLabel: "Main Protagonist",
    actor: "Dylan Rourke",
    firstMet: "Gone Fishing",
    chapter: "Chapter 1",
    location: "Key Lento, Leonida Keys",
    portrait: shot("/img/jason-duval-11.jpg", "60% center"),
    traits: ["Easy-going", "Loyal", "Resilient", "Determined"],
    sections: [
      { heading: "Who is Jason Duval in GTA 6?", body: [
        "Jason Duval is one of the two playable characters in GTA 6. Rockstar’s biography describes a former soldier who ended up back in the Keys doing work for local drug runners, looking for an easier life than the one he keeps getting pulled into.",
        "In the game he lives rent-free in a stilt house on Key Lento owned by Brian Heder, as long as he helps with Brian’s shakedowns. He drives a beaten-up ’70 Vapid Ganado and keeps a pet snake called Dolores.",
      ] },
      { heading: "Jason’s role in the story", body: [
        "Most of Chapter 1 is Jason’s. You start with Gone Fishing, collecting Donnie’s air drops, and then take Brian’s jobs around the Keys, from rent rounds to lab pick-ups. Lucia’s release from prison changes everything: Jason picks her up in Coming Home and the two become a crime duo.",
        "From Chapter 2 you can switch between Jason and Lucia freely after the mission Breakfast Run. In Chapter 3 the pair move to Vice City and join Raul Bautista’s heist crew.",
      ] },
      { heading: "How old is Jason Duval?", body: [
        "Jason’s in-game driver’s licence gives his date of birth as 1 May 1996, which makes him 30 during the story. Rockstar’s own bio doesn’t state an age.",
      ] },
    ],
    missions: ["Gone Fishing", "Coming Home", "Unwanted Attention", "Feng Shui", "Breakfast Run"],
    faq: [
      ["Who voices Jason in GTA 6?", "Dylan Rourke plays Jason Duval, according to Rockstar’s launch credits."],
      ["Is Jason playable in GTA 6?", "Yes. Jason and Lucia are the two playable characters, and you can switch between them after Breakfast Run in Chapter 2."],
      ["Where does Jason live in GTA 6?", "In a stilt house on Key Lento that belongs to Brian Heder. Jason lives there rent-free in exchange for helping with Brian’s jobs."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Partner" },
      { slug: "brian-heder", name: "Brian Heder", label: "Landlord and boss" },
      { slug: "cal", name: "Cal Hampton", label: "Best friend" },
      { slug: "donnie", name: "Donnie", label: "Brian’s pilot" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  lucia: {
    name: "Lucia Caminos",
    seoTitle: "Lucia Caminos in GTA 6: Story, Voice Actor & Missions",
    description: "Lucia Caminos is GTA 6’s first playable female lead, starting the game in prison. Who voices her, her family, her first missions and her story role.",
    roleLabel: "Main Protagonist",
    actor: "Manni L. Perez",
    firstMet: "Prologue",
    chapter: "Prologue",
    location: "Leonida (from Liberty City)",
    portrait: shot("/img/jason-and-lucia-19.jpg", "62% center"),
    traits: ["Determined", "Resilient", "Driven", "Loyal"],
    sections: [
      { heading: "Who is Lucia Caminos in GTA 6?", body: [
        "Lucia Caminos is one of GTA 6’s two playable characters and the series’ first female lead in a mainline game. Rockstar’s bio describes a fighter who learned early to look after her family, ended up in prison, and came out determined to build a better life.",
        "She’s originally from Liberty City. You play her first, in the prologue, while she’s still inside.",
      ] },
      { heading: "Lucia’s role in the story", body: [
        "Jason picks Lucia up on release day in Coming Home, and she stays on parole from then on. Most of Chapter 2 is hers: she rebuilds her life from the Starlet Motel in Port Gellhorn, where she meets her neighbour Vicki, and gets back in touch with her friend Andy.",
        "In Chapter 3 she reconnects with her mother, Mia Caminos, and joins Jason in Raul Bautista’s crew. Her story is tied to her son, which is covered on the Tommy page behind a spoiler warning.",
      ] },
      { heading: "How old is Lucia Caminos?", body: [
        "Lucia’s in-game driver’s licence gives her date of birth as 20 November 2000, so she’s 26 during the story. Rockstar’s bio doesn’t state an age.",
      ] },
    ],
    missions: ["Prologue", "Coming Home", "Girls’ Trip", "Breakfast Run", "Mami Knows Best"],
    faq: [
      ["Who voices Lucia in GTA 6?", "Manni L. Perez plays Lucia Caminos, according to Rockstar’s launch credits."],
      ["Why was Lucia in prison?", "The game shows her jailed after a robbery. You play the end of her sentence in the prologue, and she’s on parole for the rest of the story."],
      ["Is Lucia the first female protagonist in GTA?", "She’s the first playable female lead in a mainline Grand Theft Auto game."],
    ],
    related: [
      { slug: "jason", name: "Jason Duval", label: "Partner" },
      { slug: "mia-caminos", name: "Mia Caminos", label: "Mother" },
      { slug: "vicki", name: "Vicki", label: "Motel neighbour" },
      { slug: "tommy", name: "Tommy", label: "Son (spoiler)" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  cal: {
    name: "Cal Hampton",
    seoTitle: "Cal Hampton in GTA 6: Who He Is, Voice Actor & Missions",
    description: "Cal Hampton is Jason’s paranoid best friend in GTA 6, always listening to Coast Guard radio. Who voices him and the missions he appears in.",
    roleLabel: "Supporting Character",
    actor: "Bobby Moynihan",
    firstMet: "Gone Fishing",
    chapter: "Chapter 1",
    location: "Leonida Keys",
    traits: ["Paranoid", "Laid-back", "Loyal", "Watchful"],
    sections: [
      { heading: "Who is Cal Hampton in GTA 6?", body: [
        "Cal Hampton is Jason’s friend and one of Brian Heder’s associates. Rockstar describes him as happiest at home with a few beers, listening in on Coast Guard radio and distrustful of anyone watching him.",
        "He’s comfortable on the margins with no interest in status, spends his time on online conspiracy theories, and is suspicious of unusually organised flocks of birds. In the game he lives with his sister and her husband.",
      ] },
      { heading: "Cal’s role in the story", body: [
        "Cal rides along with Jason through Chapter 1. He’s in the opening mission, Gone Fishing, installs a police scanner app for Jason in Unwanted Attention, and turns up in Feng Shui, the night before Lucia’s release, and in Recalibration.",
      ] },
    ],
    missions: ["Gone Fishing", "Unwanted Attention", "Feng Shui", "Recalibration"],
    faq: [
      ["Who voices Cal in GTA 6?", "Bobby Moynihan plays Cal Hampton, according to Rockstar’s launch credits."],
      ["Is Cal Hampton playable?", "No. Only Jason and Lucia are playable. Cal is a supporting character in Jason’s Chapter 1 missions."],
    ],
    related: [
      { slug: "jason", name: "Jason Duval", label: "Best friend" },
      { slug: "brian-heder", name: "Brian Heder", label: "Shared boss" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },
  "brian-heder": {
    name: "Brian Heder",
    seoTitle: "Brian Heder in GTA 6: Who He Is, Voice Actor & Missions",
    description: "Brian Heder is the veteran Keys smuggler who gives Jason work and a house in GTA 6. Who voices him, his boat yard, his wife Lori and his missions.",
    roleLabel: "Supporting Character",
    actor: "Stephen Root",
    firstMet: "End of Gone Fishing, at Brian’s Boat Works & Marina",
    chapter: "Chapter 1",
    location: "Brian’s Boat Works & Marina, Leonida Keys",
    portrait: art("/img/char-brian-heder.jpg"),
    traits: ["Experienced", "Shrewd", "Cunning", "Business-minded"],
    sections: [
      { heading: "Who is Brian Heder in GTA 6?", body: [
        "Brian Heder is a drug runner from what Rockstar calls the golden age of smuggling in the Keys. He still moves product through his boat yard, Brian’s Boat Works & Marina, which he runs with his third wife, Lori.",
        "He’s Jason’s landlord. Jason lives rent-free in one of Brian’s houses on Key Lento as long as he helps out with Brian’s jobs.",
      ] },
      { heading: "Brian’s role in the story", body: [
        "Brian hands out most of Jason’s Chapter 1 work. You meet him right after Gone Fishing, and his jobs run from rent rounds like Pipework to Lab Fees and Swamped.",
        "He also links the Keys to the Vice City story: Raul Bautista is his old cellmate, and Raul first comes to dinner with Brian and Lori in Meet the Heders.",
      ] },
    ],
    missions: ["Gone Fishing", "Pipework", "Lab Fees", "Swamped", "Meet the Heders"],
    faq: [
      ["Who voices Brian Heder in GTA 6?", "Stephen Root plays Brian Heder, according to Rockstar’s launch credits."],
      ["Where is Brian’s boat yard?", "Brian’s Boat Works & Marina is in the Leonida Keys. Search for it on our interactive map."],
      ["Who is Brian Heder’s wife?", "Lori Heder, his third wife, who runs the boat yard with him."],
    ],
    related: [
      { slug: "jason", name: "Jason Duval", label: "Tenant and worker" },
      { slug: "lori-heder", name: "Lori Heder", label: "Wife" },
      { slug: "donnie", name: "Donnie", label: "Pilot" },
      { slug: "raul-bautista", name: "Raul Bautista", label: "Old cellmate" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  "boobie-ike": {
    name: "Boobie Ike",
    seoTitle: "Boobie Ike in GTA 6: Who He Is, Voice Actor & Missions",
    description: "Boobie Ike owns the Jack of Hearts club, property and a studio in Vice City. Who voices him in GTA 6, when you meet him and his missions.",
    roleLabel: "Supporting Character",
    actor: "Mike Forbs",
    firstMet: "Welcome to Vice City",
    chapter: "Chapter 3",
    location: "Vice City",
    portrait: art("/img/char-boobie-ike.jpg"),
    traits: ["Charismatic", "Business-minded", "Savvy", "Confident"],
    sections: [
      { heading: "Who is Boobie Ike in GTA 6?", body: [
        "Boobie Ike is a Vice City legend with real estate, a strip club and a recording studio, according to Rockstar’s bio. He’s one of the few who turned street money into legitimate businesses, with drug profits helping to fund them.",
        "He owns the Jack of Hearts club, where his partner Dre’Quan Priest runs the label Only Raw Records. In public he’s easy-going and approachable, but he becomes much harder to read once business is on the table.",
      ] },
      { heading: "Boobie’s role in the story", body: [
        "You meet Boobie when Jason and Lucia arrive in Vice City in Chapter 3. He calls in a favour and lends them the Bayside apartment they live in for the chapter, then sends Jason on a deal with Dre’Quan in Dealer’s Choice.",
        "He also appears in Boobie Time, Ride or Die and Bricked Up.",
      ] },
    ],
    missions: ["Welcome to Vice City", "Dealer’s Choice", "Boobie Time", "Ride or Die", "Bricked Up"],
    faq: [
      ["Who voices Boobie Ike in GTA 6?", "Mike Forbs plays Boobie Ike, according to Rockstar’s launch credits."],
      ["What club does Boobie Ike own?", "The Jack of Hearts in Vice City, where Only Raw Records is based."],
    ],
    related: [
      { slug: "drequan-priest", name: "Dre’Quan Priest", label: "Business partner" },
      { slug: "real-dimez", name: "Real Dimez", label: "Label’s artists" },
      { slug: "dwnply", name: "DWNPLY", label: "Rival rapper" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },
  "drequan-priest": {
    name: "Dre’Quan Priest",
    seoTitle: "Dre’Quan Priest in GTA 6: Only Raw Records & Voice Actor",
    description: "Dre’Quan Priest runs Only Raw Records from Boobie Ike’s club in GTA 6. Who voices him, when you meet him and how he links to Real Dimez.",
    roleLabel: "Supporting Character",
    actor: "Naiqui Macabroad",
    firstMet: "Welcome to Vice City",
    chapter: "Chapter 3",
    location: "Jack of Hearts, Crosstown, Vice City",
    portrait: art("/img/char-drequan-priest.jpg"),
    traits: ["Ambitious", "Hustling", "Charismatic", "Savvy"],
    sections: [
      { heading: "Who is Dre’Quan Priest in GTA 6?", body: [
        "Dre’Quan Priest sold drugs to get by, but his real ambition was always music. His partnership with Boobie Ike got him into the business, starting with booking performances at the Jack of Hearts.",
        "He now runs his own label, Only Raw Records, out of the club, and uses the dancers as a test audience: he judges a track by how they react to it. That’s how he’s looking for the act that can turn a reaction into a hit, and why he signed the rap duo Real Dimez.",
      ] },
      { heading: "Dre’Quan’s role in the story", body: [
        "He’s named in Chapter 2 and met in Chapter 3, when he calls Jason and Lucia to the Jack of Hearts in Crosstown as they reach the city. Jason runs a deal with him in Dealer’s Choice, and the label storyline continues with Real Dimez in Top Billing.",
      ] },
    ],
    missions: ["Welcome to Vice City", "Dealer’s Choice", "Top Billing"],
    faq: [
      ["Who voices Dre’Quan in GTA 6?", "Naiqui Macabroad, known for Chicago P.D., plays Dre’Quan Priest, according to Rockstar’s launch credits."],
      ["What is Only Raw Records?", "Dre’Quan’s record label, run out of Boobie Ike’s Jack of Hearts club. Real Dimez are signed to it."],
    ],
    related: [
      { slug: "boobie-ike", name: "Boobie Ike", label: "Business partner" },
      { slug: "real-dimez", name: "Real Dimez", label: "Signed artists" },
      { slug: "jason", name: "Jason Duval", label: "Deal partner" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },
  "real-dimez": {
    name: "Real Dimez",
    seoTitle: "Real Dimez in GTA 6: Roxy, Bae-Luxe & Their Voice Actors",
    description: "Real Dimez are Roxy and Bae-Luxe, the rap duo signed to Only Raw Records in GTA 6. Who plays them, their link to DWNPLY and their missions.",
    roleLabel: "Supporting Characters",
    actor: "Krissy Celess (Roxy Rashad) and Hood Brat (Bae-Luxe)",
    firstMet: "Top Billing",
    chapter: "Chapter 3",
    location: "Vice City",
    portrait: art("/img/char-real-dimez.jpg"),
    traits: ["Ambitious", "Confident", "Bold", "Hustling"],
    sections: [
      { heading: "Who are Real Dimez in GTA 6?", body: [
        "Real Dimez are Roxy and Bae-Luxe, friends since school who started out shaking down local drug dealers before turning their experiences into lyrics and a social media following.",
        "Rockstar’s bio says they had an early hit with DWNPLY, then five years of setbacks. Their deal with Dre’Quan Priest’s label, Only Raw Records, is their second shot at a hit single.",
      ] },
      { heading: "Real Dimez in the story", body: [
        "You meet them in the Chapter 3 mission Top Billing. Their old collaborator DWNPLY, now a rival, turns up in Top Billing and Ride or Die.",
      ] },
    ],
    missions: ["Top Billing", "Ride or Die"],
    faq: [
      ["Who voices Real Dimez in GTA 6?", "Krissy Celess plays Roxy Rashad and Hood Brat plays Bae-Luxe, according to Rockstar’s launch credits."],
      ["Who are Real Dimez signed to?", "Only Raw Records, Dre’Quan Priest’s label based at Boobie Ike’s club."],
    ],
    related: [
      { slug: "drequan-priest", name: "Dre’Quan Priest", label: "Label boss" },
      { slug: "dwnply", name: "DWNPLY", label: "Old collaborator, now rival" },
      { slug: "boobie-ike", name: "Boobie Ike", label: "Club owner" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },
  "raul-bautista": {
    name: "Raul Bautista",
    seoTitle: "Raul Bautista in GTA 6: Heist Crew, Voice Actor & Missions",
    description: "Raul Bautista is the veteran bank robber who recruits Jason and Lucia in GTA 6. Who voices him, his crew, his target bank and his missions.",
    roleLabel: "Supporting Character",
    actor: "Manny Perez",
    firstMet: "Meet the Heders",
    chapter: "Chapter 3",
    location: "Vice City",
    portrait: art("/img/char-raul-bautista.jpg"),
    traits: ["Experienced", "Bold", "Confident", "Cunning"],
    sections: [
      { heading: "Who is Raul Bautista in GTA 6?", body: [
        "Raul Bautista is a seasoned bank robber who recruits accomplices for risky jobs. He’s charming, always chasing a bigger score, and in the game he’s also Brian Heder’s old cellmate.",
        "He sees Lucia’s potential early and pushes her and Jason towards a more professional way of doing crime.",
      ] },
      { heading: "Raul’s heist crew", body: [
        "Raul comes to dinner with Brian and Lori in Meet the Heders. Jason and Lucia join his crew through First Impressions and Credit Check, where you also meet the rest of the team: Karim on alarms and cameras, Andrea on cons, and Valentina on the money.",
        "The crew’s target is the cartel’s Sinfrontera National Bank.",
      ] },
    ],
    missions: ["Meet the Heders", "First Impressions", "Credit Check", "The Missing Link"],
    faq: [
      ["Who voices Raul in GTA 6?", "Manny Perez plays Raul Bautista, according to Rockstar’s launch credits."],
      ["What bank does Raul’s crew target?", "The cartel’s Sinfrontera National Bank."],
      ["Who is in Raul’s crew?", "Karim, Andrea and Valentina, plus Jason and Lucia once they join."],
    ],
    related: [
      { slug: "rauls-crew", name: "Karim, Andrea & Valentina", label: "His crew" },
      { slug: "brian-heder", name: "Brian Heder", label: "Old cellmate" },
      { slug: "jason", name: "Jason Duval", label: "Recruit" },
      { slug: "lucia", name: "Lucia Caminos", label: "Recruit" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, CLUTCHBASE, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },

  // New profiles (15 Dec 2026)
  "lori-heder": {
    name: "Lori Heder",
    seoTitle: "Lori Heder in GTA 6: Brian’s Wife, Voice Actor & Role",
    description: "Lori Heder is Brian Heder’s third wife, who runs the Keys boat yard with him in GTA 6. Who voices her and when she appears in the story.",
    roleLabel: "Supporting Character",
    actor: "Orlagh Cassidy",
    firstMet: "Coming Home, at the Rusty Anchor",
    chapter: "Chapter 1–2",
    location: "Brian’s Boat Works & Marina, Leonida Keys",
    traits: ["Shrewd", "Business-minded", "Watchful", "Experienced"],
    sections: [
      { heading: "Who is Lori Heder in GTA 6?", body: [
        "Lori Heder is Brian Heder’s third wife. She runs Brian’s Boat Works & Marina in the Keys with him, so she’s part of the business Jason works for in Chapter 1.",
      ] },
      { heading: "Lori’s role in the story", body: [
        "She stays in the background at first and becomes more important later in Chapter 1. She appears with Brian at the Rusty Anchor in Coming Home, the day Lucia gets out, and hosts Raul Bautista with Brian in Meet the Heders.",
      ] },
    ],
    missions: ["Coming Home", "Meet the Heders"],
    faq: [
      ["Who voices Lori Heder in GTA 6?", "Orlagh Cassidy plays Lori Heder, according to Rockstar’s launch credits."],
      ["Is Lori Brian’s wife?", "Yes. She’s Brian Heder’s third wife and runs the boat yard with him."],
    ],
    related: [
      { slug: "brian-heder", name: "Brian Heder", label: "Husband" },
      { slug: "jason", name: "Jason Duval", label: "Brian’s tenant" },
      { slug: "raul-bautista", name: "Raul Bautista", label: "Dinner guest" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  donnie: {
    name: "Donnie",
    seoTitle: "Donnie in GTA 6: Brian’s Pilot, Voice Actor & Missions",
    description: "Donnie is Brian Heder’s pilot in GTA 6, dropping packages from his seaplane in the opening mission. Who voices him and the missions he’s in.",
    roleLabel: "Supporting Character",
    actor: "Brad Carter",
    firstMet: "Gone Fishing",
    chapter: "Chapter 1",
    location: "Leonida Keys",
    traits: ["Laid-back", "Experienced", "Bold", "Loyal"],
    sections: [
      { heading: "Who is Donnie in GTA 6?", body: [
        "Donnie is Brian Heder’s pilot. He drops packages from the air and calls in the drops by radio from his seaplane.",
      ] },
      { heading: "Donnie’s role in the story", body: [
        "He’s central to the first Jason mission, Gone Fishing: you collect what Donnie throws out of the plane, then pull him out of the Kingfishers’ swamp camp. His story continues in Clean Up After Donnie and Clear Skies.",
        "If you want to fly a seaplane yourself, our watercraft and aircraft guide covers where to find the Dodo in Southwind.",
      ] },
    ],
    missions: ["Gone Fishing", "Clean Up After Donnie", "Clear Skies"],
    faq: [
      ["Who voices Donnie in GTA 6?", "Brad Carter plays Donnie, according to Rockstar’s launch credits."],
      ["Where do you meet Donnie?", "In Gone Fishing, the first Jason mission, where you collect his air drops and rescue him from a swamp camp."],
    ],
    related: [
      { slug: "brian-heder", name: "Brian Heder", label: "Boss" },
      { slug: "jason", name: "Jason Duval", label: "Fellow worker" },
      { slug: "cal", name: "Cal Hampton", label: "Gone Fishing crew" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  "kenton-rees": {
    name: "Kenton Rees",
    seoTitle: "Kenton Rees in GTA 6: Treasure Hunter & Voice Actor",
    description: "Kenton Rees is Brian’s old friend and a Key Lento treasure hunter in GTA 6. Who voices him, where you meet him and what he buys from you.",
    roleLabel: "Supporting Character",
    actor: "Machel Montano",
    firstMet: "Brian’s pool, then Island Dreams",
    chapter: "Chapter 1",
    location: "Key Lento, Leonida Keys",
    traits: ["Laid-back", "Savvy", "Experienced", "Charming"],
    sections: [
      { heading: "Who is Kenton Rees in GTA 6?", body: [
        "Kenton Rees is a treasure hunter on Key Lento and an old friend of Brian Heder. He sells on what you find.",
      ] },
      { heading: "Where to meet Kenton", body: [
        "You first see him at Brian’s pool, then properly in the Chapter 1 mission Island Dreams. If you’re hunting for wrecks and loot around the Keys, see our collectibles and missables guides.",
      ] },
    ],
    missions: ["Island Dreams"],
    faq: [
      ["Who voices Kenton Rees in GTA 6?", "Machel Montano, the Trinidadian soca star, plays Kenton Rees, according to Rockstar’s launch credits."],
      ["What does Kenton Rees do?", "He’s a treasure hunter on Key Lento who sells what you find."],
    ],
    related: [
      { slug: "brian-heder", name: "Brian Heder", label: "Old friend" },
      { slug: "jason", name: "Jason Duval", label: "Works with" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  vicki: {
    name: "Vicki",
    seoTitle: "Vicki in GTA 6: Lucia’s Motel Neighbour & Voice Actor",
    description: "Vicki is Lucia’s neighbour at the Starlet Motel in GTA 6’s Chapter 2. Who voices her (Taryn Manning), her friend Dunk and the missions she’s in.",
    roleLabel: "Supporting Character",
    actor: "Taryn Manning",
    firstMet: "Girls’ Trip",
    chapter: "Chapter 2",
    location: "Starlet Motel, Port Gellhorn",
    traits: ["Bold", "Loyal", "Laid-back", "Charming"],
    sections: [
      { heading: "Who is Vicki in GTA 6?", body: [
        "Vicki is Lucia’s neighbour at the Starlet Motel, the Chapter 2 base in Port Gellhorn. She’s one of the motel regulars alongside the manager, Linda, and Wyman, who fixes classic cars.",
      ] },
      { heading: "Vicki’s role in the story", body: [
        "You meet her in Girls’ Trip. Her friend Dunk helps Lucia find painkillers, and he returns in Slam Dunk.",
        "Vicki is also the one who tells Lucia that a mechanic called Moses Watkins can set her up with a car, which leads to the Moses mission. For the motel itself, see our Port Gellhorn guide.",
      ] },
    ],
    missions: ["Girls’ Trip", "Slam Dunk"],
    faq: [
      ["Who voices Vicki in GTA 6?", "Taryn Manning, known for Orange Is the New Black, plays Vicki, according to Rockstar’s launch credits."],
      ["Where does Vicki live?", "At the Starlet Motel in Port Gellhorn, next to Lucia’s room in Chapter 2."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Neighbour" },
      { slug: "mo-watkins", name: "Moses Watkins", label: "Her mechanic contact" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, CLUTCHBASE],
  },
  "mo-watkins": {
    name: "Moses “Mo” Watkins",
    seoTitle: "Moses Watkins in GTA 6: Car Fence, Missions & Actor",
    description: "Moses “Mo” Watkins runs Watkins Auto Parts in Port Gellhorn and teaches Lucia how to steal and register cars in GTA 6. Missions and voice actor.",
    roleLabel: "Supporting Character",
    actor: "Aaron Morton",
    firstMet: "Moses (Take a Vehicle to Moses)",
    chapter: "Chapter 2",
    location: "Watkins Auto Parts, Port Gellhorn",
    traits: ["Hustling", "Savvy", "Experienced", "Laid-back"],
    sections: [
      { heading: "Who is Moses Watkins in GTA 6?", body: [
        "Moses “Mo” Watkins is a mechanic and car fence who works out of Watkins Auto Parts in Port Gellhorn. He’s the person who turns stolen cars into vehicles you can keep, and he buys the ones you don’t want.",
        "Lucia meets him in Chapter 2 on Vicki’s recommendation, when she needs a car of her own.",
      ] },
      { heading: "What happens in the Moses mission", body: [
        "The mission unlocks after Girls’ Trip. You steal any low-key parked car and drive it to Watkins Auto Parts. Moses won’t take a car with an active tracker, and the game shows a tip when you’re sitting in one he’ll accept.",
        "Inside, Moses shows Lucia how his business works. You scan three cars with the WAiNK It app to check their security, learn to break in quietly with a slim jim, and then respray and register your first stolen car for free. It ends up in the Scooter Bros app as Lucia’s personal vehicle.",
      ] },
      { heading: "What Moses unlocks", body: [
        "After the mission, Watkins Auto Parts is where you respray, register or sell stolen cars. The story continues in Daily Driver, and Moses later asks for specific vehicles to be delivered to him. Later in the game another character lets you register cars that have trackers.",
      ] },
    ],
    missions: ["Moses", "Daily Driver"],
    faq: [
      ["Who voices Moses Watkins in GTA 6?", "Aaron Morton plays Moses “Mo” Watkins, according to Rockstar’s launch credits."],
      ["Where is Moses’ garage in GTA 6?", "Watkins Auto Parts in Port Gellhorn, on Leonida’s west coast."],
      ["Why won’t Moses take my car?", "He refuses cars with an active tracker. Pick a low-key parked car without one."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Customer" },
      { slug: "vicki", name: "Vicki", label: "Sent Lucia to him" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "All Things How: Moses walkthrough", href: "https://allthings.how/?p=367085" }, { label: "MetaForge: Moses walkthrough", href: "https://metaforge.app/gta-6/gta-6-moses-walkthrough" }, { label: "GTA Wiki: Moses Watkins", href: "https://gta.wiki/wiki/Moses_Watkins" }],
  },
  "mia-caminos": {
    name: "Mia Caminos",
    seoTitle: "Mia Caminos in GTA 6: Lucia’s Mom & Mami Knows Best",
    description: "Mia Caminos is Lucia’s mother in GTA 6, now running her own real estate business. Who plays her (Roselyn Sanchez) and her Chapter 3 mission.",
    roleLabel: "Supporting Character",
    actor: "Roselyn Sanchez",
    firstMet: "Mami Knows Best (Catch Up With Mia)",
    chapter: "Chapter 3",
    location: "Peacock Bay, Vice City",
    traits: ["Business-minded", "Determined", "Charming", "Loyal"],
    sections: [
      { heading: "Who is Mia Caminos in GTA 6?", body: [
        "Mia Caminos is Lucia’s mother. For most of the early story she’s only mentioned. By the time Lucia reaches Vice City, Mia has opened her own real estate business, Caminos Associates.",
      ] },
      { heading: "Mami Knows Best: Lucia meets her mother", body: [
        "Mia gives the Chapter 3 mission Mami Knows Best, which you can only play as Lucia. It unlocks after Dealer’s Choice and appears on the map as Catch Up With Mia. You meet her for coffee at Los Bollos in Peacock Bay.",
        "The catch-up turns into a job. Mia needs help getting a run-down house in Hamlet ready for an open house, so Lucia clears the junk off the front lawn, pulls a mattress out of the pool and has to deal with an alligator that comes with it. The mission ends with Lucia knocking things down in an excavator and driving Mia back to her office.",
      ] },
      { heading: "Why Mia matters to Lucia’s story", body: [
        "Lucia’s Rockstar bio is built around protecting her family, and Mia is the family she still has around her. She’s also the grandmother of Lucia’s son, which our Tommy page covers behind a spoiler warning.",
      ] },
    ],
    missions: ["Mami Knows Best"],
    faq: [
      ["Who voices Lucia’s mom in GTA 6?", "Roselyn Sanchez plays Mia Caminos, according to Rockstar’s launch credits."],
      ["What is Lucia’s mother’s name?", "Mia Caminos. She runs a real estate business called Caminos Associates."],
      ["Can Jason play Mami Knows Best?", "No. It’s a Lucia-only mission."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Daughter" },
      { slug: "tommy", name: "Tommy", label: "Grandson (spoiler)" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "VGC: Mami Knows Best walkthrough", href: "https://www.videogameschronicle.com/guide/gta-6-mami-knows-best-mission-walkthrough/" }, { label: "GTA Boss: Mami Knows Best", href: "https://www.gtaboss.gg/gta-6/guides/gta-6-mission-mami-knows-best" }, { label: "All Things How: Mami Knows Best", href: "https://allthings.how/?p=372231" }],
  },
  "rauls-crew": {
    name: "Karim, Andrea & Valentina",
    seoTitle: "Raul’s Crew in GTA 6: Karim, Andrea & Valentina",
    description: "Karim, Andrea and Valentina make up Raul Bautista’s heist crew in GTA 6. What each one does, who voices them and when you meet them.",
    roleLabel: "Heist Crew",
    actor: "Rafi Silver (Karim), Christine Spang (Andrea), Josephine Phoenix (Valentina)",
    firstMet: "Credit Check",
    chapter: "Chapter 3",
    location: "Vice City",
    traits: ["Experienced", "Cunning", "Savvy", "Patient"],
    sections: [
      { heading: "Who is in Raul’s crew in GTA 6?", body: [
        "Raul Bautista runs a three-person team that Jason and Lucia join in Chapter 3. You meet all three in Credit Check.",
      ] },
      { heading: "What each crew member does", body: [
        "Karim is the tech man. He handles alarms, cameras and comms from a laptop.",
        "Andrea runs the cons, and she leads the party job in The Missing Link.",
        "Valentina moves Raul’s money through shell companies, and later sets Jason and Lucia up at a hotel on Ocean Beach. She also hires them for security work on the Andrés de León job. GTA Online players may recognise her from the Money Fronts update.",
      ] },
    ],
    missions: ["Credit Check", "The Missing Link"],
    faq: [
      ["Who voices Karim, Andrea and Valentina?", "Rafi Silver plays Karim, Christine Spang plays Andrea and Josephine Phoenix plays Valentina, according to Rockstar’s launch credits."],
      ["What is the crew’s target?", "Raul’s crew is after the cartel’s Sinfrontera National Bank."],
    ],
    related: [
      { slug: "raul-bautista", name: "Raul Bautista", label: "Crew leader" },
      { slug: "jason", name: "Jason Duval", label: "Crew member" },
      { slug: "lucia", name: "Lucia Caminos", label: "Crew member" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "GAMES.GG: GTA 6 characters and cast", href: "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-all-revealed-characters-playable-characters-and-cast/" }],
  },
  dwnply: {
    name: "DWNPLY",
    seoTitle: "DWNPLY in GTA 6: Denzel Curry’s Rapper, Songs & Missions",
    description: "DWNPLY (“downplay”) is the Vice City rapper played by Denzel Curry in GTA 6, Real Dimez’s old collaborator turned rival. His missions and songs.",
    roleLabel: "Supporting Character",
    actor: "Denzel Curry",
    firstMet: "Top Billing",
    chapter: "Chapter 3",
    location: "Vice City",
    traits: ["Confident", "Bold", "Ambitious", "Charismatic"],
    sections: [
      { heading: "Who is DWNPLY in GTA 6?", body: [
        "DWNPLY, pronounced “downplay”, is a famous Leonida rapper and the rival of Real Dimez. Rockstar’s bio says the duo had an early hit single with him about five years before the game. Since then they’ve signed to Only Raw Records hoping to repeat it.",
        "He travels with a bodyguard called Bush and pays a gang called Cash City for protection.",
      ] },
      { heading: "DWNPLY’s missions", body: [
        "His Chapter 3 missions are given by Dre’Quan Priest. In Top Billing, DWNPLY hijacks Real Dimez’s headline set at the Jack of Hearts, Roxy storms off, and the night turns into a search for her. He’s back in Ride or Die, and returns in Chapter 4 to crash the Dimez’s headline act again in Headliners.",
        "His personal pistol, DWNPLY’s K17, is a unique weapon variant.",
      ] },
      { heading: "DWNPLY’s music", body: [
        "DWNPLY has original tracks in the game, including “Bulletproof Ski Mask”, credited to DWNPLY and Real Dimez, and he appears on the Drunk Kings podcast. Denzel Curry also has a separate song on the radio under his own name.",
      ] },
    ],
    missions: ["Top Billing", "Ride or Die", "Headliners"],
    faq: [
      ["Who plays DWNPLY in GTA 6?", "Rapper Denzel Curry, according to Rockstar’s launch credits. He plays a fictional character, not himself."],
      ["How do you pronounce DWNPLY?", "Like “downplay”."],
      ["Is DWNPLY friends with Real Dimez?", "Not any more. They had an early hit together, but he’s now their rival."],
    ],
    related: [
      { slug: "real-dimez", name: "Real Dimez", label: "Former collaborators" },
      { slug: "drequan-priest", name: "Dre’Quan Priest", label: "Gives his missions" },
      { slug: "boobie-ike", name: "Boobie Ike", label: "Club owner" },
    ],
    sources: [ROCKSTAR_BIOS, VGC_CAST, OUTPUT_LAG, { label: "The Games Wiki: DWNPLY", href: "https://thegameswiki.com/gta6/wiki/dwnply" }, { label: "The Click: Denzel Curry’s GTA 6 role", href: "https://www.theclick.gg/?p=121783" }],
  },
  "aldo-mendez": {
    name: "Captain Aldo Méndez",
    seoTitle: "Captain Méndez in GTA 6: The Corrupt Cop Explained",
    description: "Captain Aldo Méndez is the corrupt VCPD captain hunting Jason and Lucia in GTA 6. His task force, key missions and voice actor. Contains spoilers.",
    roleLabel: "Antagonist",
    actor: "Chris McKinney",
    firstMet: "The Grassrivers Visitor Center job",
    chapter: "From Chapter 1 to Chapter 5",
    location: "Vice City Police Department",
    spoiler: true,
    traits: ["Relentless", "Cunning", "Shrewd", "Bold"],
    sections: [
      { heading: "Who is Captain Méndez in GTA 6?", body: [
        "Captain Aldo Méndez is a corrupt captain in the Vice City Police Department who leads the Serious Crimes Task Force. His unit is known for violent raids that ignore the rules, including shooting suspects who are trying to surrender. He’s the story’s main villain.",
        "Rockstar showed him in Trailer 2 and in the Extended Look, where he leads a raid on a San4San building in Rockridge, but his full name only appeared in the launch credits.",
      ] },
      { heading: "Méndez’s role in the story", body: [
        "Jason and Lucia first cross him at the Grassrivers Visitor Center. Afterwards he goes on the news to blame them for the attack, and from then on his task force keeps turning up as they work their way into Vice City.",
        "In Chapter 4 his unit is behind the raid in Sunset, the mission where Raul tells Jason and Lucia that someone has given them up to Méndez.",
      ] },
      { heading: "How Méndez’s story ends (spoiler)", body: [
        "The final confrontation comes in the Chapter 5 mission Protective Custody, where you fight through his task force before finishing Méndez himself.",
      ] },
    ],
    missions: ["What’s in the Bag?", "Sunset", "Protective Custody"],
    faq: [
      ["Who plays Captain Méndez in GTA 6?", "Chris McKinney, according to Rockstar’s launch credits."],
      ["Is Méndez the main villain of GTA 6?", "Yes. The corrupt task force captain is the main antagonist, and you face him for the last time in Protective Custody."],
      ["What is Méndez’s first name?", "Aldo. The credits list him as Captain Aldo Méndez."],
    ],
    related: [
      { slug: "jason", name: "Jason Duval", label: "Target" },
      { slug: "lucia", name: "Lucia Caminos", label: "Target" },
      { slug: "raul-bautista", name: "Raul Bautista", label: "Pressured by his unit" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "The Games Wiki: Captain Méndez", href: "https://thegameswiki.com/gta6/wiki/captain-mendez" }, { label: "PowerPyx: Méndez", href: "https://www.powerpyx.com/?p=376175" }, { label: "GTA Wiki: Missions in GTA VI", href: "https://gta.wiki/wiki/Missions_in_GTA_VI" }],
  },
  "kordell-grant": {
    name: "Kordell Grant",
    seoTitle: "Kordell Grant in GTA 6: Michael Jai White’s Character",
    description: "Kordell Grant is the bodybuilder heist boss of Ajax Gym in GTA 6, played by Michael Jai White. His crew, missions and the VCIA job. Contains spoilers.",
    roleLabel: "Antagonist",
    actor: "Michael Jai White",
    firstMet: "Making Gainz",
    chapter: "Chapter 4",
    location: "Ajax Gym, Washington Beach, Vice City",
    spoiler: true,
    traits: ["Confident", "Relentless", "Charismatic", "Bold"],
    sections: [
      { heading: "Who is Kordell Grant in GTA 6?", body: [
        "Kordell Grant, called KG, is a bodybuilder who runs a heist crew out of Ajax Gym in Washington Beach. His inner circle trains on the Trauma Floor, his private workout area.",
        "His crew is Raina Koleva, Francisco “Cisco” Delgado and Nate Bozer. He used to work with Raul Bautista, and by Chapter 4 the two are rivals.",
      ] },
      { heading: "Kordell’s missions", body: [
        "Lucia gets close to the crew from Making Gainz onwards, and Kordell gives out missions such as Power Play and Team Building. Meanwhile Raul plans to steal from him with Jason and Lucia.",
        "His big job is at Vice City International Airport, and it’s the one Raul’s crew robs in VCIA Takedown.",
      ] },
      { heading: "How Kordell’s story ends (spoiler)", body: [
        "Kordell doesn’t survive Chapter 4: Lucia kills him.",
      ] },
    ],
    missions: ["Making Gainz", "Power Play", "Team Building", "VCIA Takedown"],
    faq: [
      ["Who plays Kordell Grant in GTA 6?", "Action star Michael Jai White, for both voice and motion capture, according to Rockstar’s launch credits."],
      ["Where is Kordell Grant’s gym?", "Ajax Gym in Washington Beach, Vice City."],
      ["Who is in Kordell’s crew?", "Raina Koleva, Francisco “Cisco” Delgado and Nate Bozer."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Joins his crew" },
      { slug: "raul-bautista", name: "Raul Bautista", label: "Former partner, now rival" },
      { slug: "jason", name: "Jason Duval", label: "Robs his job" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "Beebom: who Michael Jai White plays", href: "https://beebom.com/gta-6-kordell-grant-michael-jai-white/" }, { label: "GTABase: Kordell Grant", href: "https://www.gtabase.com/gta-6/characters/kordell-grant" }, { label: "GAMES.GG: Michael Jai White’s character", href: "https://games.gg/grand-theft-auto-vi/guides/who-does-michael-jai-white-play-in-grand-theft-auto-6/" }],
  },
  "giorgio-gallo": {
    name: "Giorgio Gallo",
    seoTitle: "Giorgio Gallo in GTA 6: Penthouse, Missions & Actor",
    description: "Giorgio Gallo hosts Jason and Lucia in his Pegassi Tower penthouse through GTA 6’s Chapter 5. His missions, car and actor. Contains spoilers.",
    roleLabel: "Supporting Character",
    actor: "Sergio Castellitto",
    firstMet: "Bird in the Hand",
    chapter: "Chapter 5",
    location: "Pegassi Residences East Tower, Tequesta Retreat",
    spoiler: true,
    traits: ["Cunning", "Confident", "Charming", "Business-minded"],
    sections: [
      { heading: "Who is Giorgio Gallo in GTA 6?", body: [
        "Giorgio Gallo is the Chapter 5 host whose penthouse Jason and Lucia wake up in. It’s in the Pegassi Residences East Tower at Tequesta Retreat, and they live there for the whole final chapter.",
        "His crew, the ORCAs, is run by Vinny Capsik, played by Roger Wayne. Giorgio also owns an orange Pegassi Vitello named after him.",
      ] },
      { heading: "Giorgio’s missions", body: [
        "Bird in the Hand opens Chapter 5. Giorgio wakes the pair and sends them to change for training, then briefs them on a job: scout a Coast Guard base from a helicopter, parachute onto a boat, break into the base at night and steal a military helicopter.",
        "The next day, in Taking Liberties, you find him in the penthouse spa. He’s also part of the finale, The End of the Road.",
      ] },
    ],
    missions: ["Bird in the Hand", "Taking Liberties", "The End of the Road"],
    faq: [
      ["Who plays Giorgio Gallo in GTA 6?", "Italian actor Sergio Castellitto, according to Rockstar’s launch credits."],
      ["Where is Giorgio’s penthouse?", "In the Pegassi Residences East Tower at Tequesta Retreat, Vice City."],
      ["Who is Vinny Capsik?", "The man who runs Giorgio’s ORCAs crew, played by Roger Wayne."],
    ],
    related: [
      { slug: "jason", name: "Jason Duval", label: "Guest" },
      { slug: "lucia", name: "Lucia Caminos", label: "Guest" },
    ],
    sources: [VGC_CAST, OUTPUT_LAG, { label: "VGC: Bird in the Hand walkthrough", href: "https://www.videogameschronicle.com/guide/gta-6-bird-in-the-hand-walkthrough/" }, { label: "GTA Wiki: Bird in the Hand", href: "https://gta.wiki/w/Bird_in_the_Hand" }, { label: "All Things How: Taking Liberties", href: "https://allthings.how/gta-6-taking-liberties-walkthrough/" }],
  },
  tommy: {
    name: "Tommy (Tomás)",
    seoTitle: "Tommy in GTA 6: Lucia’s Son Explained (Spoilers)",
    description: "Who is Tommy in GTA 6? Lucia’s son Tomás and his link to Jason, explained. This page contains major story spoilers from the prologue onward.",
    roleLabel: "Story Character",
    firstMet: "Prologue",
    chapter: "Prologue, Chapters 2 and 4",
    location: "Leonida",
    spoiler: true,
    traits: ["Loyal"],
    sections: [
      { heading: "Who is Tommy in GTA 6?", body: [
        "Tomás, or Tommy, is Lucia’s son. Police find him when Lucia is arrested in the prologue, and child services take him. His custody is handled as a separate case.",
      ] },
      { heading: "Tommy and Jason", body: [
        "A flashback in Coming Home makes clear that Jason is Tommy’s father. Chapter 4’s Another Life opens with a flashback to Tommy as a baby.",
        "Our Jason, Lucia and son article covers the twist and the fan reaction in more detail.",
      ] },
    ],
    missions: ["Prologue", "Coming Home", "Another Life"],
    faq: [
      ["Does Lucia have a son in GTA 6?", "Yes. Her son Tomás, called Tommy, is taken by child services after her arrest in the prologue."],
      ["Is Jason Tommy’s father?", "Yes. A flashback in Coming Home makes that clear."],
    ],
    related: [
      { slug: "lucia", name: "Lucia Caminos", label: "Mother" },
      { slug: "jason", name: "Jason Duval", label: "Father" },
      { slug: "mia-caminos", name: "Mia Caminos", label: "Grandmother" },
    ],
    sources: [OUTPUT_LAG, CLUTCHBASE],
  },
};

/** Internal links that each guide mentions, rendered as a "Read next" list. */
export const GUIDE_LINKS: Record<string, { label: string; href: string }[]> = {
  jason: [{ label: "Jason’s ’70 Vapid Ganado", href: "/vehicles/vapid-jasons-ganado-70" }, { label: "Jason’s house on the map", href: "/map?place=jasons-house" }],
  lucia: [{ label: "Port Gellhorn and the Starlet Motel", href: "/news/gta-6-port-gellhorn-forgotten-coast-guide" }],
  cal: [{ label: "Cal Hampton: the longer article", href: "/news/gta-6-cal-hampton" }],
  "brian-heder": [{ label: "Brian Heder deep dive", href: "/news/gta-6-brian-heder-deep-dive" }, { label: "Leonida Keys", href: "/regions/leonida-keys" }],
  "boobie-ike": [{ label: "Vice City", href: "/regions/vice-city" }],
  "drequan-priest": [{ label: "GTA 6 radio stations", href: "/news/gta-6-radio-stations-podcasts-revealed" }],
  "real-dimez": [{ label: "GTA 6 radio stations", href: "/news/gta-6-radio-stations-podcasts-revealed" }],
  "raul-bautista": [{ label: "Heists and robberies guide", href: "/guides/heists-big-score-guide" }, { label: "Money guide", href: "/guides/make-money-fast" }],
  donnie: [{ label: "Seaplanes and boats guide", href: "/news/gta-6-watercraft-aircraft-guide" }],
  "kenton-rees": [{ label: "Missables guide", href: "/news/gta-6-missables-guide" }],
  vicki: [{ label: "Port Gellhorn and the Starlet Motel", href: "/news/gta-6-port-gellhorn-forgotten-coast-guide" }],
  "mo-watkins": [{ label: "GTA 6 vehicle database", href: "/vehicles" }, { label: "Money guide", href: "/guides/make-money-fast" }],
  "rauls-crew": [{ label: "Heists and robberies guide", href: "/guides/heists-big-score-guide" }],
  dwnply: [{ label: "GTA 6 radio stations", href: "/news/gta-6-radio-stations-podcasts-revealed" }],
  tommy: [{ label: "Jason, Lucia and their son: the twist", href: "/news/gta-6-jason-lucia-son-twist" }],
};
