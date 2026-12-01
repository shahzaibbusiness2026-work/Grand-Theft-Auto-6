const guideSlug = "gta-6-easter-eggs-found-first-24-hours";
const originalTitle = "GTA 6 Easter Eggs: 7 Secrets Found in the First 24 Hours";
// Bumped 1 Dec 2026 by the hourly watch after adding the Bonnie & Clyde
// section to the guide (GameRant 1 Dec). The DB trigger overwrites
// updated_at to now() on EVERY edit, so any content change to this guide
// moves updated_at past reviewDate and silently disables this revision
// unless reviewDate is bumped in the same change. All revision anchors
// were verified intact against the 1 Dec content before this bump.
// NOTE FOR FUTURE EDITS: bump reviewDate past the new updated_at every
// time this guide's DB row is edited, or the live page loses this revision.
const reviewDate = "2026-12-01T04:16:00.000Z";
const towerWalkthrough = "https://www.gfinityesports.com/article/gta-6-how-to-find-the-easter-egg-on-the-tv-tower";
const npcFollowUp = "https://www.gamesradar.com/games/grand-theft-auto/the-latest-gta-6-money-farm-involves-winning-a-fist-fight-against-a-viral-npc-that-fans-once-thought-was-invincible/";

export function reviseEasterEggGuide<T extends {
  slug?: string;
  title: string;
  description?: string;
  content?: string;
  updated_at?: string;
}>(guide: T): T {
  const body = guide.content;
  if (guide.slug !== guideSlug || guide.title !== originalTitle ||
      !body?.includes("Here are seven discoveries worth hunting") ||
      (guide.updated_at && !(Date.parse(guide.updated_at) <= Date.parse(reviewDate)))) {
    return guide;
  }

  const content = body
    .replace(/^[*_]Published 20 November 2026 · Updated 24 November 2026\.[*_][ \t]*\r?\n(?:[ \t]*\r?\n)?/m, "")
    .replace(/^GTA 6 officially launched on November 19, 2026\.[^\r\n]*Here are seven discoveries worth hunting[^\r\n]*/m,
      "Start at Vespucci Island for the Fast & Furious-style car, head north of Hamlet for the painted eggs, or follow the Skunk Ape trail from Jason’s dock. The first seven entries below were reported around launch. Later finds, including the Marbelle Hotel and the Mario and Luigi hats, have their own sections. Check the story and time requirements before travelling.")
    .replace(/(^[ \t]*\| Easter egg \| Where to look \| What you find \|[ \t]*\r?\n)(?=[ \t]*\| Fast & Furious tribute \|)/m,
      "$1| --- | --- | --- |\n")
    .replace("Tall communications tower, Vice City | Painted eggs in a nest", "Radio mast north of Hamlet, southern Vice-Dale County | Painted eggs in a nest")
    .replace("Climb a Vice City tower to find an actual Easter egg", "Climb the tower north of Hamlet to find an actual Easter egg")
    .replace("A tall communications tower in central Vice City; a confirmed map pin was not provided in the initial reporting.", "The tall radio mast north of Hamlet in southern Vice-Dale County, on the mainland north of the Leonida Keys.")
    .replace(/^Search for a tall mast you can climb[^\r\n]*/m,
      `Use [Gfinity’s tower walkthrough](${towerWalkthrough}) to identify the mast from Hamlet. Take the ladder up to the platform with the large twig nest. Give yourself several minutes for the climb.`)
    .replace(/It is in a bird['’]s nest atop a tall communications tower in Vice City\./, "It is in a bird’s nest on the radio mast north of Hamlet in southern Vice-Dale County.")
    .replace(/\[PublishStory\]\(https:\/\/demo13\.publishstory\.co\/[^)]+\)/,
      "[IndiaTimes](https://www.indiatimes.com/game-guides/how-to-find-gta-6s-immortal-man-location-of-the-unkillable-npc-and-tips-to-survive-his-one-hit-attack/articleshow/136126778.html)")
    .replace(/^Players have shared footage of a strange pedestrian in Key Lento[^\r\n]*/m,
      `Players shared footage of a tough pedestrian around Key Lento nicknamed the “Immortal Man” or “Terminator.” [GamesRadar’s follow-up](${npcFollowUp}) includes footage of players defeating the NPC. His exact encounter conditions remain unclear.`)
    .replace(/^Players have shared footage of a pedestrian near a radio tower in Key Lento[^\r\n]*/m,
      `Players reported a tough pedestrian near a Key Lento radio tower. [Later gameplay footage](${npcFollowUp}) shows him being defeated. Use “Immortal Man” as the nickname when searching for the encounter.`)
    .replace(/(^## What to explore next[ \t]*\r?\n)(?:[ \t]*\r?\n)?/m,
      "$1\nFor step-by-step routes, see the [UFO encounter and secret lab guide](/news/gta-6-ufo-abduction-aliens-secret-lab-guide) or our [guide to hotel interiors in GTA 6](/gta-6-world/hotels-motels).\n\n");

  return {
    ...guide,
    title: "GTA 6 Easter Eggs and Where to Find Them",
    description: "Find GTA 6 Easter eggs across Leonida, from the radio tower near Hamlet and the Skunk Ape to the Starlet Motel UFO and Marbelle Hotel.",
    content,
    updated_at: reviewDate,
  };
}
