import { easterEggsGuideRevision, freshEvidenceGuideRevision } from "./published-long-guide-revisions";
import { moneyGuideRevision } from "./published-money-guide-revision";
export const CONTROL_SCREEN_SOURCE =
  "https://www.gtabase.com/articles/gta-6/gta-6-controls-guide-ps5-xbox-button-layout";
export const ROCKSTAR_CONTROL_SETTINGS =
  "https://support.rockstargames.com/articles/4jUHNdP22SmaKSF8DWqhXC/how-to-change-grand-theft-auto-vi-settings";
export const ROCKSTAR_ACCESSIBILITY =
  "https://support.rockstargames.com/articles/5g5CmDTne3WcpK7nsWsMR8/grand-theft-auto-vi-accessibility-features";
export const ROCKSTAR_CONSOLE_PERFORMANCE =
  "https://www.rockstargames.com/newswire/article/89834o94713o21/pre-load-grand-theft-auto-vi-now";
export const RETAIL_HDR_MENU =
  "https://allthings.how/gta-6-hdr-calibration-display-settings/";

const controllerSource = `[GTA Base’s guide drawn from the retail control menus](${CONTROL_SCREEN_SOURCE})`;
const settingsSource = `[Rockstar’s settings reference](${ROCKSTAR_CONTROL_SETTINGS})`;
const accessibilitySource = `[Rockstar’s accessibility reference](${ROCKSTAR_ACCESSIBILITY})`;
const playStationDisplay = "https://www.playstation.com/en-us/support/hardware/ps5-4k-resolution-guide/";
const hdrMeasurements = "https://www.hdtvtest.co.uk/news/gta-6-in-hdr-appears-too-dark-but-is-it-broken-or-not";
const digitalFoundryComparison = "https://www.youtube.com/watch?v=lhx-NZmGAdQ";

// Sources for the 15 Dec 2026 weapons tier list ("gta 6 best weapons" 720/mo).
const weaponMenuCaptures = "https://gtaplaybook.com/gta6/weapons/";
const gamesWikiFfSr = "https://thegameswiki.com/gta6/wiki/fairview-ff-sr";
const exputerMediator = "https://gta.exputer.com/gta-6/weapons/hawk-and-little-mediator/";
const exputerMoreland = "https://gta.exputer.com/gta-6/weapons/moreland-850-shotgun/";
const exputerSm69 = "https://gta.exputer.com/gta-6/weapons/shrewsbury-sm-69/";
const exputerDuke556 = "https://gta.exputer.com/gta-6/weapons/duke-556/";
const gmTreksBoomer = "https://gmtreks.com/gta6/page/01M870VTN9ZBHDAPX9XTFSACCW";
const retrobrokerColdWar = "https://retrobroker.com/en-US/us/blog/gta-6-cold-war-556-location-guide";
const holdToResetBrainwashed = "https://holdtoreset.com/gta-6-brainwashed-guide/";
const dexertoMustang = "https://www.dexerto.com/wikis/gta-6/weapons/revolvers/duke-mustang-357/";
const dexertoAz1200 = "https://www.dexerto.com/wikis/gta-6/weapons/shotguns/girardi-az1200/";

interface GuideRevision {
  originalTitle: string;
  marker: string;
  title: string;
  description: string;
  content: string;
  reviewedAt?: string;
  /** Keeps winning over later CMS saves for as long as the old text (marker) is there. */
  untilReplaced?: boolean;
}

const currentGuideReview = "2026-11-28T13:08:45.000Z";
const settingsGuideReview = "2026-11-29T04:13:27.000Z";
const settingsGuideBatteryReview = "2026-11-29T13:20:00.000Z";
const settingsGuideDowngradeReview = "2026-11-29T17:04:00.000Z";

