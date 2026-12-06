const polygonKeyLento = "https://www.polygon.com/gta-6-standout-vehicles-key-lento-locations-list-grand-theft-auto/";
const informantKeyLento = "https://informant.gg/map/standout-vehicle/key-lento";

const keyLentoLocations = `## All 12 Key Lento standout vehicles

Start on the north end of the island, work through Sunset Drive and the shops, then save Gambit Bay for last. Keep WAiNK open when you reach a parked vehicle. You can log a scan without trying to take the vehicle home.

### North Key Lento

- **Spiderweb Coquette.** Find the house with the party debris upstairs. Check the garage downstairs and enter **092319** on the keypad.
- **DriveShaft Hustler.** From Kenton’s diving tours, look uphill for the property with the loop driveway. Check the left side of the loop.
- **Tropic Dawn Youga.** Look inside the marine repair warehouse. Check the building’s side entrance if the van is out of sight.
- **Turbo Ruiner.** Use the Key Lento Kahuna shop as your starting point and check the residential driveways nearby.

### Sunset Drive and the shop stops

- **Street Art Squalo, Rudolph Tao and Revolutionary Azure.** Scan these three boats from land while you work along Sunset Drive. Look for the painted Squalo in central Key Lento and the Azure on a trailer. The decorated boat and its similarly decorated house mark the Rudolph Tao stop.
- **Twinstripe Vigero.** Follow Sunset Drive south to the Isla Tropical club and check outside.
- **Shrimp & Save Shifter.** Look for the pink van at Shrimp & Save on Sunbelt Highway. Scan from the pavement to avoid setting off its alarm.
- **Flower Child Woodland.** Check the frontage of Psychic Boutique & Garden. The Wonder Whale is the landmark just north of this stop.
- **Cousin Carlo’s Akane.** Use the pizza shop as the landmark. The delivery car is outside, opposite One Stop Liquor.

### Gambit Bay

- **Rainbow Ripple L20S.** Head to the northernmost island in the southern part of the bay. Check the south shore near Merman Ray.

### Which sets do these vehicles count toward?

If you are tracking sets, Key Lento gives you three **Fine Art** finds (Tropic Dawn Youga, Street Art Squalo and Flower Child Woodland) and two **Topper** finds (the Shrimp & Save Shifter and Cousin Carlo’s Akane). Each of the other seven counts toward a different set.

- **Clout Chaser** includes Rainbow Ripple L20S.
- **DriveShaft Famous** includes DriveShaft Hustler.
- **Hot Rods** includes Turbo Ruiner.
- **Leonida Man** includes Rudolph Tao.
- **Patriot** includes Revolutionary Azure.
- **Retro** includes Spiderweb Coquette.
- **Street Racer** includes Twinstripe Vigero.

[Polygon’s field guide](${polygonKeyLento}) documents the locations. [Informant’s Key Lento map](${informantKeyLento}) has all 12 names and pins. The order above groups stops by how you approach them. The map is helpful for spotting the right driveway or shoreline before you leave the road.`;

type ParagraphEdit = readonly [anchor: string, replacement: string];
const keyLentoEdits: readonly ParagraphEdit[] = [[
  "most of the twelve are walk-up-and-scan",
  "Bring WAiNK for every stop and save the extra work for vehicles you intend to take. For the Tropic Dawn Youga, try forcing the repair warehouse’s side door or opening it with the snap gun. At Isla Tropical, the Twinstripe Vigero can be scanned from outside, but you’ll need the Key Cloner to drive it away. Scan both trailered boats while they are ashore. If you want to launch the Street Art Squalo or Revolutionary Azure, move the trailer to the water first. Neither boat can be registered. Bring a boat to reach the Rainbow Ripple L20S quickly, or swim out to Merman Ray’s island.",
]];

