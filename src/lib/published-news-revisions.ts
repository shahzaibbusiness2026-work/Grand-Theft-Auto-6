import { brianHederRevision, calHamptonRevision } from "./published-character-revisions";
import { trailersRevision } from "./published-rebuilt";
import { reviewScoresRevision } from "./published-review-scores-revision";

export const priorityEditorialRefresh = "2026-11-28T13:08:45.000Z";

const aircraftWalkthrough = "https://www.pcgamer.com/games/grand-theft-auto/gta-6-first-plane-and-helicopter/";
const wildlifeFeature = "https://gameinformer.com/exclusive/2026/09/28/exclusive-grand-theft-auto-vi-includes-over-170-animal-species";
const rockstarMedia = "https://www.rockstargames.com/VI/media/artwork-wallpapers";
// Sources for the 14 Dec 2026 water-vehicle expansion (Search Console demand:
// water helicopter, boat locations, all boats, last watercraft, anchor/autopilot).
const viceHelicopters = "https://www.vice.com/en/article/gta-6-helicopter-locations/";
const gamesGgBoat = "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-how-to-get-a-boat-and-drive/";
const gamesGgSinking = "https://games.gg/grand-theft-auto-vi/guides/gta-6-boat-sinking-why-it-happens-and-how-to-get-your-boat-back/";
const playnewsBoat = "https://www.playnews.gg/en/guides/gta-6-boat-how-to-get-one-and-steal-it-from-leonida";
const dotesportsBoat = "https://dotesports.com/gta/guides/how-to-get-a-boat-in-gta-6";
const allThingsAnchor = "https://allthings.how/?p=365131";
const gamerblurbAutoDrive = "https://gamerblurb.com/articles/gta-6-how-to-auto-drive-boat";
const gamerblurbPush = "https://gamerblurb.com/articles/gta-6-how-to-push-boat-back-into-water";
const powerpyxWatercraft = "https://www.powerpyx.com/gta-6-all-watercraft/";
// Sources for the 15 Dec 2026 wildlife expansion (Search Console demand:
// "are there crocodiles and alligators", "where to find alligators").
const allThingsAlligators = "https://allthings.how/?p=366656";
const dexertoCrocodile = "https://www.dexerto.com/wikis/gta-6/animals/hunting-animals/american-crocodile/";
const gtabossCrocodile = "https://www.gtaboss.gg/gta-6/animals/american-crocodile";
const dexertoAlbinoAlligator = "https://www.dexerto.com/wikis/gta-6/animals/hunting-animals/albino-american-alligator/";
const raiderKingGolfAlligator = "https://raiderking.com/?p=28849";
const keenGamerHunting = "https://www.keengamer.com/articles/guides/gta-6-hunting-guide-all-61-hunting-animals-and-locations/";
const spawningPointWildlife = "https://spawningpoint.com/article/gta-6-fishing-hunting-wildlife-animal-index-guide-2026";
// Sources for the 15 Dec 2026 Port Gellhorn refresh (queries: coastal motel,
// missing tourists, Chapter 2, safe code, money spots).
const gtabaseStarlet = "https://www.gtabase.com/properties/gta-6/starlet-motel-safehouse";
const gamesWikiGellhorn = "https://thegameswiki.com/gta6/wiki/port-gellhorn";
const ofzenGellhorn = "https://www.ofzenandcomputing.com/gta-6-port-gellhorn-location-guide/";
const rockstarLocations = "https://www.rockstargames.com/VI/only-in-leonida";
const bowlingWalkthrough = "https://www.pcgamer.com/games/grand-theft-auto/gta-6-bowling-alley-safe-code-location/";
// Sources for the 15 Dec 2026 map-size rewrite (Ubersuggest: "gta 6 map size"
// 4,400/mo; "map size compared to gta 5" 140; "map size vs rdr2" 90).
const vgcMapSize = "https://www.videogameschronicle.com/news/grand-theft-auto-6s-map-is-three-times-bigger-than-red-dead-redemption-2/";
const gamingBoltNyt = "https://gamingbolt.com/grand-theft-auto-6s-map-is-triple-the-size-of-red-dead-redemption-2";
const tbreakEdge = "https://tbreak.com/gta-6-map-size-gta-4-gta-5-rdr2-combined/";
const beebomViceCity = "https://beebom.com/gta-6-vice-city-is-two-times-bigger-than-gta-5-los-santos/amp/";
const spawningPointMap = "https://spawningpoint.com/article/gta-6-map-guide-leonida-regions-size-vs-gta-5-2026";
const insiderGamingMap = "https://insider-gaming.com/gta-6-map-size-revealed/";
const gamesGgMapSize = "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-map-size-vs-gta-5-and-rdr2/";
const stevivorMap = "https://stevivor.com/guides/gta-6-map/";
const gtadbFaq = "https://faq.gtadb.org/";
const notebookcheckMap = "https://www.notebookcheck.net/GTA-6-Vice-City-map-size-and-completion-time-revealed.1381025.0.html";
const rockstarLaunchUpdates = "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s";

