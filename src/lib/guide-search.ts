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
  "100-percent-completion-guide": { title: "GTA 6 100% Completion Guide" },
  "all-main-characters-explained": { title: "GTA 6 Story and Characters Explained" },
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
  "best-weapons-tier-list": { title: "GTA 6 Best Weapons Tier List (Ranked by Stats)" },
  "gta-6-beginners-guide": {
    title: "How to Play GTA 6: Beginner’s Guide & First Steps",
    description: "How to play GTA 6 for the first time: what to install, the basic controls, your first drive and what to leave for later. Few spoilers.",
  },
  "gta-6-best-early-cars-steal-keep-guide": { title: "GTA 6 Best Early Cars to Steal and Keep" },
  "gta-6-best-pickup-trucks": { title: "Best Pickup Trucks in GTA 6" },
  "gta-6-collectible-cards-hamlet": { title: "GTA 6 Hamlet Collectible Cards" },
  "gta-6-collectible-cards-port-gellhorn": { title: "GTA 6 Port Gellhorn Collectible Cards" },
  "gta-6-easter-eggs-found-first-24-hours": { title: "GTA 6 Easter Egg Locations: 40+ Secrets" },
  "gta-6-free-unique-weapons-early": { description: "Free unique weapons you can get early in GTA 6, with locations and safe codes, including the Arras Bullhead speargun and La Polilla Negra KZ-59." },
  "gta-6-how-to-get-a-boat": { title: "Can You Own a Boat in GTA 6? How to Get One" },
  "gta-6-how-to-get-gloves": { title: "How to Get Gloves in GTA 6 (Not in Stores)" },
  "gta-6-la-perle-trap-house": { title: "GTA 6 La Perle Trap House Guide" },
  "gta-6-luxury-watch-locations": { title: "GTA 6 Luxury Watch Locations" },
  "gta-6-pet-cemetery-fortune-teller": { title: "GTA 6 Pet Cemetery & Fortune Teller" },
  "gta-6-planes-helicopters-locations": { title: "GTA 6 Planes & Helicopters: Locations" },
  "gta-6-ps5-controls": { title: "GTA 6 PS5 Controls: Button Guide" },
  "gta-6-secret-tattoo-locations": { title: "GTA 6 Secret Tattoo Locations" },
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
  "gta-6-stealth-guide": { title: "How to Crouch in GTA 6: Stealth & Takedowns" },
  "gta-6-trophy-list": { title: "GTA 6 Trophy List: All 55 Trophies" },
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
  "gta-6-xbox-controls": { title: "GTA 6 Xbox Controls: Button Guide" },
  "heists-big-score-guide": { title: "GTA 6 Heists & Robberies Guide" },
  "make-money-fast": { title: "How to Make Money Fast in GTA 6: Best Methods" },
};

/** Adds a guide's quick answers after its text, before any closing source note. */
export function withQuickAnswers(slug: string, content: string) {
  const answers = Object.hasOwn(GUIDE_SEARCH, slug) ? GUIDE_SEARCH[slug].answers : undefined;
  if (!answers?.length || content.includes("## Quick answers")) return content;
  const section = answers.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n");
  return `${content.trimEnd()}\n\n## Quick answers\n\n${section}\n`;
}