const newsEdits: ReadonlyMap<string, readonly ParagraphEdit[]> = new Map([
  ["gta-6-sam-houser-statement-launch", [["whether you can trace your journey", "Houser addressed newcomers and longtime players together. His message described a story whose tone and outcome depend in part on the player's choices, with enough familiar elements to welcome people back to the series."]]],
  ["gta-6-prostitutes-removed", [["lovers on the run", "Rockstar told Polygon it chose features around Jason and Lucia’s predicament. The studio pointed to pursuits, the radio, robberies and vehicle theft as systems it wanted to develop for this story. Some activities from older GTA games were left out as part of that selection."]]],
  ["gta-6-drug-supply-chain", [
    ["complex drug network we've fully mapped out", "Messinger told Polygon that Rockstar worked out how its fictional gang compounds fit together. The designers traced a route through the world and gave different locations distinct roles. The account helps explain the staging of those places. It gives players no confirmed management or trading menu."],
    ["almost none of it, by design", "The part players can interact with is the inventory item. Using one in-game gives a temporary boost to attributes such as health or stamina. Messinger's account describes what the world is doing in the background before that item reaches the player."],
    ["singular awareness and visual identities", "Rockstar technical art director Valmor Garcia told Polygon that the team gave background characters distinct appearances, reactions and lines of dialogue, with the same visual ambitions as the main cast. In the context of the fictional supply network, that detail explains how a courier can blend into an ordinary street scene while still looking like a specific person."],
    ["the npcs also react to you", "Previews describe pedestrians responding differently to the same disturbance. Some run, some watch and others get involved. A crowd can sound different depending on what is happening because the studio recorded dialogue for a range of situations. The previews also describe more than 100 interiors, with props and layouts that hint at who lives or works there."],
    ["messinger knew players would never see", "Messinger told Polygon that players would encounter only fragments of the network. Giving the team a consistent explanation for what happens offscreen helped the designers keep the scenes that players do see coherent."],
  ]],
  ["gta-6-beat-without-killing-anyone", [["it'd be a shame to ruin the run", "Harry told Polygon he started experimenting with nonlethal play because he enjoyed Hitman. Once he had advanced a fair way through the story that way, he decided to see how far he could carry the run."]]],
  ["gta-6-first-person-mode", [["player being stuck in a first-person view", "Update **1.003.000**, released November 30, closed the phone-camera bug that could lock the view in first person. Rockstar lists the camera fix in its patch notes, and Polygon, IGN and GameSpot covered the change. The steps further down describe the launch build. On an updated console, opening the phone camera will no longer reproduce the old result."]]],
  ["gta-6-fountain-of-youth-location", [["near the gun store", "In Chapter 1, finish the prologue and take a car to Capri. Start your search at the Gun Store in the southern part of town and check the nearby streets for the fountain. Game Rant uses the store as its landmark, and IGN’s November 20 footage places the pin southeast of central Capri."]]],
  ["gta-6-cheat-codes", [["screen filter cheats", "Published lists agree on **61 cheats**. Vehicle spawns make up 21 entries and visual filters account for another 16. The rest split into 11 combat options, 10 player options and three environment options. PowerPyx, Insider Gaming, AltChar and GTABase report the same count."]]],
  ["gta-6-playtime-40-percent-circana", [["crossed 40 percent of all playtime", "[GamingBolt’s December 1 launch-week report](https://gamingbolt.com/gta-6-crossed-40-percent-of-all-playtime-on-ps5-and-xbox-series-x-s-last-week) gives weekly active-user shares of **58% and 53%** and average play times of **21.1 and 23.5 hours**, in PS5 and Xbox Series X|S order."]]],
  ["gta-6-gta-plus-benefits", [["cancelling the subscription means losing access", "The sources disagree about what happens after a GTA+ subscription ends. GTABase and ShowGamer report that claimed owners retain the Elegy and Crosstown garage. Polygon says both can become unavailable. Check the current Rockstar membership terms before buying GTA+ specifically for either perk."]]],
  ["gta-6-qr-code-scan", [["only building on corsair key", "Start at the north end of Corsair Key in Mariana County, across the water northeast of Key Lento. Enter the public restrooms and look for the poster in the men’s room. Scan that poster to begin the quest. The starter scan only needs to be done once."]]],
  ["gta-6-brian-heder-deep-dive", [["make the state of leonida levitate", "In Trailer 2, Brian jokes about the volume he used to move by plane. The delivery is relaxed, but the scene makes his experience clear before Jason has to decide how much trust to put in him."]]],
]);

function normalize(value: string) {
  return value.replace(/[‘’]/g, "'").replace(/[*_`]/g, "").replace(/\s+/g, " ").toLowerCase();
}

export function correctRightsGuide(slug: string, content: string) {
  if (slug !== "gta-6-key-lento-standout-vehicles") return content;
  const withLocations = content.replace(
    /^##\s+All 12 Key Lento standout vehicles\s*\r?\n(?:(?!^##\s)[\s\S])*?^\|\s*#\s*\|\s*Standout vehicle\s*\|\s*Set\s*\|\s*Where to find it\s*\|[^\r\n]*(?:\r?\n\|[^\r\n]*)*/m,
    keyLentoLocations,
  );
  return rewriteParagraphs(withLocations, keyLentoEdits);
}

export function correctRightsArticle(slug: string, content: string) {
  const edits = newsEdits.get(slug);
  return edits ? rewriteParagraphs(content, edits) : content;
}

function rewriteParagraphs(content: string, edits: readonly ParagraphEdit[]) {
  return content.split(/(\r?\n[ \t]*\r?\n)/).map((block) => {
    const normalized = normalize(block);
    const match = edits.find(([anchor]) => normalized.includes(anchor));
    if (!match) return block;
    if (/^\s*[-*+]\s+/m.test(block)) {
      return block.replace(/^([ \t]*[-*+] )(.+)$/gm, (line, marker, text) =>
        normalize(text).includes(match[0]) ? marker + match[1] : line,
      );
    }
    return match[1];
  }).join("");
}
