/**
 * Search titles, descriptions and short answers for guides, mapped to what
 * players type (31 Dec 2026: Semrush US volumes and Search Console queries).
 *
 * Titles and descriptions change only the search result; the on-page heading
 * keeps its full wording. Keep titles under 60 characters and descriptions
 * under 160. Quick answers are added to the end of a guide when its text never
 * answers a real question directly. They repeat facts already in that guide.
 */
interface GuideSearch {
  title?: string;
  description?: string;
  answers?: { question: string; answer: string }[];
}

export const GUIDE_SEARCH: Record<string, GuideSearch> = {
  "100-percent-completion-guide": {
    title: "GTA 6 100% Completion Guide: All 35 Requirements",
    description: "Everything GTA 6 100% completion needs: all 35 requirements across the story, exploration, collectibles and discovery, with how each one works.",
  },
  "all-main-characters-explained": {
    title: "Who Are the Main Characters in GTA 6? Lucia & Jason",
    description: "Meet the main GTA 6 characters: protagonists Lucia Caminos and Jason Duval, plus Cal, Brian, Raul, Boobie Ike, Dre’Quan and Real Dimez.",
    answers: [
      {
        question: "Who is the protagonist of GTA 6?",
        answer: "GTA 6 has two protagonists, [Lucia Caminos](/characters/lucia) and [Jason Duval](/characters/jason). For everyone else, see the full list of [GTA 6 characters](/characters).",
      },
    ],
  },
  "best-gta-6-settings-ps5": {
    title: "Best GTA 6 Settings for PS5: HDR, FPS & Controls",
    description: "The best GTA 6 settings to check on PS5: HDR calibration, motion blur, audio and controller options, and why there is no 60 FPS mode.",
    answers: [
      {
        question: "What FPS does GTA 6 run at on PS5?",
        answer: "Rockstar targets 30 FPS on PS5, and the settings menu has no performance mode. See the [GTA 6 FPS test results](/news/gta-6-fps-performance) for all consoles.",
      },
    ],
  },
  "best-gta-6-settings-ps5-pro": {
    title: "GTA 6 PS5 Pro Settings: FPS, PSSR & Ray Tracing",
    description: "What GTA 6 looks like on PS5 Pro: the 30 FPS target, PSSR, ray-traced shadows, and the HDR and video settings to check first.",
    answers: [
      {
        question: "What FPS does GTA 6 run at on PS5 Pro?",
        answer: "30 FPS. As of 29 November 2026, GTA 6 has no 60 FPS performance mode on PS5 Pro.",
      },
    ],
  },
  "best-gta-6-settings-xbox-series-x": {
    title: "Best GTA 6 Settings for Xbox Series X|S",
    description: "The best GTA 6 settings on Xbox Series X and Series S: HDR, display and storage, plus the answer on 60 FPS.",
    answers: [
      {
        question: "Can GTA 6 run at 60 FPS on Xbox Series X?",
        answer: "No. GTA 6 runs at 30 FPS on Xbox, and there is no 60 FPS mode to turn on. The [FPS and performance guide](/news/gta-6-fps-performance) compares every console.",
      },
    ],
  },
  "best-weapons-tier-list": { title: "GTA 6 Best Weapons Tier List: Guns Ranked by Stats" },
  "gta-6-beginners-guide": {
    title: "How to Play GTA 6: Beginner’s Guide & First Steps",
    description: "How to play GTA 6 for the first time: what to install, the basic controls, your first drive and what to leave for later. Few spoilers.",
  },
  "gta-6-best-early-cars-steal-keep-guide": {
    title: "Best Cars in GTA 6 to Steal and Keep Early",
    description: "The best cars in GTA 6 you can steal early and keep: where to find them, which ones have trackers, and what registration costs.",
  },
  "gta-6-best-pickup-trucks": {
    title: "Best Trucks in GTA 6: All 17 Pickups Ranked",
    description: "The best GTA 6 trucks ranked by speed and off-road rating. See all 17 pickups, what each costs to register and where to find them.",
    answers: [
      {
        question: "What is the best truck in GTA 6?",
        answer: "The Karin Contender. It has the highest speed rating of the 17 base pickups and shares the best off-road rating, but it also costs the most to register, at $29,150.",
      },
    ],
  },
  "gta-6-car-customization": {
    title: "GTA 6 Car Customization: All 14 Mod Shops",
    answers: [
      {
        question: "Where can you customize cars in GTA 6?",
        answer: "At any of the 14 mod shops in this guide. To plan what to spend first, use the [car upgrade calculator](/tools/vehicle-upgrade-calculator).",
      },
    ],
  },
  "gta-6-clothing-stores": {
    title: "GTA 6 Clothes: All 67 Clothing Store Locations",
    description: "Where to buy clothes in GTA 6: all 67 stores by style and area, what outfits cost, and how to save an outfit for Jason or Lucia.",
    answers: [
      {
        question: "Where do you buy clothes and outfits in GTA 6?",
        answer: "In 67 stores across Leonida: 17 casual, 11 sportswear, 10 formal, 24 souvenir and swimwear, and 5 thrift. Branches of the same brand usually sell the same clothes.",
      },
    ],
  },
  "gta-6-collectible-cards-hamlet": { title: "GTA 6 Hamlet Collectible Cards: All 20 Locations" },
  "gta-6-collectible-cards-port-gellhorn": { title: "GTA 6 Port Gellhorn Collectible Cards: All 31" },
  "gta-6-combat-guide": {
    title: "GTA 6 Combat Guide: Fighting & Wrestling Moves",
    description: "How fighting works in GTA 6: every grapple and wrestling move, including body slams, suplexes and chokes, with PS5 and Xbox buttons.",
  },
  "gta-6-easter-eggs-found-first-24-hours": { title: "GTA 6 Easter Eggs: Locations, Secrets & Safe Codes" },
  "gta-6-free-unique-weapons-early": {
    title: "GTA 6 Free Weapons: Unique Guns to Get Early",
    description: "Free unique guns and weapons you can get early in GTA 6, with locations and safe codes, including the Arras Bullhead speargun.",
  },
  "gta-6-how-to-get-a-boat": {
    title: "GTA 6 Boats: How to Get One and Keep It Close",
    description: "Where to find boats in GTA 6: the free fishing boat in Key Lento, marinas, stealing a yacht with the Key Cloner, and why you cannot register one.",
    answers: [
      {
        question: "Can you own a yacht in GTA 6?",
        answer: "No. You can steal a yacht from a marina with the Key Cloner, but no boat can be registered as your personal vehicle.",
      },
    ],
  },
  "gta-6-how-to-get-gloves": { title: "How to Get Gloves in GTA 6 (Not in Stores)" },
  "gta-6-la-perle-trap-house": { title: "GTA 6 La Perle Trap House Guide" },
  "gta-6-luxury-watch-locations": {
    title: "GTA 6 Luxury Watches: 33 of 34 Locations",
    answers: [
      {
        question: "How many luxury watches are in GTA 6?",
        answer: "There are 34. This guide has verified locations for 33. Collecting 10 unlocks a cheat that moves time forward, and 20 lets you pause the time of day.",
      },
    ],
  },
  "gta-6-permanent-stat-boosts": {
    title: "GTA 6 Stat Boosts: Gym, Stamina & Strength",
    description: "How to raise stats in GTA 6: what the gym trains, every permanent boost to strength, stamina and focus, and the one you can miss.",
    answers: [
      {
        question: "Does the gym raise your stats in GTA 6?",
        answer: "Yes. Strength raises maximum health, Cardio raises maximum stamina and Focus makes the slow-motion effect last longer. Jason and Lucia train separately.",
      },
    ],
  },
  "gta-6-pet-cemetery-fortune-teller": { title: "GTA 6 Pet Cemetery & Fortune Teller" },
  "gta-6-planes-helicopters-locations": {
    title: "GTA 6 Planes, Jets & Helicopters: All Locations",
    description: "Where to find planes, fighter jets and helicopters in GTA 6, which one you can keep, and how many wanted stars each location costs.",
    answers: [
      {
        question: "Where are the planes in GTA 6?",
        answer: "Small planes are parked at Wild Hog Point, passenger planes at Vice City International Airport and fighter jets at Mile Zero Air Station. The one plane you can keep is at a farm in East Kelly County.",
      },
    ],
  },
  "gta-6-project-rumba": {
    title: "GTA 6 Project Rumba: Bunker Codes & Free Tank",
    description: "How to complete Project Rumba in GTA 6: both of President Russo’s bunkers, every code, the Brainwashed program and the free Ridgway tank.",
  },
  "gta-6-secret-tattoo-locations": {
    title: "GTA 6 Tattoos: All 17 Secret Tattoo Locations",
    answers: [
      {
        question: "How do you unlock secret tattoos in GTA 6?",
        answer: "Find one of the 17 hidden magazines in this guide and scan it with the WAiNK app. That unlocks the tattoo design.",
      },
    ],
  },
  "gta-6-shotguns-guide": { title: "GTA 6 Shotguns: All 30 Ranked & Locations" },
  "gta-6-sound4sound-studio": { title: "GTA 6 Sound4Sound Studio Guide" },
  "gta-6-standard-vs-ultimate-edition": {
    title: "GTA 6 Ultimate Edition vs Standard: Price & Extras",
    description: "GTA 6 Standard costs $79.99 and the Ultimate Edition $99.99. Compare what each includes, the Vintage Vice City Pack and the $20 upgrade.",
    answers: [
      {
        question: "What is the difference between GTA 6 Standard and Ultimate?",
        answer: "Both have the full story game. In the US, Standard is $79.99 and the Ultimate Edition price is $99.99. The extra $20 adds exclusive vehicles, weapons, clothes, businesses and activities.",
      },
    ],
  },
  "gta-6-stealth-guide": {
    title: "How to Crouch in GTA 6: Stealth & Takedowns",
    description: "How to crouch and take enemies down quietly in GTA 6, how detection works, and two ways to hide from the police.",
  },
  "gta-6-trophy-list": {
    title: "GTA 6 Trophy List: All 55 Trophies & Achievements",
    description: "Every GTA 6 trophy and Xbox achievement: all 55 with grades and Gamerscore, the Platinum roadmap and the one you may miss.",
    answers: [
      {
        question: "Are GTA 6 achievements on Xbox the same as the PS5 trophies?",
        answer: "Yes. Xbox has the same 55, worth 1,000 Gamerscore in total. They are all for the single-player game.",
      },
    ],
  },
  "gta-6-ultimate-edition-bonus-locations": {
    title: "GTA 6 Ultimate Edition Bonuses: All Locations",
    answers: [
      {
        question: "Is the Vintage Vice City Pack part of the GTA 6 Ultimate Edition?",
        answer: "No. It was a pre-order bonus for both editions. The [Standard vs Ultimate guide](/guides/gta-6-standard-vs-ultimate-edition) shows what each one includes.",
      },
    ],
  },
  "gta-6-weed-grow-guide": { title: "GTA 6 Weed Grow Guide" },
  "heists-big-score-guide": {
    title: "GTA 6 Heists & Robberies: How They Work",
    description: "GTA 6 heists explained: how to prepare, which missions lead to them and what to expect from Child’s Play, Power Play and The Cartel Heist.",
  },
  "make-money-fast": { title: "How to Make Money Fast in GTA 6: Best Methods" },
};

/** Adds a guide's quick answers after its text, before any closing source note. */
export function withQuickAnswers(slug: string, content: string) {
  const answers = Object.hasOwn(GUIDE_SEARCH, slug) ? GUIDE_SEARCH[slug].answers : undefined;
  if (!answers?.length || content.includes("## Quick answers")) return content;
  const section = answers.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n");
  return `${content.trimEnd()}\n\n## Quick answers\n\n${section}\n`;
}
