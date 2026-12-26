/**
 * Real GTA 6 story missions, in Story Recap order (checked 26 Dec 2026 against
 * allthings.how, KeenGamer, GameBoost and TalkEsport). Replaces the fictional
 * pre-launch concepts that /missions used to list.
 *
 * To add a walkthrough: publish the guide, then add its slug to WALKTHROUGHS
 * under the mission name. Add its video to guide-videos.ts.
 */
export type StoryChapter = { number: number; title: string; missions: string[] };

// Names that give away a major story event. Other guides hide the same three.
const SPOILERS = new Set(["1-18", "4-25", "5-7"]);

export const STORY_CHAPTERS: StoryChapter[] = [
  { number: 1, title: "Just Like Paradise", missions: [
    "Prologue", "Gone Fishing", "Gear Up", "Just a Scratch", "Lab Fees", "Unwanted Attention",
    "Pipework", "Hey Arnold!", "Island Dreams", "Feng Shui", "Coming Home", "Buck Me",
    "Clean Up After Donnie", "Down to Earth", "Clear Skies", "Day Release", "Swamped", "Don Gone",
    "Recalibration", "Tourist Trap", "Home Sweet Home", "Discharge Time"] },
  { number: 2, title: "Paradise Lost", missions: [
    "What’s in the Bag?", "Ambulance Chaser", "Just Moved In", "Girls’ Trip", "Moses", "Daily Driver",
    "Slam Dunk", "Breakfast Run", "Coffee Break", "Afternoon Delight", "Thrillbillies",
    "Twist Wrist, Smash, Grab", "Checking Out"] },
  { number: 3, title: "T*** A** Drug Money", missions: [
    "Welcome to Vice City", "Dealer’s Choice", "Meet the Heders", "Dubious Provenance", "Mami Knows Best",
    "South Leonida Real Estate", "Tyrone", "Here, Kitty Kitty", "Car Service", "Top Billing", "Boobie Time",
    "First Impressions", "Caught Slipping", "Crosstown Traffic", "Credit Check", "Steal the Zorrusso for Randy",
    "Sinfrontera National Bank", "Security Expert", "Ride or Die", "Company Property", "The Missing Link",
    "Safe Word", "Cooties", "Bricked Up", "Hidden Charges", "The Cartel Heist"] },
  { number: 4, title: "Vice City, Baby", missions: [
    "Ocean Beach", "Another Life", "Company Cars", "Lawyer Up", "Party Hard", "Heavy Lifting", "Photo/Shoot",
    "Making Gainz", "Watch It", "Cash Injections", "Amateur Hour", "Dirty Work", "Too Much Baggage",
    "Adventures in Babysitting", "Fresh Evidence", "Power Play", "Child’s Play", "Headliners",
    "Close Surveillance", "Delivery Method", "Team Building", "Fully Catered", "VCIA Takedown", "Sunset",
    "Starting From Zero"] },
  { number: 5, title: "Top of the World, Ma", missions: [
    "Bird in the Hand", "Taking Liberties", "VC Baby", "Doggie Bag", "Operation Savage Glory",
    "Protective Custody", "The End of the Road"] },
];

/** Mission name to guide slug, for published walkthroughs only. */
export const WALKTHROUGHS: Record<string, string> = {
  "Prologue": "gta-6-prologue-walkthrough",
  "Fresh Evidence": "gta-6-fresh-evidence-mission-guide",
};

export type StoryMission = {
  chapter: number;
  number: number;
  /** Shown to readers: spoiler names are withheld. */
  label: string;
  hidden: boolean;
  href?: string;
};

export const STORY_MISSIONS: StoryMission[] = STORY_CHAPTERS.flatMap((chapter) =>
  chapter.missions.map((name, index) => {
    const number = index + 1;
    const hidden = SPOILERS.has(`${chapter.number}-${number}`);
    const slug = Object.hasOwn(WALKTHROUGHS, name) ? WALKTHROUGHS[name] : undefined;
    return {
      chapter: chapter.number,
      number,
      label: hidden ? "Name hidden (story spoiler)" : name,
      hidden,
      href: slug ? `/guides/${slug}` : undefined,
    };
  }),
);

/** Where a walkthrough sits in the story, and its published neighbours. */
export function missionPosition(guideSlug: string) {
  const at = STORY_MISSIONS.findIndex(({ href }) => href === `/guides/${guideSlug}`);
  if (at < 0) return null;
  const linked = (mission?: StoryMission) => (mission?.href ? mission : undefined);
  return { mission: STORY_MISSIONS[at], previous: linked(STORY_MISSIONS[at - 1]), next: linked(STORY_MISSIONS[at + 1]) };
}