interface NewsRevision {
  originalTitles: readonly string[];
  marker: string;
  reviewedAt?: string;
  title: string;
  seoTitle: string;
  description: string;
  content: string;
}

export const publishedNewsRevisions: Record<string, NewsRevision> = {
  "trailer-2-breakdown-analysis": trailersRevision,
  "gta-6-review-scores-metacritic-99": reviewScoresRevision,
  "gta-6-cal-hampton": calHamptonRevision,
  "gta-6-brian-heder-deep-dive": brianHederRevision,
  "gta-6-golden-bill-fake": {
    originalTitles: ["GTA 6 $100K Golden Bill Is Fake"],
    marker: "Game Rant checked the spot in the game",
    reviewedAt: "2026-11-30T04:34:00.000Z",
    title: "Is the $100K Golden Bill in GTA 6 Real?",
    seoTitle: "Is the GTA 6 $100K Golden Bill Real?",
    description: "No — the viral $100K golden bill clips are AI-generated. What the in-game check found, where the fakes came from, and money methods that actually pay.",
    content: `Skip the trip to Sahara Arena if you’re going for the money. **The reported in-game check found no $100,000 Golden Bill beside the benches shown in the viral GTA 6 clips.** The arena is a real place in Vice City. The evidence for the cash pickup stops at the clip.

## What the Sahara Arena check found

The clip sends players through the arena’s underground car park and up the stairwell at the far end. It points to the benches on the left at the top and shows a gold banknote supposedly worth $100,000. [Press F’s account of Game Rant’s November 27 gameplay check](https://news.pressf.com/article/20261127_gta_6_sekretnyy_golden_bill_na_100_000_okazalsya_feykom) describes the same route and says the ground beside those benches was empty. Both publications refer to the same check.

That check answers the location claim. The clip itself also leaves out an important step: a continuous view of the pickup and the player’s BuckMe balance changing. Coverage has described the footage as AI-generated. The published location check establishes what the writer found at the arena, and the method used to make the clip remains unverified here.

## Where to earn money in GTA 6 instead

| Where you are in the story | What to do next |
| --- | --- |
| Still in the Keys | If you already have a stash bag, see what the early fences pay for the goods you’re carrying. The payout varies by buyer and by what’s in the bag. |
| In Vice City in Chapter 3 | Take jewelry and marked bills to Yasmani in Little Cuba. If you’ve unlocked Randy’s Wish List, check his requested models before spending time on a car delivery. |
| Farther into the story | Follow Yasmani’s job leads to unlock the larger bank jobs. Check the story requirements before travelling to a vault. |

GamesRadar+ [lists the fences and the goods each one buys](https://www.gamesradar.com/games/grand-theft-auto/gta-6-fences/). PC Gamer [walks through the bank-job unlocks and vault sequence](https://www.pcgamer.com/games/grand-theft-auto/gta-6-vault-how-to-open/). Use our [GTA 6 money guide](/money-guide) to pick a method for your current chapter.`,
  },
  "gta-6-launch-bugs": {
    originalTitles: [
      "GTA 6 Launch Bugs: Prologue Crashes, Lucia Softlock and What to Do",
      "GTA 6 Launch Bugs: Crashes and Softlock",
    ],
    marker: "What to try before Rockstar patches it",
    reviewedAt: "2026-11-28T19:44:00.000Z",
    title: "GTA 6 Launch Bugs: What Rockstar Fixed and What to Check",
    seoTitle: "GTA 6 Launch Bugs: Patch Fixes and Stuck Missions",
    description: "See what Rockstar’s November 23 GTA 6 update addressed, which launch issues remain player reports, and what to check if your mission is stuck.",
    content: `Rockstar’s **November 23 launch update** for GTA 6 addresses crashes, autosave failures, stalled weather, and phone calls that can block story progression. If you are stuck, check for a game update first. The [official notes](${rockstarLaunchUpdates}) describe the affected systems and leave individual mission names unspecified.

## What Rockstar fixed in the November 23 update

| If you saw this | What the notes cover |
| --- | --- |
| The game closed unexpectedly | Several sources of crashes. |
| Progress was missing after loading | An issue that interfered with autosaving. |
| An objective or mission never appeared | Phone calls that failed to play, including some that unlock story content. |
| Weather stayed the same over long sessions | An issue that prevented normal weather changes. |
| A Wanted Level would not clear | A problem that prevented players from losing it. |

The notes also cover the gym’s deadlift bar and partners failing to hand over bags intended for fences. See our [version and patch notes coverage](/news/gta-6-update-1-002-002-patch-notes-size) for the release history.

## Which launch reports still need a case-specific check?

Players reported prologue crashes, falling through the map and missions that stopped advancing. Some players call a mission that stops advancing while the game still runs a **softlock**. The official notes cover some triggers that can block progression. For a specific objective, record the mission name and the point where it stops so you can match it to a documented fix.

This is especially useful for reports involving Lucia or the Missing Persons activity. A general fix for phone calls does not establish that your save’s problem has the same cause. Treat older workarounds as player reports unless they have been reproduced on your current build.

## What to check before replaying a mission

1. Check the console’s game-update screen and let any download finish. Relaunch GTA 6 after the update installs.
2. If the game opens, identify your most recent usable save. Use a separate slot if you choose to test an earlier save or replay a mission.
3. If the issue repeats, note the installed game version, console, mission or objective, and exact error code if one was displayed. Send those details to [Rockstar Support](https://support.rockstargames.com/).

If your issue is low frame rate and the game keeps running, see the [console performance guide](/news/gta-6-fps-performance) for platform-specific findings. If the game will not open at all, check that the download is complete and use the [installation and storage guide](/news/gta-6-file-size-210-gb-ps5-storage-guide) to confirm there is enough room.`,
  },
  "gta-6-watercraft-aircraft-guide": {
    originalTitles: [
      "From Airboats to Executive Jets: Every GTA 6 Boat, Plane & Helicopter Spotted So Far",
      "GTA 6 Seaplanes, Boats and Aircraft: Where They’ve Been Seen",
    ],
    marker: "Where to find seaplanes in GTA 6",
    reviewedAt: "2026-12-14T21:00:00.000Z",
    title: "GTA 6 Seaplane Location: Where to Find the Mammoth Dodo",
    seoTitle: "GTA 6 Water Plane Location: Mammoth Dodo",
    description: "Find the GTA 6 water plane at Sherwin Boatworks in Southwind. Route 1A turnoff, hangar and docks for the Mammoth Dodo in free roam.",
    content: `The **Mammoth Dodo seaplane** is at Sherwin Boatworks in Southwind, in the Leonida Keys. Look for the small hangar south of the lot and check the nearby docks if the hangar is empty. [PC Gamer’s launch playthrough and map images](${aircraftWalkthrough}) show both spots.

## How to find the Dodo water plane

1. Follow the Keys highway west toward Southwind near Mile Zero Air Station. [Rockstar’s printable map](${rockstarMedia}) marks this corridor as **Route 1A**.
2. After the long bridges, follow the north bend. Turn right where the concrete barrier ends, at the **Sherwin Boatworks** and **Chicki’s Tiki Bar** signs.
3. Face the water and look right, toward the small hangar. Check outside the hangar and along the dock for moored Dodos.

![Southwind route diagram showing the turn off the Keys highway, the Dodo hangar south of the boatworks lot, and the Maverick dock through a gate to the east](/img/route-diagrams/southwind-dodo-route.png?v=1a)

*Approximate route diagram by Taish Gaming, based on [PC Gamer’s retail walkthrough](${aircraftWalkthrough}).*

The Dodo’s floats let it use water as well as land. Open the [Southwind area preview on the community map](/map?place=southwind), then use the boatworks signs to find the turnoff. The map pin marks the surrounding area. Use the [Mammoth Dodo photo and source record](/vehicles/mammoth-dodo-seaplane) to identify the plane or [add the Dodo to the vehicle comparison](/compare/vehicles?ids=mammoth-dodo-seaplane) to see its documented details alongside another aircraft.

## What is parked on the other dock?

The same [retail walkthrough](${aircraftWalkthrough}) shows a **Buckingham Maverick** at a dock east of the lot entrance. Look straight ahead from the parking lot entrance for the gate to that dock. The Dodo hangar is the landmark to the south. Our [planes and helicopters guide](/guides/gta-6-planes-helicopters-locations) compares the two pickups and explains the difference between arriving by road and by air.

## Where does the seaplane appear in the story?

A Dodo also appears in [IGN’s launch gameplay](https://www.youtube.com/watch?v=3PiR0G3rVw8) during an early flight over the Keys. Use the Southwind landmarks above for the free-roam pickup. The mission footage is useful for seeing the water takeoff in action.

## Where to find the GTA 6 water helicopter

The helicopter that can land on water is the **Nagasaki Sea Sparrow**. [VICE’s helicopter location list](${viceHelicopters}) reports four places to look:

| Area | Where to look |
| --- | --- |
| Watson Bay waterways | Behind the oil tower, or on the water beside the warehouse |
| Ambrosia waterfront | On the water beside the short pier |
| Hyde Island, near Millport | The dock in front of the gate |
| Hamlet swamps | Near the Bigfoot hunters and the swamp boat, or upstream after Donnie’s cocaine recovery mission |

Aircraft don’t spawn on every visit, so try the next spot if one is empty. The Maverick on the Southwind dock is still the easiest early helicopter, but it has no floats. Our [planes and helicopters guide](/guides/gta-6-planes-helicopters-locations) covers the helipads and airstrips.

## How to get a boat in GTA 6

- **Your first boat is free.** It’s Jason’s fishing boat, tied to the dock behind his house in Key Lento ([games.gg](${gamesGgBoat})).
- **Every other boat is stolen.** There’s no boat dealer, and you can’t register a boat as a personal vehicle ([Playnews](${playnewsBoat})). Moored boats can also disappear as the story moves on, so don’t count on one staying where you left it.
- **Ultimate Edition owners** get a customised **Shitzu Squalo** speedboat in Chapter 4 ([Dot Esports](${dotesportsBoat})).
- **If Jason’s boat sinks,** let it go and leave the area. It comes back to his dock for free. Any other boat that sinks is gone ([games.gg](${gamesGgSinking})).
- **Stranded in open water?** Stay put, away from islands and other boats. After about five minutes, a dog in a life vest rides up on a jet ski and gives you a lift ([games.gg](${gamesGgSinking})).

Our [how to get a boat guide](/guides/gta-6-how-to-get-a-boat) has more pickup spots.

## Boat controls: anchor, autopilot and stuck boats

- **Drop anchor:** hold Left on the D-pad, open the **VEHICLE** tab, move to **ANCHOR** with L1 or R1, then press Cross to lower it (PS5 buttons, from [All Things How](${allThingsAnchor})). Do the same again to raise it.
- **Autopilot:** set a waypoint on the water, switch to Cinematic Mode, then hold Circle on PS5 or B on Xbox to start Auto-Drive. Hold Down on the D-pad to take the wheel back ([Gamerblurb](${gamerblurbAutoDrive})).
- **Beached boat:** get out, walk against the hull and press Square on PS5 or X on Xbox to push it into the water. A **RESET** prompt can also appear in the bottom-right corner when the game spots a stuck boat ([Gamerblurb](${gamerblurbPush})).

The [controls page](/controls) lists the rest of the driving, flying and swimming buttons.

## How many boats are in GTA 6?

The Progress menu counts **28 watercraft**, under **Progress → Vehicles → Watercraft** ([PowerPyx](${powerpyxWatercraft})). A boat is logged the first time you drive it or scan it with the WAiNK app (hold Up on the D-pad). If you’re missing your last watercraft for 100% completion, compare that menu with [PowerPyx’s list](${powerpyxWatercraft}), which follows the same order.

## More boats and aircraft in GTA 6

Rockstar’s [Ultimate Edition contents](https://www.rockstargames.com/VI/add-ons/ultimate-edition) name the **Shitzu Squalo** and **Crest Kayak** among its extras. Visit the [Ultimate Edition bonus locations guide](/guides/gta-6-ultimate-edition-bonus-locations) for the chapter and edition requirements, or browse the [vehicle catalog](/vehicles) for other documented aircraft and watercraft.`,
  },
  "vice-city-wildlife-ecosystem": {
    originalTitles: [
      "The Living State: Alligators, Everglades & Dynamic Ecosystems",
      "Are There Alligators in GTA 6? Sightings and Wildlife",
    ],
    marker: "How many animals are actually in GTA 6?",
    reviewedAt: "2026-12-14T21:30:00.000Z",
    title: "GTA 6 Alligators and Crocodiles: Where to Find Them and How to Hunt",
    seoTitle: "Are There Alligators in GTA 6? Wildlife",
    description: "Yes — GTA 6 has alligators in Grassrivers. See where flamingos, deer and sea turtles appear, plus hunting and fishing in Mount Kalaga.",
    content: `**Yes, GTA 6 has alligators, and American crocodiles too.** Alligators live in Leonida’s freshwater wetlands, from Grassrivers to the Atlee River. Crocodiles keep to the tropical coast. Both can be hunted, and both are dangerous on foot. [Game Informer’s wildlife feature](${wildlifeFeature}) reports more than 170 animal species across the game.

## Where to find alligators in GTA 6

- **Grassrivers and the Atlee River.** Look along the waterways and in the long grass. Alligators also lie on dry land, so watch your feet during Donnie’s lost-drugs job ([All Things How](${allThingsAlligators})).
- **Keep your distance.** An alligator can kill you if you’re on foot ([All Things How](${allThingsAlligators})). An airboat is the safer way to search the swamp.
- **Rare albino alligator.** An uncommon albino variant turns up occasionally in the wetlands ([Dexerto](${dexertoAlbinoAlligator})).
- **Unique alligators.** Bret texts you about one-off animals. One is the golf course alligator, logged as a “Unique Alligator” when you find and shoot it ([Raider King](${raiderKingGolfAlligator})).

Our [American alligator page](/wildlife/american-alligator) shows the scene from Rockstar’s first trailer, where one walks into a convenience store.

## Are there crocodiles in GTA 6?

Yes. The **American crocodile** is the largest reptile in Leonida. It prefers salt water, so search the coast in the tropical south rather than the swamps ([Dexerto](${dexertoCrocodile})). From Chapter 2, you need one for **“Crocodile Meat and Cottonmouth Glands”**, Bret Vogel’s sixth Target Deck ([GTABoss](${gtabossCrocodile})).

| | Alligator | Crocodile |
| --- | --- | --- |
| Habitat | Freshwater wetlands: Grassrivers, Atlee River | Salt-water coast in tropical Leonida |
| Rare variant | Albino American alligator | Unique crocodile (one-off) |
| Needed for | “Alligator Kills” challenge (3 kills) | Bret’s sixth Target Deck |

## How to hunt alligators and crocodiles

1. **Unlock hunting through Bret Vogel.** His hunting requests then show up as purple markers on your map ([KeenGamer](${keenGamerHunting})).
2. **Bring the Shrewsbury SM-69.** It’s the recommended weapon for both reptiles, so a single clean shot does the job ([GTABoss](${gtabossCrocodile})).
3. **Check the name before you shoot.** A request for a specific animal only counts that exact animal ([KeenGamer](${keenGamerHunting})).
4. **Keep the carcass pristine.** It sells for more money ([KeenGamer](${keenGamerHunting})).

For the **“Alligator Kills”** challenge, kill three wild alligators. It’s the first tile in the animal challenges ([All Things How](${allThingsAlligators})). All 15 of Bret’s Target Decks count towards 100% completion ([Spawning Point](${spawningPointWildlife})).

## Where to find other GTA 6 animals

| Region | What to look for |
| --- | --- |
| Mount Kalaga National Park | Deer, bears and foxes ([KeenGamer](${keenGamerHunting})) |
| Grassrivers | Alligators, flamingos and other wetland birds. See our [flamingo evidence page](/wildlife/american-flamingo) |
| Leonida Keys | Sea turtles and reef fish. Rockstar’s screenshots show a turtle beside a diver and a wreck |

Fishing in free roam is catch-and-release and doesn’t pay ([Spawning Point](${spawningPointWildlife})), so hunting is where the money is.

## How many animals are actually in GTA 6?

[Game Informer](${wildlifeFeature}) puts the total above 170 species, covering birds, land mammals, fish and reptiles, both native and invasive. Rockstar’s [Mount Kalaga profile](${rockstarLocations}) names hunting and fishing among the region’s activities.

Exploring on foot? The [Grassrivers region guide](/regions/grassrivers) covers mangrove and waterway landmarks, and the [Mount Kalaga guide](/regions/mount-kalaga) covers forest trails. The [community map](/map) helps you find the general area.`,
  },
  "gta-6-port-gellhorn-forgotten-coast-guide": {
    originalTitles: ["Port Gellhorn in GTA 6: Locations, Story Clues and What Rockstar Confirmed"],
    marker: "Where is Port Gellhorn on the GTA 6 map?",
    reviewedAt: "2026-12-15T04:30:00.000Z",
    title: "Port Gellhorn in GTA 6: Map, Starlet Motel and Chapter 2 Guide",
    seoTitle: "GTA 6 Port Gellhorn: Map & Chapter 2 Jobs",
    description: "Find Port Gellhorn on Leonida’s west coast and use Starlet Motel, Brooks Boatworks and Kingpin Bowling to get oriented in Chapter 2.",
    content: `**Port Gellhorn is in Kelly County, on Leonida’s north-west coast**, south of Draper Island on [Rockstar’s printable map](${rockstarMedia}). It’s where **Chapter 2** happens: Jason and Lucia lie low at the Starlet Motel while they take jobs around town ([The Games Wiki](${gamesWikiGellhorn})). Search [Port Gellhorn on our community map](/map?place=port-gellhorn) to zoom to the town.

## Where is the motel in Port Gellhorn?

The coastal motel you keep returning to is the **Starlet Motel**, a run-down roadside motel on US-183 at the east side of town ([The Games Wiki](${gamesWikiGellhorn})). It’s a free safehouse. You can save your game there, and its garage holds one vehicle ([GTABase](${gtabaseStarlet})).

Don’t confuse it with the **La Cascara Motel**, a separate motel that turns up in Chapter 2’s robberies.

## Port Gellhorn safes and robberies

| Location | What to know |
| --- | --- |
| Brooks Boatworks | In the north-west of town. During the robbery, the wall map by the whiteboard has clues for several nearby safes. |
| Kingpin Bowling | An optional Chapter 2 robbery. The clue to its safe combination is at Brooks Boatworks. |
| La Cascara Motel | Part of the same group of robberies. |

[PC Gamer’s Chapter 2 walkthrough](${bowlingWalkthrough}) explains how the boatworks clue ties these jobs together. For the codes and vault layouts, see our [heists, safes and vaults guide](/guides/heists-big-score-guide).

## Things to do in Port Gellhorn

- **Rodgers Shooting Range** has six courses ([The Games Wiki](${gamesWikiGellhorn})).
- **Gellhorn International Raceway** hosts dirt racing, and the trails around town suit off-road bikes ([Of Zen and Computing](${ofzenGellhorn})).
- **Gellhorn Fun Fair** is an abandoned fairground and one of the town’s landmarks ([The Games Wiki](${gamesWikiGellhorn})).
- **The missing tourists side story** starts here. Our [missing tourists guide](/news/gta-6-missing-tourists-serial-killer-guide) walks you through it.

Before you leave for Chapter 3, check the [missables guide](/news/gta-6-missables-guide) for anything you can only do in this part of the story.

## Why Port Gellhorn looks different from Vice City

Rockstar’s [destination profile](${rockstarLocations}) presents Port Gellhorn as a former holiday town of cheap motels and closed attractions. Vice City is on the other side of the state, so check which coast you’re on before you set a waypoint by a neighbourhood name. The [Port Gellhorn region page](/regions/port-gellhorn) sums up what Rockstar has confirmed about the town.`,
  },
  "map-size-comparison-gtav-rdr2": {
    originalTitles: ["GTA 6 Map Size in km²: Why There Is No Official Number Yet"],
    marker: "Why map-size estimates differ",
    reviewedAt: "2026-12-15T10:00:00.000Z",
    title: "GTA 6 Map Size: How Big Is Leonida Compared to GTA 5 and RDR2?",
    seoTitle: "GTA 6 Map Size vs GTA 5 & RDR2: How Big Is It?",
    description: "Rockstar says Leonida is about twice GTA 5’s map. See the official comparisons, the land area measured from the official map, and the drive time.",
    content: `**Rockstar has not published a GTA 6 map size in square miles or kilometres.** It has described the map in comparisons with its earlier games instead. Rockstar North’s Rob Nelson told TGG that Leonida is **about twice the size of GTA 5’s map** and **three times the size of Red Dead Redemption 2’s** ([VGC](${vgcMapSize})). The GTADB mapping project measures Leonida’s land area at **about 82.7 km² (31.9 sq mi), 1.66 times GTA 5’s 49.7 km²** ([GTADB](${gtadbFaq})).

## How big is the GTA 6 map?

| Measure | Figure | Source | Status |
| --- | --- | --- | --- |
| Compared with GTA 5 | About twice the size | Rob Nelson to TGG ([VGC](${vgcMapSize})) | Rockstar comparison |
| Compared with RDR2 | Three times the playable area | The New York Times ([GamingBolt](${gamingBoltNyt})) | Rockstar comparison |
| Compared with three games | Landmass nearly as large as GTA 4, GTA 5 and RDR2 combined | Edge, October 2026 ([tbreak](${tbreakEdge})) | Rockstar comparison |
| Vice City | Twice the size of Los Santos | Rob Nelson to Trois Couleurs ([Beebom](${beebomViceCity})) | Rockstar comparison |
| Land area | About 82.7 km² (31.9 sq mi), 1.66× GTA 5 | GTADB measurement, excluding lakes and rivers ([GTADB](${gtadbFaq})) | Community measurement |
| Land plus coastal water within 100 m | About 113.4 km², 2.01× GTA 5 | Same measurement ([GTADB](${gtadbFaq})) | Community measurement |
| Dry land on the printable map | About 89 km² (34.5 sq mi) | Measured from the poster’s scale ([Spawning Point](${spawningPointMap})) | Community measurement |
| North to south, west to east | About 18.0 km by 12.2 km | Same poster measurement | Community measurement |
| Road-connected mainland | About 73 km² (28 sq mi) | Same poster measurement | Community measurement |

The poster figure uses the scale printed on Rockstar’s poster, so it describes the poster’s geometry. None of these figures is published by Rockstar. You can [download the same map from Rockstar](/news/gta-6-map-guide-leonida-regions-size) and check it yourself.

## GTA 6 map size vs GTA 5

Rockstar’s answer is “about twice the size”. Rockstar has never given an area for GTA 5 either, so every GTA 5 baseline is a community figure. A commonly cited one is about 75–80 km² including the ocean around the island, or about 50 km² of land ([Insider Gaming](${insiderGamingMap})).

That is where the widely repeated “160 km²” for GTA 6 comes from. It is 80 km² doubled, not a measurement of Leonida ([Notebookcheck](${notebookcheckMap})). GTADB measured both games the same way: 82.7 km² of land in GTA 6 against 49.7 km² in GTA 5, or **1.66 times**. Count land plus the coastal water within 100 m and the ratio reaches about **2.01 times**, which matches Rockstar’s “twice the size” ([GTADB](${gtadbFaq})).

Size is only part of the difference. Rockstar also says Vice City alone is twice the size of Los Santos, and that Leonida’s towns and built-up areas add up to about **eleven times** GTA 5’s ([Beebom](${beebomViceCity})).

## GTA 6 map size vs RDR2

Rockstar says Leonida is three times the playable area of Red Dead Redemption 2 ([GamingBolt](${gamingBoltNyt})). Community estimates for RDR2 are around 75 km² ([Notebookcheck](${notebookcheckMap})). That ratio doesn’t line up with an 89 km² land measurement, which suggests Rockstar’s comparison counts more than dry land, such as water and the areas you can reach offshore. Rockstar hasn’t said exactly what it measured, so don’t expect the official ratios and the community areas to reconcile.

## How long does it take to drive across Leonida?

About ten minutes by highway. Spawning Point timed the longest continuous GPS highway route, about 24.7 km from near the Mile Zero Air Station to Bonanza. An Invetero Coquette made it in 10 minutes 13 seconds without collisions. A mid-range sedan took 10 minutes 53 seconds. For comparison, the same outlet timed GTA 5’s Paleto Bay to Terminal docks run at 5 minutes 8 seconds ([Spawning Point](${spawningPointMap})).

Use our [map distance calculator](/tools/map-distance-calculator) to estimate a trip between two places.

## Is there fast travel in GTA 6?

There’s no free teleport from the pause map. You can take a Paradise Taxi straight away, or use RydeMe after Chapter 1’s “Buck Me” mission. Both let you pay $100 to skip the ride. Buses and trains run on schedules, and switching between Jason and Lucia moves you to the other character ([Spawning Point](${spawningPointMap})). The map starts fogged and clears as you enter each area ([GAMES.GG](${gamesGgMapSize})).

## Regions and counties on the GTA 6 map

Rockstar’s destination profiles introduce six regions: Vice City, the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park ([Only in Leonida](${rockstarLocations})). The printable map also names five counties, Vice-Dale, Mariana, Kelly, Leonard and Lummox, but doesn’t draw borders between them ([Spawning Point](${spawningPointMap})).

To find a place, open the [interactive Leonida map](/map) or read the [region profiles](/regions) to plan a route.

## Why do GTA 6 map size estimates differ?

Most numbers you’ll see were made before launch, from leaked coordinates, trailer frames or fan maps. A leak-based estimate put the landmass at 83 km², and a community map project revised its own land figure from nearly 110 km² down to about 85.6 km² ([Stevivor](${stevivorMap})). Other figures add the surrounding water, which doubles some totals.

Before you trust a figure, check three things:

- **What it counts.** Land only, or land plus ocean and bays.
- **Where the scale comes from.** The official poster’s legend, leaked coordinates or an overlay of another game.
- **Whether it’s area or length.** Some widely shared numbers are distances in kilometres, not square kilometres.

## Frequently asked questions

### How many square kilometres is the GTA 6 map?

Rockstar hasn’t said. GTADB measures about 82.7 km² (31.9 sq mi) of land, and about 113.4 km² if you include coastal water within 100 m of the shore.

### Is the GTA 6 map bigger than GTA 5?

Yes. Rockstar says it’s about twice the size of GTA 5’s map. Measured land against land, it’s about 1.66 times bigger.

### Is the GTA 6 map bigger than Red Dead Redemption 2?

Yes. Rockstar says it’s three times RDR2’s playable area and, with GTA 4 and GTA 5, nearly as large as all three maps combined.

*Correction history.* On October 27, 2026 we withdrew unsupported ratios and developer quotations that earlier versions attributed without a traceable source. This December 15 update cites each Rockstar comparison to the report that carried it and labels community measurements separately.`,
  },
  "gta-6-map-guide-leonida-regions-size": {
    originalTitles: ["GTA 6 Map Guide: Leonida Regions, Size & Locations"],
    marker: "Get Rockstar's official Leonida map free",
    reviewedAt: "2026-12-15T10:00:00.000Z",
    title: "GTA 6 Leonida Map: Official Download and Regions",
    seoTitle: "GTA 6 Leonida Map: Official Download & Regions",
    description: "Download Rockstar’s official printable map of Leonida and find Vice City, the Leonida Keys, Grassrivers and the other GTA 6 regions on it.",
    content: `Rockstar offers a **free official map of Leonida** on its GTA 6 media page. Open [Rockstar’s artwork and wallpapers](${rockstarMedia}) and find **Leonida Map & Cover Art Poster**. Use the map option if you want the state layout or the print-ready option if you plan to print it.

## Find the main regions on the Leonida map

| Destination | Where to start |
| --- | --- |
| Vice City | On the southeastern side of the map. Use the airport and the waterfront to orient yourself. |
| Leonida Keys | The southern island chain. Look for the Southwind and Key Lento labels. |
| Grassrivers | The wetlands inland from the southwest coast. |
| Port Gellhorn | The west coast. Look just south of Draper Island. |
| Ambrosia | Inland, near Route 35. |
| Mount Kalaga National Park | In the north of Leonida. |

Rockstar introduces those six destinations in [Only in Leonida](${rockstarLocations}). For a closer look at a town or to share a location, open the [interactive community map](/map). The [Vice City and Leonida guide](/guides/vice-city-map-guide) explains how to use both maps when planning a trip.

## How large is the GTA 6 map?

Rockstar hasn’t given an area. It says Leonida is about twice the size of GTA 5’s map ([VGC](${vgcMapSize})). The GTADB mapping project measures about 82.7 km² of land, 1.66 times GTA 5 ([GTADB](${gtadbFaq})). On this poster the state spans about 18 km from north to south ([Spawning Point](${spawningPointMap})). Our [GTA 6 map size comparison](/news/map-size-comparison-gtav-rdr2) covers GTA 5, RDR2 and the drive time across the state.

Rockstar’s [launch announcement](https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available) links to the printable map and points to IGN’s guide. For a mission marker or an entrance, check the in-game pause map and a walkthrough that documents that objective.

*Correction history.* Earlier coverage removed unsupported map-size ratios and travel claims. The November 19 update added Rockstar’s printable map.`,
  },
};