export const publishedGuideRevisions: Record<string, GuideRevision> = {
  "make-money-fast": moneyGuideRevision,
  "gta-6-easter-eggs-found-first-24-hours": easterEggsGuideRevision,
  "gta-6-fresh-evidence-mission-guide": freshEvidenceGuideRevision,
  "best-gta-6-settings-ps5": {
    originalTitle: "Best GTA 6 Settings for PS5: HDR, Audio & Controls",
    marker: "What to inspect inside GTA VI after release",
    reviewedAt: settingsGuideDowngradeReview,
    title: "GTA 6 PS5 Settings for HDR, Audio and Controls",
    description: "Set up GTA 6 on base PS5. Find the retail HDR calibration, motion blur, subtitles, audio and DualSense settings, and understand the 30 FPS target.",
    content: `On base PS5, open **Settings → Display → HDR Calibration** inside GTA 6 to set up the picture. Use **Controller** for stick response and DualSense effects, and **UI** for subtitles. The console version targets **30 FPS** and has no selectable 60 FPS performance mode as of 29 November 2026. See [Rockstar’s console announcement](${ROCKSTAR_CONSOLE_PERFORMANCE}) and the [retail PS5 Display menu captures](${RETAIL_HDR_MENU}).

## Set up HDR on base PS5

1. From the **PS5 home screen**, open **Settings → Screen and Video → Video Output**. Check the connected display’s HDR support and use **HDR → On When Supported** if you want HDR output for compatible games. [PlayStation video-output guide](${playStationDisplay}).
2. Pause **GTA 6**, open **Settings → Display**, turn HDR on and select **HDR Calibration**. The retail menu shows **Max Brightness**, **Black Levels** and **Paper White**. Use the bright and dark test scenes, then check the result during play. [Retail calibration screen captures](${RETAIL_HDR_MENU}).
3. Change one slider at a time. If the picture looks washed out or dark, check that the PlayStation and TV use compatible RGB ranges and compare the same in-game location before changing another setting. HDTVTest’s measurements used specific displays, so adjust to your own screen and room. [HDTVTest’s HDR comparison](${hdrMeasurements}).

## Adjust motion, audio and DualSense

| If you want to change | Open this GTA 6 tab |
| --- | --- |
| Motion blur strength or bright flash effects | **Display → Visual Effects** |
| Subtitle size or contrast | **UI → Subtitles & Captions** |
| Dialogue volume or mono audio | **Audio** |
| Camera shake or camera-follow speed | **Camera** |
| Stick deadzones, aim sensitivity or adaptive triggers | **Controller** |
| Default, Classic or Left-Handed layout | **Control Scheme** |

Start with the change that solves the problem you notice, then repeat the same action to judge it. See ${accessibilitySource} for the documented options and the [PS5 controls guide](/guides/gta-6-ps5-controls) for the button bindings.

## DualSense battery: about 4.5 hours, and how to stretch it

GTA 6 leans on every DualSense feature at once — adaptive triggers, haptics and the controller speaker — and the battery shows it. [Game Informer tested it on 26 November 2026](https://gameinformer.com/psa/2026/11/26/is-your-dualsense-running-low-playing-gta-vi): a fully charged standard DualSense lasted about 4 hours and 30 minutes, while a DualSense Edge averaged about 3 hours and 40 minutes from player reports. The same controller lasts roughly twice as long in Phantom Blade 0. That is normal drain, not a failing battery, and times vary with controller age and what you are doing in the game. To stretch a charge, lower the vibration and trigger effect intensity in the PS5's controller settings and mute the controller speaker — at the cost of some of the feedback — or keep a USB-C cable handy and play wired.

## If the picture looks worse after update 01.002.002

Some PS5 players say GTA 6 looks hazier, blurrier or flatter since Rockstar's first patch, update 01.002.002 (23 November 2026). That downgrade has not been proven - nobody has published a measured before-and-after comparison, and Rockstar has not confirmed any graphics change. The patch notes list bug and crash fixes only. Treat everything below as player reports, not confirmed facts.

Players are passing around a settings trick that some say brings back the launch look. It is a workaround, not a Rockstar fix, and results are mixed - some players say the lighting and reflections came back, others saw no change:

1. Close GTA 6 completely.
2. On the PS5 home screen, open **Settings → Screen and Video → Video Output**. Turn **HDR off** and set **Resolution to 1080p**.
3. Restart the console fully (not Rest Mode).
4. Launch GTA 6 once, then quit, turn HDR back on and restore your normal resolution.

Before trying that, check two simpler things. A full power-off restart - not Rest Mode - fixed the haze for several players, and at least one player found their TV had dropped its HDMI port to a lower mode, which pushed the console to 1080p with HDR on its own. [Dexerto's report](https://www.dexerto.com/gta/gta-6-players-say-simple-ps5-settings-trick-fixes-graphics-downgrade-after-first-patch-3431987/) and [MAX WANTED's write-up](https://maxwanted.com/news/gta-6-graphics-downgrade-patch-ps5/) describe the same trick and the mixed results, and [GTA6BUGS](https://gta6bugs.com/bugs/gta-6-low-res-textures-freezing-after-update-01-002-002) lists it among player-reported fixes for the same patch.

## What the 30 FPS target means on PS5

The PS5’s 120 Hz output and VRR options control how the console sends a signal to your display. GTA 6’s rendering target is set by the game. Digital Foundry’s retail comparison shows occasional dips below the target on base PS5. For separate image-quality and frame-rate measurements, see the [console performance breakdown](/news/gta-6-fps-performance) and [Digital Foundry’s base PS5 test](${digitalFoundryComparison}&t=43s).

Use the [GTA 6 settings hub](/settings-guide) to find other in-game tabs. If you use a Pro, the [PS5 Pro settings guide](/guides/best-gta-6-settings-ps5-pro) explains PSSR and the model’s shadow rendering.`,
  },
  "best-gta-6-settings-ps5-pro": {
    originalTitle: "GTA 6 PS5 Pro Settings: PSSR, Ray Tracing & FPS",
    marker: "After release: how to judge the actual Pro advantage",
    reviewedAt: settingsGuideReview,
    title: "GTA 6 PS5 Pro Settings: PSSR, Shadows and HDR",
    description: "See what PS5 Pro adds to GTA 6, how its 30 FPS target held up in Digital Foundry’s retail test and where to adjust HDR and Sony’s PSSR setting.",
    content: `GTA 6 on PS5 Pro uses **PlayStation Spectral Super Resolution (PSSR)** for image reconstruction and adds ray-traced shadows. Rockstar targets **30 FPS**, and the retail game has no selectable 60 FPS performance mode as of 29 November 2026. For HDR calibration, open **Settings → Display → HDR Calibration** inside GTA 6. [Rockstar’s PS5 Pro announcement](${ROCKSTAR_CONSOLE_PERFORMANCE}) and [retail Display menu captures](${RETAIL_HDR_MENU}).

## What Digital Foundry measured on PS5 Pro

In its **24 November 2026** retail comparison, Digital Foundry counted an internal image of about **1440p**, reconstructed by PSSR to a 4K-like result. The Pro held **30 FPS** more consistently than base PS5 in the comparison. Those results describe the tested game and scenes. A 4K signal in the PS5 Video Output menu shows the display output resolution. [Digital Foundry’s PS5 Pro test at 7:56](${digitalFoundryComparison}&t=476s).

Rockstar specifies **ray-traced shadows** as Pro-only. For other rendering features and differences across the four console versions, see the [measured performance comparison](/news/gta-6-fps-performance).

## Set up PS5 Pro video output

From the PS5 home screen, go to **Settings → Screen and Video → Video Output**. Check **Current Video Output Signal** and leave **Resolution** on **Automatic** if the console detects the expected display modes.

Sony’s **Enhance PSSR Image Quality** option sits in that same **Video Output** menu. Sony lists it as enabled by default for supported games. Rockstar confirms that GTA 6 uses PSSR on Pro, and Digital Foundry reports its results for the tested configuration. The effect of manually changing Sony’s system toggle in GTA 6 has not been established here. [PlayStation video-output and PSSR reference](${playStationDisplay}).

## Calibrate HDR inside GTA 6

Pause the game and open **Settings → Display → HDR Calibration**. The three sliders are **Max Brightness**, **Black Levels** and **Paper White**. Start from a known baseline, check a bright scene and a darker scene, and confirm both during gameplay before settling on a value. HDTVTest documents why the result varies by display and room conditions. [Retail menu captures](${RETAIL_HDR_MENU}) and [HDTVTest’s comparison](${hdrMeasurements}).

The [base PS5 settings guide](/guides/best-gta-6-settings-ps5) covers the shared HDR, audio and DualSense steps in more detail. Use the [GTA 6 settings hub](/settings-guide) for accessibility paths or the [PS5 controls guide](/guides/gta-6-ps5-controls) for button inputs.`,
  },
  "best-gta-6-settings-xbox-series-x": {
    originalTitle: "Best GTA 6 Xbox Settings: Series X|S & Cloud Play",
    marker: "What graphics and control settings remain unconfirmed?",
    reviewedAt: settingsGuideReview,
    title: "GTA 6 Xbox Settings for Series X|S and Cloud Play",
    description: "Find GTA 6’s HDR, controller and display settings on Xbox Series X|S, compare the native versions and check how Xbox One cloud play works.",
    content: `On Xbox Series X or Series S, press **Menu**, then open **Settings** in GTA 6. Select **Display** for picture controls, **Controller** for stick response or **Control Scheme** for button layouts. The native versions target **30 FPS**, with no selectable 60 FPS performance mode as of 29 November 2026. See ${settingsSource} and [Rockstar’s console announcement](${ROCKSTAR_CONSOLE_PERFORMANCE}).

## Check Xbox output and in-game HDR

Start in **Profile & system → Settings → General → TV & display options** on the Xbox itself. Check the display’s supported modes and choose an output your TV accepts. The refresh rate you choose controls the display signal. Rockstar sets GTA 6’s frame-rate target in the game. [Xbox display support](https://support.xbox.com/help/hardware-network/display-sound/tv-resolutions).

Inside the game, open **Settings → Display → HDR Calibration** with HDR available on your setup. Adjust **Max Brightness**, **Black Levels** and **Paper White** one at a time. Recheck bright and dark scenes in play as well as the calibration preview. [HDTVTest’s display measurements](${hdrMeasurements}).

## Change controls and accessibility options

Use **Control Scheme** to preview Default, Classic and Left-Handed. In **Controller**, adjust look and aim sensitivity and stick deadzones. Use **UI → Subtitles & Captions** for readability and **Camera** for camera shake. The [Xbox button guide](/guides/gta-6-xbox-controls) lists the inputs. The [GTA 6 settings hub](/settings-guide) links to Rockstar’s accessibility documentation.

## Native Series X and S versus cloud play

| How you play | What to expect |
| --- | --- |
| Series X native | Digital Foundry’s retail comparison found it generally held the 30 FPS target more steadily than Series S. |
| Series S native | The same 30 FPS target applies. Digital Foundry measured more frequent dips under load. |
| Xbox Cloud Gaming | Xbox says the stream uses **Series S graphics settings**, including on Xbox One. Network conditions and video compression can affect what you see and how quickly controls respond. |

Xbox One access is through cloud streaming in eligible markets. Check the game purchase and account requirements in [Xbox Wire’s cloud play guide](https://news.xbox.com/en-us/2026/11/10/grand-theft-auto-6-comes-to-xbox-cloud-gaming-november-19/). The [Digital Foundry Series S test](${digitalFoundryComparison}&t=780s) and our [console performance breakdown](/news/gta-6-fps-performance) cover the native builds.`,
  },
  "gta-6-beginners-guide": {
    originalTitle: "GTA 6 Beginner’s Guide: 10 Things to Do First",
    marker: "Before your first session: practical checklist",
    reviewedAt: currentGuideReview,
    title: "GTA 6 Beginner’s Guide: What to Do First",
    description: "Start GTA 6 on PS5 or Xbox with a spoiler-light checklist for installation, the default controls, your first drive and the opening story.",
    content: `Start in **Story Mode**, play through the opening prompts, and check your control scheme before changing several settings at once. The first session is easier if you know how to run, drive and set a waypoint before heading off to explore.

## Before you start the story

1. **Check the installation queue.** [Rockstar’s installation requirements](https://support.rockstargames.com/articles/M6h7B5fJZMwG1dnzQkt4Z/grand-theft-auto-vi-installation-requirements) say to allow up to 212 GB, depending on your device. Compare the console’s free space with the size in your queue, including any update.
2. **Check the edition in your library.** The [release and editions guide](/news/gta-6-release-date-pre-order-editions) explains which package includes the game and which is an upgrade for people who already own it.
3. **Start with the Default preset.** Click **L3 on PS5** or **the left stick on Xbox** to run on foot with the Default controls. Use the [PS5 button guide](/guides/gta-6-ps5-controls) or [Xbox button guide](/guides/gta-6-xbox-controls) if you need a side-by-side check while playing.

## What to practice in your first session

| When | What to try |
| --- | --- |
| Before your first drive | Open the map and set a waypoint. Watch how the route changes when you miss a turn. |
| When you have room to practice | Try turning and braking at a low speed before taking a faster car through a busy street. |
| If aiming or the camera feels off | Change one setting at a time, then try the same task again. Use the [console settings guide](/settings-guide) to find the options. |
| When you are ready to explore | Pick an area near your current story objective. The [Leonida map](/map) helps you match region names to roads and nearby places. |

## What can wait until later?

You can leave safes, collectibles and other side activities for a second session. When you decide to do one, check the chapter and the location before crossing the map. The [heists and vaults guide](/guides/heists-big-score-guide) shows why objectives at similar-looking buildings can require different steps.

When you start choosing what to carry, open the [GTA 6 weapon comparison](/compare/weapons) to check the exact models, their images and which stats or pickups have sources.

If you want some background without a mission walkthrough, read the [character profiles](/characters).`,
  },
  "vice-city-map-guide": {
    originalTitle: "GTA 6 Map Guide: Vice City & Leonida",
    marker: "What are the six regions on the GTA 6 map?",
    reviewedAt: currentGuideReview,
    title: "GTA 6 Map Guide: How to Navigate Vice City and Leonida",
    description: "Find your way around Vice City, the Leonida Keys and the other GTA 6 regions, and know when to use the printable, community or in-game map.",
    content: `Use [Rockstar’s printable Leonida map](https://www.rockstargames.com/VI/media/artwork-wallpapers) to get your bearings, the [interactive community map](/map) to search a place name, and the in-game map to set your waypoint. Start with the region and a nearby landmark before looking for a specific entrance or pickup.

## Where to start in each region

| Region | A useful starting point |
| --- | --- |
| Vice City | Search for the city or airport to orient yourself on the southeastern side of Leonida. Use the bridges and waterfront to distinguish Vice City from Vice Beach. |
| Leonida Keys | Look for Southwind or Key Lento. Roads and bridges help you follow the island chain. |
| Grassrivers | Use waterways and mangroves to recognize the wetland scenery in Rockstar’s gallery. |
| Port Gellhorn | Find it on the west coast, south of Draper Island. The [Port Gellhorn article](/news/gta-6-port-gellhorn-forgotten-coast-guide) explains how the motel and Chapter 2 landmarks fit together. |
| Ambrosia | Look inland for the town near Route 35 and use the refinery as a visual reference. |
| Mount Kalaga | Look north for the national park, then check your in-game map for the road or trail you can use. |

[Rockstar’s destination profiles](https://www.rockstargames.com/VI/only-in-leonida) introduce all six regions. Its printable map shows a wider set of towns, roads and islands.

## Example: Going to Southwind for a seaplane

Find the Leonida Keys first, then follow Sunbelt Highway toward Southwind. Use Sherwin Boatworks and Chicki’s Tiki Bar to identify the right turnoff. The [Dodo water-plane guide](/news/gta-6-watercraft-aircraft-guide) explains which direction to look from the lot and where the aircraft was documented.

## Which map should you open?

Rockstar’s printable map is best for the state layout. Our community map is useful for zooming, sharing locations and getting a rough bearing. Its pin positions are estimates. The in-game map is the best place to check an active objective or put a waypoint on the road you plan to use.

For the original download and notes on playable-area measurements, see the [Leonida map](/map).`,
  },
  "complete-beginner-guide": {
    originalTitle: "GTA 6 Beginner's Guide: Story, Map, Characters and Basics",
    marker: "What should a new GTA 6 player know first?",
    title: "GTA 6 Story and Map: A Spoiler-Free Introduction",
    description: "Meet Jason and Lucia and get your bearings in Vice City, the Leonida Keys and the other regions before you start playing GTA 6.",
    content: `Grand Theft Auto VI follows Jason Duval and Lucia Caminos across Leonida. A job goes wrong and the pair have to rely on each other as they get caught up in a bigger conspiracy. That is the premise in [Rockstar’s introduction](https://www.rockstargames.com/VI). It is enough background to start the story without looking up mission summaries.

## Meet Jason and Lucia

Jason’s background connects him to the Keys. Rockstar introduces him as a former soldier working with local smugglers. Lucia’s profile introduces her as someone looking to rebuild after prison. If you want to know more before playing, the [character profiles](/characters) explain where each person fits into the opening premise.

## Find your bearings in Leonida

- **Vice City** is the urban setting, from Ocean Beach to Little Cuba.
- **The Leonida Keys** are the island chain. Use the bridges and coast to get oriented.
- **Grassrivers** is the wetland region. **Port Gellhorn** is a coastal town with older commercial strips and motels.
- **Ambrosia** is known for its industrial landscape. **Mount Kalaga** brings you into the state’s forested uplands.

Start with [Rockstar’s printable map](https://www.rockstargames.com/VI/media) for the geography, then open the [interactive Leonida map](/map) or [region profiles](/regions) to look up a specific place.

## What to read before your first session

The [first-session checklist](/guides/gta-6-beginners-guide) covers installation and the first hour. If you already have the game open, use the [PS5 and Xbox controls reference](/controls). Save mission walkthroughs for when you reach the relevant objective if you want to preserve the story’s surprises.`,
  },
  "best-weapons-tier-list": {
    originalTitle: "GTA 6 Weapons Guide: Names and Gameplay Footage",
    marker: "Rockstar has officially named the Hawk & Little Morgan Revolvers",
    reviewedAt: "2026-12-15T10:00:00.000Z",
    title: "Best Weapons in GTA 6: Tier List Ranked by In-Game Stats",
    description: "The best GTA 6 weapons ranked from the in-game menu ratings, with the best gun in each class, early cheap picks and free pickup locations.",
    content: `**The best weapons in GTA 6 are the Fairview FF-SR sniper rifle, the Hawk & Little Mediator and the Hillinger Boomer.** We ranked every weapon in our catalog with an in-game rating, using the four menu scores out of 10: damage, accuracy, handling and range. Each weapon page links the shop or weapon-menu capture behind its numbers ([GTA Playbook’s PS5 menu captures](${weaponMenuCaptures}) cover most of them).

A higher rating isn’t automatically better for every job. A shotgun with low range can still be the right pick indoors, so the tiers weigh each weapon against what its class is for.

## GTA 6 weapon tier list

| Tier | Weapon | Class | Damage | Accuracy | Handling | Range | Price |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S | [Fairview FF-SR](/weapons/fairview-ff-sr) | Sniper rifle | 8.0 | 8.3 | 2.9 | 8.4 | $2,950 |
| S | [Hawk & Little Mediator](/weapons/hawk-and-little-mediator) | Tactical rifle | 4.8 | 7.8 | 5.6 | 7.0 | $900 |
| S | [Hillinger Boomer](/weapons/hillinger-boomer) | Launcher | 9.2 | 5.0 | 6.0 | 4.0 | $12,000 |
| A | [Black Eagle Import M306 TMR](/weapons/black-eagle-import-m306-tmr) | Marksman rifle | 6.2 | 7.8 | 5.5 | 7.5 | $2,550 |
| A | [Shrewsbury SM-69](/weapons/shrewsbury-sm-69) | Hunting sniper rifle | 6.8 | 8.4 | 3.1 | 8.4 | $1,850 |
| A | [Wortham W-14](/weapons/wortham-w-14) | Assault rifle | 5.8 | 7.5 | 5.2 | 7.2 | $1,400 |
| A | [Girardi AZ1200](/weapons/girardi-az1200) | Shotgun | 7.4 | 4.5 | 5.8 | 2.5 | $2,300 |
| A | [Duke Mustang .357](/weapons/duke-mustang-357) | Magnum revolver | 5.7 | 4.5 | 8.0 | 5.5 | $1,800 |
| B | [Cold War 556](/weapons/cold-war-556) | Assault rifle | 5.0 | 7.5 | 4.0 | 7.3 | Free find |
| B | [Fortune & Son Laird 350](/weapons/fortune-and-son-laird-350) | Sporting sniper rifle | 6.5 | 8.8 | 3.6 | 8.4 | $950 |
| B | [Fortune & Son Moreland 850](/weapons/moreland-850-shotgun) | Pump shotgun | 7.5 | 4.2 | 5.6 | 2.5 | $700 |
| B | [Duke 1922](/weapons/duke-1922) | Heavy pistol | 5.5 | 4.8 | 8.0 | 4.6 | $1,050 |
| C | [Deever Tech DSG](/weapons/deever-tech-dsg-smg) | Tactical SMG | 4.2 | 4.2 | 6.9 | 4.0 | $1,350 |
| C | [Girardi ES9](/weapons/girardi-es9) | Military pistol | 4.2 | 5.2 | 8.4 | 4.4 | Starting weapon |
| C | [Scorpio Nipper .38](/weapons/scorpio-nipper-38) | Compact pistol | 2.8 | 3.0 | 9.0 | 3.0 | $550 |

Prices are the Big Shots price unless the weapon page names another store. Open the [weapon comparison tool](/compare/weapons) to put any two of these side by side.

## Why these are the best GTA 6 weapons

**Fairview FF-SR.** It’s the only rifle in the catalog with 8 or more for damage, accuracy and range together. It holds 10 rounds of .338 Magnum, and you don’t have to buy it: a free copy sits in the fenced coastal gang compound near Watson Bay ([The Games Wiki](${gamesWikiFfSr})). Its weakness is handling (2.9), so keep a sidearm for close fights.

**Hawk & Little Mediator.** It’s the best all-rounder you can get early. At $900 it’s one of the cheapest rifles, yet its accuracy (7.8) and range (7.0) beat several assault rifles that cost more. During the Chapter 1 mission Gear Up, Chuck’s Tackle & Shot sells it for $450, and a $110 extended magazine takes it from 17 to 24 rounds ([eXputer](${exputerMediator})).

**Hillinger Boomer.** Its 9.2 damage is the highest of any weapon with a full set of ratings. It fires one 40mm grenade at a time, so it’s for vehicles and groups, not general use. It costs $12,000 in the store, but a free copy is in a red boxcar on a freight train near the oil refinery along SR-45 ([GM Treks](${gmTreksBoomer})).

## Best weapon in each class

| Class | Best pick | Why |
| --- | --- | --- |
| Sniper rifle | Fairview FF-SR | Highest combined damage, accuracy and range |
| Rifle for everyday use | Hawk & Little Mediator | Accurate, cheap and available early |
| Assault rifle | Wortham W-14 | Best mix of damage, accuracy and range among the assault rifles |
| Shotgun | Girardi AZ1200 | Semi-automatic with 7.4 damage. See the [shotguns guide](/guides/gta-6-shotguns-guide) for the full list |
| Pistol | Duke Mustang .357 | Hits hardest of the ranked pistols and keeps 8.0 handling |
| SMG | Deever Tech DSG | Ratings almost identical to the [Schlamm DW-9](/weapons/schlamm-dw-9). Pick the DSG for 3-round bursts |
| Heavy | Hillinger Boomer | Highest damage in the game |

## Best weapons early in the game

You don’t need much money to get a strong loadout in Chapter 1:

- **Hawk & Little Mediator** for $450 during Gear Up ([eXputer](${exputerMediator})).
- **Fortune & Son Moreland 850** pump shotgun for $350 during the same mission, half its $700 price ([eXputer](${exputerMoreland})). It has 7.5 damage, more than many shotguns that cost twice as much.
- **Shrewsbury SM-69** free on the balcony of the Key Lento radio tower ([eXputer](${exputerSm69})).

The [Assassin Nipper .38](/weapons/assassin-nipper-38) is another documented Chapter 1 pickup, and the [Duke 556](/weapons/duke-556) is named on screen in Rockstar’s gameplay. The Kolt & Associates 556 has its own named pickup. The [early weapon walkthrough and map captures](https://www.pcgamer.com/games/grand-theft-auto/gta-6-unique-weapons/) show where they are.

## Free weapons worth finding

| Weapon | Where to find it |
| --- | --- |
| Fairview FF-SR | Fenced coastal gang compound near Watson Bay ([The Games Wiki](${gamesWikiFfSr})) |
| Hillinger Boomer | Red boxcar on a freight train near the refinery along SR-45 ([GM Treks](${gmTreksBoomer})) |
| Cold War 556 | Against the crates at the back left of the main hangar in the IAA Black Site bunker, Big Pine ([Retrobroker](${retrobrokerColdWar})) |
| Shrewsbury SM-69 | Key Lento radio tower balcony ([eXputer](${exputerSm69})) |
| Duke 1922 | The lab weapon case in the Brainwashed program ([Hold to Reset](${holdToResetBrainwashed})) |

The Cold War 556 is full-auto with a 30-round magazine, but you can’t customize it ([eXputer](${exputerDuke556})). That’s why it sits in B tier despite good accuracy and range.

## Which weapons unlock later?

Some weapons don’t appear in the store straight away. The Duke Mustang .357 is locked until you’ve bought other guns from the shop ([Dexerto](${dexertoMustang})). The Girardi AZ1200 unlocks after you’ve bought four guns ([Dexerto](${dexertoAz1200})).

The [Ultimate Edition Upgrade listing](https://store.playstation.com/en-us/product/EP1004-PPSA01547_00-ULTEDTIONUPGRADE/) adds Jason’s engraved Girardi ES9, Lucia’s engraved Klose K17 and two editions of the Hawk & Little Morgan revolver. These are cosmetic variants, so check the edition name before assuming a store copy is the same weapon.

## How we ranked the weapons

We only ranked weapons that have all four menu ratings and a reviewed image in our catalog. Within each tier, a weapon had to stand out in the ratings that matter for its role: damage, accuracy and range for rifles, damage and handling for pistols and shotguns. Price and how early you can get the weapon decided close calls.

Ratings can change with game updates. If a number on a weapon page doesn’t match your shop menu, use the correction link on that page and tell us which store and chapter you were in.`,
  },
  "heists-big-score-guide": {
    originalTitle: "GTA 6 Heists and Robberies: Details and Questions",
    marker: "GTA VI plainly revolves around criminal jobs",
    title: "GTA 6 Heists and Robberies: Story Jobs, Safes and Vaults",
    description: "Learn how GTA 6 story heists, optional robberies and Big Bank Jobs differ, with a Chapter 2 example and a sourced vault unlock.",
    content: `GTA 6 has both scripted story jobs and optional robberies. The method used in a story mission can be different from the one that works at the same type of location in free roam. Check the objective and chapter before following a walkthrough.

## Chapter 2 example: Hit Kingpin Bowling

Kingpin Bowling in Port Gellhorn is an optional robbery with a separate safe and collectible. In [PC Gamer’s playthrough](https://www.pcgamer.com/games/grand-theft-auto/gta-6-bowling-alley-safe-code-location/), the safe combination came from a map inside Brooks Boatworks. The same write-up documents the [Gutterball Moreland 850](/weapons/gutterball-moreland-850) on a pool table in Kingpin’s main room.

Treat the safe and the weapon as two different tasks. Finding the right room for one doesn’t tell you where the other is. If you’re completing a checklist, note which objective you came for before starting the job.

## How the Big Bank Jobs are introduced

The retail [Big Bank Jobs walkthrough](https://www.pcgamer.com/games/grand-theft-auto/gta-6-vault-how-to-open/) documents an optional Chapter 4 tip from Yasmani after his earlier jobs. Look under Robberies on the in-game map for the Big Bank Jobs category. The walkthrough shows how a free-roam vault is opened in that activity and explains why the story mission’s drill sequence is a different case.

## Plan your next job

If you are still early in the campaign, follow the [first-session guide](/guides/gta-6-beginners-guide) and explore the jobs that appear on your current map. Record the chapter, costs and payout when comparing runs. The [earnings calculator](/tools/money-maker) can compare two runs using your own numbers, including the time you spent travelling and preparing.`,
  },
  "gta-6-ps5-controls": {
    originalTitle: "GTA 6 PS5 Controls: Button Guide",
    marker: "rows marked Verified match the in-game prompts",
    title: "GTA 6 PS5 Controls: Run, Drive and Change Settings",
    description: "See GTA 6’s default PS5 buttons for running, jumping, driving and opening the phone, plus DualSense and accessibility settings.",
    content: `Click **L3** to run on foot with GTA 6’s Default PS5 layout. Press **Cross** to jump or climb. If your buttons behave differently, pause and check **Settings → Control Scheme** before changing anything else.

## PS5 buttons to learn first

| In-game action | Default PS5 input |
| --- | --- |
| Run on foot | Click L3 |
| Jump or climb | Cross |
| Crouch | Circle |
| Interact with a door or get into a vehicle | Triangle |
| Open the phone | D-pad Up |
| Open the map | Touchpad |
| Enter or leave cover | R1 |

## The buttons that change when you drive

In a car, R2 accelerates, L2 brakes or reverses and Cross is the handbrake. Hold D-pad Left to open the vehicle menu. If you are switching between driving and flying, use the matching section in the [PS5 and Xbox controls reference](/controls).

## Adjust DualSense and stick settings

Open Settings and compare the available control schemes in the game’s preview. Rockstar documents options for look and aim sensitivity, stick deadzones and DualSense adaptive triggers. Start with the input that is causing trouble. If the camera drifts with the stick at rest, check the deadzone. If the trigger resistance makes it hard to hold a steady input, check the adaptive trigger option.

Sources for the default bindings and settings are the ${controllerSource}, ${settingsSource} and ${accessibilitySource}.`,
  },
  "gta-6-xbox-controls": {
    originalTitle: "GTA 6 Xbox Controls: Button Guide",
    marker: "rows marked Verified match the in-game prompts",
    title: "GTA 6 Xbox Controls for Series X and Series S",
    description: "Look up the default Xbox Series X|S buttons for GTA 6, from running and opening the map to driving and using the phone and more.",
    content: `On Xbox Series X and Series S, **click the left stick** to run on foot with GTA 6’s Default controls. **A** jumps or climbs, **B** crouches and **Y** interacts with the world. Use the game’s Control Scheme preview if you picked a different preset.

## Xbox buttons for your first session

| In-game action | Default Xbox input |
| --- | --- |
| Run on foot | Click left stick |
| Jump or climb | A |
| Crouch | B |
| Use a nearby object or enter a vehicle | Y |
| Open the phone | D-pad Up |
| Show the map | View button |
| Pause | Menu button |
| Enter or leave cover | RB |

## Driving and flying

On the road, **RT** accelerates and **LT** brakes or reverses. **A** applies the handbrake. Hold D-pad Left to open the vehicle menu when you want to adjust the radio or look for a vehicle option. In the air, check the [aircraft controls table](/controls#flying) for the input that matches what you’re flying.

## Change the scheme or check cloud play

Pause and open **Settings → Control Scheme** to preview Default, Classic or Left-Handed. Rockstar’s accessibility settings list look and aim sensitivity and stick deadzone controls. If you’re streaming to Xbox One, check the connected controller and the streaming session as well as the in-game preset. The [Xbox settings guide](/guides/best-gta-6-settings-xbox-series-x) covers the console and cloud versions.

Sources for the default bindings and settings are the ${controllerSource}, ${settingsSource} and ${accessibilitySource}.`,
  },
};
