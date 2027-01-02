import { heistsGuide, rebuildHeistsGuide } from "./published-rebuilt";
import { CONTROL_SCREEN_SOURCE, publishedGuideRevisions } from "./published-guide-revisions";
import { priorityEditorialRefresh, publishedNewsRevisions } from "./published-news-revisions";
import { SCORE_CORRECTIONS } from "./published-score-corrections";
import { linkCharacterNames } from "./character-links";
import { articleBodyMarkdown } from "./editorial-quality";
import { reviseEasterEggGuide } from "./published-easter-revision";
import { reviewedCatalogImage } from "./catalog-image-evidence";
import { canonicalCatalogSlug } from "./catalog-url-state";
import { correctRightsArticle, correctRightsGuide } from "./editorial-rights-corrections";

const editorialRefresh = "2026-11-27T17:57:21.000Z";
const rockstarLaunch = "https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available";
const rockstarInstall = "https://support.rockstargames.com/articles/M6h7B5fJZMwG1dnzQkt4Z/grand-theft-auto-vi-installation-requirements";
// 15 Dec 2026 file-size refresh: post-launch store sizes and console capacity.
const rankedBoostFileSize = "https://rankedboost.com/gta/file-size/";
const outOfGamesStorage = "https://outof.games/realms/gta/guides/639-gta-6-could-take-over-half-your-xbox-series-s-storage-full-file-sizes-by-console/";
const fileSizeRefresh = "2026-12-15T04:30:00.000Z";
const rockstarEditions = "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions";
const rockstarMusic = "https://www.rockstargames.com/VI/music";
const rockstarAlbumRelease =
  "https://www.rockstargames.com/it/newswire/article/k4a8955a93o747/grand-theft-auto-vi-the-album-now-available";
const playstationListing = "https://www.playstation.com/en-us/games/grand-theft-auto-vi/";
const xboxListing = "https://www.xbox.com/en-us/games/store/grand-theft-auto-vi/9NP019G7NZXT";
const ignFirstMission = "https://www.youtube.com/watch?v=3PiR0G3rVw8";
const dodoLocation = "https://www.pcgamer.com/games/grand-theft-auto/gta-6-first-plane-and-helicopter/";
const gameInformerWildlife =
  "https://gameinformer.com/exclusive/2026/09/28/exclusive-grand-theft-auto-vi-includes-over-170-animal-species";
const gamesRadarStatement =
  "https://www.gamesradar.com/games/grand-theft-auto/as-gta-6-finally-releases-rockstar-boss-sam-houser-issues-rare-statement-we-are-incredibly-grateful-and-look-forward-to-many-more-years-of-sharing-these-experiences-with-you/";

// Sources for the 15 Dec 2026 sales tracker ("gta 6 sales" 1,900/mo, "sales so far" 1,000/mo).
const salesHubRefresh = "2026-12-15T10:00:00.000Z";
const gtaBoomSales = "https://www.gtaboom.com/gta-6-is-estimated-to-have-sold-60-million-copies-in-three-weeks-fe1a";
const levelUpWeekend = "https://www.levelup.com/en/news/gta-6-has-reportedly-sold-more-than-44-million-copies-and-its-revenue-nearly-matches-the-combined-box-office-earnings-of-spider-man-and-the-odyssey/";
const tweakTownSales = "https://www.tweaktown.com/news/115150/gta-6-is-approaching-60-million-sales-and-5-billion-in-revenue-with-ps5-driving-77-of-sales/index.html";
const dotEsportsGta5 = "https://dotesports.com/gta/news/gta-6-release-date-reconfirmed";

const editorialDestinations = [
  ["/money-guide", "/guides/make-money-fast"],
  ["/locations", "/map"],
  // 24 Dec 2026: overlapping pages merged (merged-pages.json, retired-news.json).
  ["/gta-6-world/animals-wildlife", "/wildlife"],
  ["/gta-6-world/birds", "/wildlife"],
  ["/gta-6-world/mammals", "/wildlife"],
  ["/gta-6-world/marine-life", "/wildlife"],
  ["/gta-6-world/birds-marine-life", "/wildlife"],
  ["/wildlife/birds-marine-life", "/wildlife"],
  ["/wildlife/eel", "/wildlife"],
  ["/guides/vice-city-map-guide", "/map"],
  ["/tools/countdown-widget", "/tools"],
  ["/news/gta-6-map-guide-leonida-regions-size", "/map"],
  // 1 Jan 2027: finished events and pages with the same answer.
  ["/news/gta-6-trailer-1-breakdown", "/news/trailer-2-breakdown-analysis"],
  ["/news/gta-6-netflix-extended-look-breakdown", "/news/trailer-2-breakdown-analysis"],
  ["/news/gta-6-characters-lucia-jason-cast", "/guides/all-main-characters-explained"],
  ["/news/is-gta-6-crossplay", "/news/gta-6-online-multiplayer-at-launch"],
  ["/news/gta-6-live-new-zealand-global-rollout-begins", "/news/gta-6-release-date-pre-order-editions"],
  ["/news/gta-6-new-zealand-trick-play-early", "/news/gta-6-release-date-pre-order-editions"],
  ["/news/gta-6-players-voice-vote", "/news/gta-6-game-awards-2026-results"],
  ["/news/gta-6-gift-box-giveaway", "/news/gta-6-new-merch-rockstar-store"],
  ["/news/gta-6-psn-down-gta-6-launch-eve", "/news/gta-6-launch-bugs"],
  ["/news/gta-6-turtle-beach-palm-hunt-25000", "/guides/gta-6-photo-mode-locations"],
  ["/news/gta-6-weapons-confirmed-guns-gunplay", "/weapons"],
  ["/news/gta-6-launch-week-checklist", "/guides/gta-6-beginners-guide"],
  ["/news/gta-6-best-early-cars-steal-keep-guide", "/guides/gta-6-best-early-cars-steal-keep-guide"],
  ["/guides/complete-beginner-guide", "/guides/gta-6-beginners-guide"],
  ["/news/gta-6-radio-stations-music-guide", "/news/gta-6-radio-stations-podcasts-revealed"],
  // Each destination must be final (no further redirect in next.config.mjs).
  ["/news/gta-6-robberies-heists-money-guide", "/guides/make-money-fast"],
  ["/news/gta-6-money-guide-robberies-fences-economy", "/guides/make-money-fast"],
  ["/news/gta-6-fps-30-fps-ps5-xbox-ps5-pro", "/news/gta-6-fps-performance"],
  ["/news/gta-6-60-fps-patch-jailbroken-ps5", "/news/gta-6-fps-performance"],
  ["/news/gta-6-preload-ps5-xbox-how-to", "/news/gta-6-file-size-210-gb-ps5-storage-guide"],
  ["/news/gta-6-preload-times-by-country", "/news/gta-6-file-size-210-gb-ps5-storage-guide"],
  ["/news/gta-6-passes-5-billion-revenue", "/news/gta-6-day-one-sales-3-79-billion"],
  ["/tools/photo-spot-finder", "/guides/gta-6-photo-mode-locations"],
  ["/tools/wanted-level-guide", "/guides/gta-6-beginners-guide"],
  ["/news/gta-6-gameplay-confirmed-features-mechanics", "/guides/gta-6-beginners-guide"],
  ["/weapons/moreland-850", "/weapons/moreland-850-shotgun"],
  // 15 Dec 2026 content audit consolidations.
  ["/guides/gta-6-ps5-controls", "/controls"],
  ["/guides/gta-6-xbox-controls", "/controls"],
  ["/tools/business-profit-calculator", "/guides/make-money-fast"],
  ["/tools/business-income-calculator", "/guides/make-money-fast"],
  // 18 Dec 2026 Ahrefs audit: internal links that returned 404.
  ["/news/bafta-2027-longlist-12-entries", "/news/gta-6-bafta-2027-longlist-12-entries"],
  ["/news/confirmed-vehicle-list-leonida", "/vehicles"],
  ["/guides/gta-6-missables-guide", "/news/gta-6-missables-guide"],
  ["/news/gta-6-raul-bautista-character-guide", "/characters/raul-bautista"],
] as const;

// Unpublished (draft) articles that published copy still links to. The link
// text stays; the link is dropped so readers and crawlers do not hit a 404.
// Remove an entry once that article is published.
const unpublishedEditorialPaths = new Set([
  "/news/gta-6-missions-list",
  "/news/gta-6-kentons-treasures-locations-guide",
]);

const canonicalEditorialLinks = new Map<string, string>(editorialDestinations);

function updateEditorialLinks(content: string) {
  const withCanonicalLinks = content.replaceAll(
    "https://insider-gaming.com/wp-content/uploads/2026/11/GTA-6-Paul-Walker-Mitsubishi-Eclipse-Location.mp4",
    "https://insider-gaming.com/paul-walker-gta-6-easter-egg/",
  ).replace(
    // Source page was removed (404, 24 Dec 2026): keep the name, drop the link.
    /\[(The Daily Checkpoint[^\]]*)\]\(https:\/\/thedailycheckpoint\.com\/gta-6-bonnie-and-clyde-easter-egg\/?\)/g,
    "$1",
  ).replace(
    // A source was pasted as a GTA BOOM build address with a broken certificate.
    /https:\/\/gtaboom-prod-roll-[a-z0-9]+\.[0-9-]+\.sslip\.io\//g,
    "https://www.gtaboom.com/",
  ).replace(
    /\]\((?:https:\/\/(?:www\.)?taishgaming\.com)?(\/[a-z0-9-]+\/[a-z0-9-]+|\/locations|\/money-guide)\/?(?=[)\s])/g,
    (match, path: string) => {
      const destination = canonicalEditorialLinks.get(path);
      return destination ? `](${destination}` : match;
    },
  ).replace(
    /(?<!!)\[([^\]\r\n]+)\]\((?:https:\/\/(?:www\.)?taishgaming\.com)?(\/news\/[a-z0-9-]+)\/?\)/g,
    (match, label: string, path: string) => (unpublishedEditorialPaths.has(path) ? label : match),
  );
  return linkCharacterNames(withCanonicalLinks).replace(
    /(?<!!)\[([^\]\r\n]+)\]\((?:https:\/\/(?:www\.)?taishgaming\.com)?\/(vehicles|weapons)\/([a-z0-9-]+)\/?\)/g,
    (_match, label: string, kind: "vehicles" | "weapons", slug: string) => {
      const canonical = canonicalCatalogSlug(kind, slug);
      return reviewedCatalogImage(kind, canonical) ? `[${label}](/${kind}/${canonical})` : label;
    },
  );
}

function normalizeRevisionText(value: string) {
  return value.replace(/[‘’]/g, "'").replace(/[*_`]/g, "").replace(/\s+/g, " ");
}

export function correctPublishedGuideContent(slug: string, content: string) {
  content = updateEditorialLinks(correctRightsGuide(slug, content));
  const revision = Object.hasOwn(publishedGuideRevisions, slug) ? publishedGuideRevisions[slug] : undefined;
  if (revision && normalizeRevisionText(content).includes(normalizeRevisionText(revision.marker))) {
    const kept = revision.keepSections
      ? content.split(/\n(?=## )/).filter((section) => revision.keepSections!.test(section))
      : [];
    return updateEditorialLinks([revision.content, ...kept].join("\n\n"));
  }
  if (slug === "heists-big-score-guide") return updateEditorialLinks(rebuildHeistsGuide(content));
  if (slug === "gta-6-ultimate-edition-bonus-locations") {
    // The Vintage Vice City Pack came with either edition, so it is not an Ultimate-only item.
    return content
      .replace("The Ultimate Edition also includes the Vintage Vice City Pack, which adds the '55 Vapid Stanier and extra outfits and a weapon pattern in Chapter 3.",
        "The Vintage Vice City Pack, which adds the '55 Vapid Stanier, extra outfits and a weapon pattern in Chapter 3, is not an Ultimate-only item: either edition got it with a qualifying pre-order or purchase before 20 November 2026.")
      .replace(/Yes [—–-] the Ultimate Edition includes the Vintage Vice City Pack, which is why .*?before 20 November 2026\./,
        "Yes, but not only the Ultimate Edition. Standard and Ultimate both got it with a qualifying pre-order or purchase made before 20 November 2026, as [Rockstar Support explains](https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions). It is in this guide because its items also arrive during the story, in Chapter 3.");
  }
  if (slug === "gta-6-car-customization") {
    return content
      .replace(/the \[vehicle database\]\(\/vehicles\) ranks every car by its in-game tuning stats, and the \[fastest cars guide\]\((?:https:\/\/www\.taishgaming\.com)?\/guides\/fastest-cars-in-gta-6\) covers the top end\./,
        "the [vehicle database](/vehicles) shows available evidence for each model, and the [vehicle comparison tool](/compare/vehicles) lets you check specific models side by side.")
      .replace(/\[fastest cars guide\]\((?:https:\/\/www\.taishgaming\.com)?\/guides\/fastest-cars-in-gta-6\/?\)/g,
        "[vehicle comparison tool](/compare/vehicles)");
  }
  if (slug !== "gta-6-planes-helicopters-locations") return content;
  return content
    .replace(/ Our \[stunt jumps guide\]\((?:https:\/\/www\.taishgaming\.com)?\/guides\/best-stunt-jumps-locations\/?\) has more on how these jumps work\./, "")
    .replace(/A Dodo hangar sits beside it [—–-] see the \[Mammoth Dodo Seaplane\]\((?:https:\/\/www\.taishgaming\.com)?\/vehicles\/mammoth-dodo-seaplane\/?\)\./,
      "The hangar sits to the south of the lot. Follow the [Southwind Dodo route](/news/gta-6-watercraft-aircraft-guide) for the road signs and a diagram of the two docks.");
}

export function correctPublishedGuide<T extends {
  slug?: string;
  title: string;
  description?: string;
  content?: string;
  updated_at?: string;
}>(guide: T): T {
  guide = reviseEasterEggGuide(guide);
  if (!guide.slug || !guide.content) return guide;
  const revision = Object.hasOwn(publishedGuideRevisions, guide.slug) ? publishedGuideRevisions[guide.slug] : undefined;
  const refresh = revision?.reviewedAt || editorialRefresh;
  const titleMatches = revision && normalizeRevisionText(guide.title) === normalizeRevisionText(revision.originalTitle);
  const content = revision && (
    !titleMatches ||
    (!revision.untilReplaced && Date.parse(guide.updated_at || "") > Date.parse(refresh))
  ) ? updateEditorialLinks(guide.content) : correctPublishedGuideContent(guide.slug, guide.content);
  if (revision && content.startsWith(updateEditorialLinks(revision.content)) && titleMatches) {
    return { ...guide, title: revision.title, description: revision.description, content, updated_at: refresh };
  }
  if (guide.slug === "heists-big-score-guide" && content.startsWith("GTA 6 has two big story heists")) {
    return { ...guide, title: heistsGuide.title, description: heistsGuide.description, content, updated_at: heistsGuide.reviewedAt };
  }
  return content === guide.content ? guide : { ...guide, content };
}

// These corrections match the audited copy so later CMS edits take precedence.
const DATED_COPY: Record<string, { excerpt: string; subtitle: string | null; seo_description: string; text?: [string, string][] }> = {
  "gta-6-online-multiplayer-at-launch": {
    excerpt: "GTA 6 has no online mode, no co-op and no crossplay. Rockstar has not given a date for one. Here is what it has said, and what reports say about timing.",
    subtitle: null,
    seo_description: "Does GTA 6 have multiplayer or crossplay? No. It is single-player for now. What Rockstar has said and what reports say about GTA 6 Online.",
    text: [["That distinction matters if you have already planned a midnight session with friends. You can get ready to follow Jason and Lucia through Leonida; you cannot assume there will be GTA 6 online lobbies, co-op missions, or cross-platform sessions waiting on day one.", "So you cannot play GTA 6 with a friend, whether they are on the same console or the other one."]],
  },
  "gta-6-ps5-update-required-firmware-14-23": {
    excerpt: "GTA 6 needs PS5 system software 26.07-14.23.00 or later. It is a 1.267 GB update. Here is how to install it if the game won’t start.",
    subtitle: null,
    seo_description: "GTA 6 won’t start on PS5? It needs system software 14.23 or later, a 1.267 GB update. How to install it and what Sony said.",
    text: [["GTA 6 launches tomorrow, Thursday 19 November 2026 — but PS5 players have one more download to finish first. Sony has released PS5 system software version **26.07-14.23.00**, a roughly **1.267 GB** update, and PlayStation Support says it is **required before playing Grand Theft Auto VI**. Rockstar Games shared the warning with its own followers. Install it before you play — the firmware is required before GTA 6 will run.", "If GTA 6 won’t start on your PS5, check the console’s system software first. PlayStation Support says version **26.07-14.23.00** is **required before playing Grand Theft Auto VI**. It is a download of about **1.267 GB**, and Rockstar shared the same warning. Any later version is fine too."]],
  },
  "gta-6-festival-miami-set-times-lineup": {
    excerpt: "GTA VI: The Festival took over Mana Wynwood in Miami on 21 November 2026. Who played, what was filmed and where the ticket money went.",
    subtitle: null,
    seo_description: "GTA VI: The Festival in Miami on 21 November 2026: what happened on the night, the full line-up and set times, and the charities it paid for.",
    text: [["Rockstar Games is closing GTA 6 launch week with a real-world party in the city the game recreates. GTA VI: The Festival takes over Mana Wynwood", "Rockstar Games closed GTA 6 launch week with a real-world party in the city the game recreates. GTA VI: The Festival took over Mana Wynwood"], ["Doors open at 4:00 p.m. Miami time, two stages run non-stop sets until 2:00 a.m., and Travis Scott closes the night", "Doors opened at 4:00 p.m. Miami time, two stages ran until 2:00 a.m., and Travis Scott closed the night"], [" There is no livestream announced, so for most fans the festival is a watch-from-afar event, not a watch-along.", " There was no livestream."]],
  },
};

/** Summaries written before an event, brought up to date. A later CMS summary wins. */
function refreshDatedCopy<T extends { slug: string; excerpt: string; content?: string | null }>(article: T): T {
  const copy = Object.hasOwn(DATED_COPY, article.slug) ? DATED_COPY[article.slug] : undefined;
  if (!copy || !/November 19\b|not at midnight|takes over Mana Wynwood/.test(article.excerpt)) return article;
  const { text = [], ...summary } = copy;
  return { ...article, ...summary, content: text.reduce((body, [from, to]) => body.replace(from, () => to), article.content ?? "") };
}

export function correctPublishedArticle<
  T extends {
    slug: string;
    title: string;
    excerpt: string;
    subtitle?: string | null;
    content?: string | null;
    updated_at?: string | null;
    seo_title?: string | null;
    seo_description?: string | null;
  },
>(original: T): T {
  let article = refreshDatedCopy(original);
  if (!article.content) return article;
  const { slug } = article;
  const sourceContent = slug === "gta-6-missables-guide"
    ? article.content.replace(/\]\((?:https:\/\/(?:www\.)?taishgaming\.com)?\/weapons\/(?:moreland-850|moreland-850-shotgun)\/?(?=\))/g, "](/weapons/gutterball-moreland-850")
    : (Object.hasOwn(SCORE_CORRECTIONS, slug) ? SCORE_CORRECTIONS[slug] : []).reduce((text, [from, to]) => text.replace(from, () => to), article.content);
  const content = updateEditorialLinks(correctRightsArticle(slug, sourceContent)).replace(
    /\[GTA 6 missions series\]\((?:https:\/\/www\.taishgaming\.com)?\/guides\/gta-6-missions-series\)/i,
    "[GTA 6 beginner’s guide](/guides/gta-6-beginners-guide)",
  );
  if (content !== article.content) article = { ...article, content };

  const priority = Object.hasOwn(publishedNewsRevisions, slug) ? publishedNewsRevisions[slug] : undefined;
  const reviewedAt = priority?.reviewedAt ?? priorityEditorialRefresh;
  if (priority && article.updated_at && !(Date.parse(article.updated_at) <= Date.parse(reviewedAt))) {
    return article;
  }
  if (priority &&
      priority.originalTitles.some((title) => normalizeRevisionText(title) === normalizeRevisionText(article.title)) &&
      normalizeRevisionText(content).includes(normalizeRevisionText(priority.marker))) {
    return {
      ...article,
      title: priority.title,
      seo_title: priority.seoTitle,
      seo_description: priority.description,
      excerpt: priority.description,
      subtitle: null,
      content: updateEditorialLinks(priority.content),
      updated_at: reviewedAt,
    };
  }

  if (Date.parse(article.updated_at || "") <= Date.parse(editorialRefresh) || !article.updated_at) {
    if (slug === "gta-6-release-date-pre-order-editions" &&
        article.title === "GTA 6 Release Date, Platforms and Pre-Order Checks" &&
        content.includes("When Is GTA VI Coming Out?")) {
      const summary = "GTA 6 released November 19, 2026 for PlayStation 5 and Xbox Series X|S. Check the platforms, editions and installation requirements.";
      return {
        ...article,
        title: "GTA 6 Release Date, Platforms and Editions",
        seo_title: "GTA 6 Release Date, Platforms & Editions",
        excerpt: summary,
        seo_description: summary,
        subtitle: null,
        updated_at: editorialRefresh,
        content: `Grand Theft Auto VI released worldwide on **November 19, 2026** for **PlayStation 5** and **Xbox Series X|S**. [Rockstar’s launch announcement](${rockstarLaunch}) names both console platforms. A PC release date is still unannounced in Rockstar’s current listings.

## Is GTA 6 coming to PC?

Probably — but Rockstar has not announced a PC version, and there is no PC release date. The official GTA VI page still lists only PlayStation 5 and Xbox Series X|S, and there is no GTA VI listing on Steam, the Epic Games Store or the Rockstar Games Launcher.

The one specific window in circulation is a report, not an announcement. On 13 October 2026, [GamesBeat reported](https://gamesbeat.com/grand-theft-auto-vis-pc-release-is-slated-for-q1-2027/) that Rockstar plans to release the PC version in the first quarter of 2027 — January to March — citing four industry sources familiar with the studio's plans, all anonymous. GamesBeat updated the story around launch (18 November) with the same window. Rockstar did not respond to GamesBeat's request for comment, and neither Rockstar nor Take-Two has said anything about a PC version since.

Treat that window as reported, not confirmed. Every other outlet carrying the date — Polygon, TechSpot, Dot Esports, PCWorld — is repeating GamesBeat; there is no second independent source for Q1 2027. PC Gamer does not expect a PC release before November 2027. GamesBeat's own report adds two caveats: the PC build has to pass the same quality bar as the console version before Rockstar ships it, and Rockstar has delayed this game twice already, so a planned window can slip. Take-Two CEO Strauss Zelnick said in May that the company's games come to all platforms eventually and called PC an important, growing platform — a general statement, not a GTA VI PC confirmation.

Why an early window is plausible is GamesBeat's analysis, not a Rockstar statement: the game's reported $2 billion-plus budget makes fast PC revenue attractive, and Rockstar's August 2023 acquisition of Cfx.re — the team behind the FiveM roleplay framework — matters because roleplay servers run on PC. The window also falls inside Take-Two's fiscal year, which ends 31 March 2027. For comparison, GTA V took about 19 months to reach PC (September 2013 on consoles, April 2015 on PC); Q1 2027 would cut that gap to roughly two to four months.

One warning until Rockstar announces a PC version: any "GTA 6 PC download", beta or demo is fake, and some carry malware. Wait for an official announcement.

*Sources — [GamesBeat, 13 October 2026, updated 18 November](https://gamesbeat.com/grand-theft-auto-vis-pc-release-is-slated-for-q1-2027/) (Q1 2027 plan, four anonymous sources; Rockstar did not respond); [Polygon, 13 October 2026](https://www.polygon.com/gta-6-pc-release-q1-2027-rumor/) (same report, Rockstar has not commented); [TweakTown, 25 November 2026](https://www.tweaktown.com/articles/11693/the-state-of-gta-6-on-pc-everything-you-need-to-know/index.html) (no PC version confirmed by Rockstar or Take-Two; no new rumours since GamesBeat); [RockstarSpy, 25 November 2026](https://rockstarspy.com/gta-6/gta-6-pc-release-date/) (PC download/beta/demo claims are fake, some carry malware).*


## Which version should you look for?

Choose a listing for your console and check whether it says Standard Edition, Ultimate Edition or Ultimate Edition Upgrade. The Upgrade is for players who already own the base game. Rockstar’s [edition reference](${rockstarEditions}) also explains that the launch code-in-box version uses a download code. Check the specific listing before relying on a disc or a bonus listed in old preorder coverage.

See the [Standard vs Ultimate Edition guide](/guides/gta-6-standard-vs-ultimate-edition) for the content differences and the [Ultimate Edition bonus locations](/guides/gta-6-ultimate-edition-bonus-locations) if you already own those extras.

## How much room should you leave for GTA 6?

Rockstar’s [installation requirements](${rockstarInstall}) say to allow up to 212 GB, depending on the device. Look at the download queue and the console’s available storage before moving other games. Our [GTA 6 storage guide](/news/gta-6-file-size-210-gb-ps5-storage-guide) explains what to compare, and the [download time calculator](/tools/download-time-calculator) estimates the wait at your connection speed.

## The original launch schedule

Rockstar opened digital preloads on November 10, 2026. The game unlocked at local midnight on November 19. Those were launch dates. If you’re installing the game today, check the current queue for the game and any updates, then use the [first-session checklist](/guides/gta-6-beginners-guide).`,
      };
    }
    if (slug === "gta-6-file-size-210-gb-ps5-storage-guide" &&
        article.title === "GTA 6 Download Size: Up to 212 GB, Official Preload Dates & PS5/Xbox Guide" &&
        content.includes("Is GTA 6 Really 212 GB?")) {
      const summary = "GTA 6 is a 223.1 GB download on PS5 and 225.3 GB on Xbox Series X|S. See update sizes, how much of your console it fills, and download times.";
      return {
        ...article,
        title: "GTA 6 File Size: How Many GB on PS5 and Xbox Series X|S",
        seo_title: "GTA 6 Download Size & Storage Requirements",
        excerpt: summary,
        seo_description: summary,
        subtitle: null,
        updated_at: fileSizeRefresh,
        content: `**GTA 6 is a 223.1 GB download on PS5 and 225.3 GB on Xbox Series X|S**, as the PlayStation Store and Xbox Store list it ([RankedBoost’s store tracker](${rankedBoostFileSize})). Rockstar’s [installation requirements](${rockstarInstall}) ask for up to 212 GB of free space. Plan for the larger store figure plus room for updates: **clear at least 230 GB**.

| Platform | Store download size |
| --- | --- |
| PS5 and PS5 Pro | 223.1 GB |
| Xbox Series X and Series S | 225.3 GB |

## How big are GTA 6 updates?

Each post-launch patch adds to the install. These are the sizes reported for each update so far:

| Update | Released | PS5 | Xbox Series X and S |
| --- | --- | --- | --- |
| [1.003.001](/news/gta-6-update-1-003-001-patch-notes-size) | 8 December 2026 | About 612 MB | 1.77 GB |
| [1.003.000](/news/gta-6-update-1-003-000-patch-notes-size) | 30 November 2026 | 1.178 GB | 2.34 GB |
| [1.002.002](/news/gta-6-update-1-002-002-patch-notes-size) | 23 November 2026 | 603.8 MB | 1.6 GB |

Patches are larger on Xbox each time, so Series S owners should keep the most headroom.

## How much of your console will GTA 6 fill?

| Console | Usable storage | Share taken by GTA 6 |
| --- | --- | --- |
| Xbox Series S (512 GB) | About 364 GB | About 62% |
| PS5 (825 GB) | About 667 GB | About 33% |
| Xbox Series X (1 TB) | About 800 GB | About 28% |

Usable storage comes from [Out of Games’ console breakdown](${outOfGamesStorage}); the share uses the store download sizes above. On a 512 GB Series S, GTA 6 takes more than half the console on its own.

## What to check before freeing space

1. **Available storage.** Open the console’s storage screen and check the free space on the drive you’ll use to play the game.
2. **Queued download.** Check what the store or console asks you to download. The game and updates can appear as separate entries.
3. **Installation space.** Recheck free space if the console reports an installation or update error even after the download finishes.

On PlayStation, see [Sony’s storage instructions](https://www.playstation.com/en-us/support/hardware/ps5-manage-storage-space/). On Xbox, open My games & apps and look at the installation queue and available storage.

## How long will the download take?

Use the [GTA 6 download time calculator](/tools/download-time-calculator) with the size in your queue and the speed your console is actually getting. At a sustained 100 Mb/s, the 223.1 GB PS5 download takes about **4 hours 57 minutes**, and the 225.3 GB Xbox download about **5 hours**, before installation. Allow extra time for unpacking and the latest patch.

## Launch history

Rockstar opened digital preloads on November 10, 2026, and the game unlocked at local midnight on November 19. See the [release and editions guide](/news/gta-6-release-date-pre-order-editions) for platforms and editions.`,
      };
    }
    if (slug === "gta-6-60-fps-patch-jailbroken-ps5" &&
        article.title === "GTA 6 60 FPS Patch: Unofficial Mod Unlocks Higher Frame Rates on PS5") {
      const summary = "An unofficial GTA 6 test lifted the PS5 frame-rate cap. Analysis of the shared PS5 Pro footage found about 45 FPS on average.";
      return {
        ...article,
        title: "GTA 6 Unofficial PS5 Frame-Rate Patch Averaged About 45 FPS on Pro",
        seo_title: "GTA 6 PS5 FPS Patch: 45 FPS Test Results",
        excerpt: summary,
        seo_description: summary,
        subtitle: null,
        updated_at: editorialRefresh,
        content: `An unofficial experiment lifted GTA 6’s frame-rate ceiling on modified PS5 hardware. [Twisted Voxel measured the published PS5 Pro footage](https://twistedvoxel.com/gta-vi-60-fps-patch-ps5-pro/) at roughly **45 FPS on average**. That result describes the shared clip. The retail console game targets 30 FPS.

## What the footage tells us

A higher ceiling gives the game room to render faster during a lighter scene. The clip shows that it sometimes does. A sustained 60 FPS result would need repeated measurements across different areas and situations, with the console model, game build and test route documented. The reported average alone cannot tell you how smoothly a busy scene plays.

## Does a 120 Hz display change GTA 6’s frame rate?

The screen’s refresh rate and the game’s frame rate describe different things. A 120 Hz display can refresh 120 times a second. How many new frames it receives still depends on the game and its available modes.

Rockstar’s [console announcement](https://www.rockstargames.com/newswire/article/89834o94713o21/pre-load-grand-theft-auto-vi-now) identifies the 30 FPS target. If you’re choosing a console or changing settings, use the [retail performance comparison](/news/gta-6-fps-performance) and [console settings guide](/settings-guide) for the versions most players use.`,
      };
    }
    if (slug === "gta-6-gameplay-confirmed-features-mechanics" &&
        article.title === "GTA 6 Gameplay Claims: Evidence Review and Corrections" &&
        content.includes("What Rockstar has confirmed") &&
        !content.includes("Start with the retail gameplay evidence")) {
      const summary = "See what Rockstar’s footage and retail control screens establish about GTA 6, with links to the controls, vehicles and story-job guides.";
      return {
        ...article,
        excerpt: summary,
        seo_description: summary,
        updated_at: editorialRefresh,
        content: `## Start with the retail gameplay evidence

Looking for a control or a feature you can use? [GTA Base’s guide drawn from the retail control menus](${CONTROL_SCREEN_SOURCE}) shows how to run, change characters when switching is available, and open the in-game phone. The [controls reference](/controls) gives the PS5 and Xbox buttons side by side.

For vehicles and weapons, the [vehicle catalog](/vehicles) and [weapon catalog](/weapons) link the footage, product listing or menu capture to the specific claim it supports. For optional robberies, start with the [story jobs, safes and vaults guide](/guides/heists-big-score-guide).

The notes below record which earlier claims we withdrew and explain what the official footage supports.

${articleBodyMarkdown(content, article.title)}`,
      };
    }
  }

  if (slug === "gta-6-watercraft-aircraft-guide") {
    const sentence = "Our vehicle catalog lists each entry with its evidence status.";
    const result = {
      ...article,
      content: content
        .replace(sentence + " " + sentence, sentence)
        .replace("IGN's PS5 Pro launch gameplay, with", `[IGN's PS5 Pro launch gameplay](${ignFirstMission}), with`)
        .replace("IGN's PS5 Pro gameplay shows it in the first mission:", `[IGN's PS5 Pro gameplay](${ignFirstMission}) shows it in the first mission after the prologue:`)
        .replace(
          "No fixed seaplane spawn is documented yet; this page lists",
          `[PC Gamer’s launch walkthrough](${dodoLocation}) found Dodos by Sherwin Boatworks in Southwind. This page also lists`,
        )
        .replace(
          "No fixed Dodo spawn location is documented yet — the Leonida Keys are where it was flown on camera, not a confirmed spawn point.",
          "For free roam, check the small hangar and docks beside Sherwin Boatworks in Southwind. The Leonida Keys footage documents a separate story mission.",
        )
        .replace(
          "No fixed spawn location is documented yet.",
          "For free roam, check the hangar and docks beside Sherwin Boatworks in Southwind.",
        ),
    };
    if (article.title === "From Airboats to Executive Jets: Every GTA 6 Boat, Plane & Helicopter Spotted So Far") {
      result.title = "GTA 6 Seaplanes, Boats and Aircraft: Where They’ve Been Seen";
    }
    if (article.subtitle === "Airboats, executive jets, and the Sea Sparrow on the cover") {
      result.subtitle = "The Mammoth Dodo mission sighting and other aircraft and boats documented in Leonida";
    }
    if (article.excerpt === "Leonida is ocean, swamp, and open sky — so boats and aircraft matter as much as supercars in GTA 6. Here's the full watercraft and aircraft rundown from both trailers and the Extended Look, from the Airgator to the Mammoth Dodo.") {
      result.excerpt = "The Mammoth Dodo appears in a story mission over the Leonida Keys. In free roam, check the Sherwin Boatworks hangar and docks in Southwind.";
    }
    if (article.seo_title === "GTA 6 Seaplane Locations & Water Planes") {
      result.seo_title = "GTA 6 Seaplanes, Boats and Aircraft";
    }
    if (article.seo_description === "Where to find seaplanes and water planes in GTA 6 — every boat, plane and helicopter spotted so far, with the scene each one appears in.") {
      result.seo_description = "Find the Mammoth Dodo seaplane in Southwind, see its story mission sighting in the Leonida Keys, and browse other documented GTA 6 boats and aircraft.";
    }
    return result;
  }

  if (slug === "gta-6-soundtrack-the-album-out-now") {
    const officialTracklist = `[Rockstar’s official 34-track list](${rockstarMusic})`;
    return {
      ...article,
      content: content
        .replace(/arrived today, Wednesday 19 November 2026, the same day GTA 6 itself launched on PS5 and Xbox Series X\|S/, "was released in November 2026 alongside the game")
        .replace(/^One honesty note before the list:[^\r\n]*has not published the running order itself\.[^\r\n]*/m, `The 34 songs below follow ${officialTracklist}. Rockstar’s music site also offers previews of the in-game radio and details on the separate Justice score.`)
        .replace(/^The list above follows the order published today[^\r\n]*/m, `Listen through ${officialTracklist}, which links directly to the individual tracks.`)
        .replace(/^That is why today's release settles the question[^\r\n]*Until Rockstar publishes the running order[^\r\n]*/m, `Rockstar has since published the full running order on its [official music page](${rockstarMusic}).`)
        .replace("19 November 2026, alongside GTA 6", "November 2026")
        .replace("out today, 19 November.", "available now.")
        .replace(/^Yes\. The album was released on 19 November 2026[^\r\n]*/m, `Yes. Rockstar [confirmed availability on November 20, 2026](${rockstarAlbumRelease}) on streaming services, CD and vinyl.`)
        .replace(/Last updated: 19 November 2026, 15:00 PKT\. The tracklist order[^\r\n]*?Rockstar has not published the running order itself\./, "Source update, November 23, 2026. The running order was checked against Rockstar’s published tracklist."),
    };
  }

  if (slug === "is-gta-6-crossplay") {
    return {
      ...article,
      content: content
        .replace(/^No — not at launch, and not because Rockstar blocked it\.[^\r\n]*/m, `GTA 6 launched as a single-player game, so PS5 and Xbox players cannot share a multiplayer session. The [PlayStation listing](${playstationListing}) and [Xbox listing](${xboxListing}) both describe it as single-player. As of November 23, 2026, Rockstar has given no official crossplay details for a future online mode.`)
        .replace("The PlayStation Store lists", `[PlayStation](${playstationListing}) lists`)
        .replace('The Microsoft Store lists only "Single player" among its capabilities', `[Xbox](${xboxListing}) lists single-player capability`)
        .replace(/Read that second half carefully:[^\r\n]*exactly what that sentence describes\./, `That statement was about Take-Two’s spending forecast. The [PlayStation listing](${playstationListing}) shows optional in-game purchases.`)
        .replace(/^ *\| *No microtransactions at launch *\|[^\r\n]*$/m, `| Optional in-game purchases | Listed | [PlayStation listing](${playstationListing}) |`),
    };
  }

  if (slug === "gta-6-day-one-sales-3-79-billion" &&
      article.title === "GTA 6 Sales Hit $3.79 Billion on Day One" &&
      !content.includes("## GTA 6 sales so far")) {
    // Search demand is for the running total ("gta 6 sales", "sales so far"),
    // so the launch story leads with a dated tracker of every figure.
    const description = "GTA 6 has sold an estimated 60 million copies in 21 days. See Take-Two’s official $3.79 billion launch figure and every sales estimate since, by date.";
    return {
      ...article,
      title: "GTA 6 Sales So Far: $3.79 Billion Day One and an Estimated 60 Million Copies",
      seo_title: "GTA 6 Sales So Far: Copies Sold and Revenue",
      seo_description: description,
      excerpt: description,
      subtitle: null,
      updated_at: Date.parse(article.updated_at || "") > Date.parse(salesHubRefresh) ? article.updated_at : salesHubRefresh,
      content: `**GTA 6 has sold an estimated 60 million copies in its first 21 days**, according to Alinea Analytics’ December 10 estimate ([GTA Boom](${gtaBoomSales})). The only official figures come from Take-Two: **32.5 million copies sold before release** and **$3.79 billion in day-one retail sales**. Everything else is a third-party estimate.

## GTA 6 sales so far

| Date | Source | Figure | Type |
| --- | --- | --- | --- |
| November 19 | Take-Two | 32.5 million units sold before release, $3.79 billion in day-one retail sales | Official |
| November 22 | Alinea Analytics | 44.9 million copies by the end of the first weekend, 75.1% on PS5 ([LevelUp](${levelUpWeekend})) | Estimate |
| November 30 | GameDiscoverCo | 58.5 million copies and about $5 billion gross, 77% on PS5 ([TweakTown](${tweakTownSales})) | Estimate |
| December 3 | Alinea Analytics | More than $5 billion in revenue, 76.3% from PS5 ([GTA Boom](${gtaBoomSales})) | Estimate |
| December 10 | Alinea Analytics | 60 million copies in 21 days ([GTA Boom](${gtaBoomSales})) | Estimate |

GameDiscoverCo splits its November figure into **45.5 million copies on PS5** and **13 million on Xbox Series X and S** ([TweakTown](${tweakTownSales})). Take-Two hasn’t confirmed any figure after launch day. Its next earnings report is the next chance for an official total.

## How GTA 6 compares with GTA 5

GTA 5 has sold more than 225 million copies since 2013, according to Take-Two’s February 2026 earnings ([Dot Esports](${dotEsportsGta5})). At an estimated 60 million copies in three weeks, GTA 6 has already passed a quarter of that lifetime total.

The sections below explain each figure in detail, from Take-Two’s announcement to the weekly estimates.

${content}`,
    };
  }

  if (slug === "map-size-comparison-gtav-rdr2") {
    return {
      ...article,
      content: content.replace(
        "Those names establish destinations in the setting; they do not establish the area of a playable map.",
        "The [official printable Leonida map](https://www.rockstargames.com/VI/media) shows where those destinations sit. Rockstar has published no playable area in square kilometres.",
      ),
    };
  }

  if (slug === "vice-city-wildlife-ecosystem") {
    return {
      ...article,
      title: article.title === "The Living State: Alligators, Everglades & Dynamic Ecosystems"
        ? "Are There Alligators in GTA 6? Sightings and Wildlife"
        : article.title,
      excerpt: article.excerpt === "Game Informer confirms 170+ animal species in GTA 6 — from alligators in convenience stores to rhesus monkeys. Here's every confirmed creature and what the wildlife system means for gameplay."
        ? "Yes. Alligators appear in footage from Leonida, including the Grassrivers wetlands. This guide covers documented sightings and explains where repeatable spawn locations remain unverified."
        : article.excerpt,
      content: content
        .replace("Yes — alligators are in GTA 6. They prowl the Grassrivers swamps, turn up in suburban swimming pools, and star in one famous Trailer 1 shot walking through a convenience store.", `Yes. Alligators appear in [Rockstar’s first trailer](https://www.rockstargames.com/VI/trailer-1), including the pool and convenience store scenes. [Game Informer’s wildlife report](${gameInformerWildlife}) also shows an alligator in the Grassrivers wetlands. These sightings establish where alligators were shown. A repeatable free-roam spawn at those locations remains unverified.`)
        .replace("The headline number comes from Game Informer:", `The headline number comes from [Game Informer’s wildlife report](${gameInformerWildlife}):`),
    };
  }

  if (slug === "confirmed-vehicle-list-leonida") {
    return {
      ...article,
      seo_title: article.seo_title === "GTA 6 Vehicles List: Trailer Sightings"
        ? "GTA 6 Vehicle Sightings: What Footage Shows"
        : article.seo_title,
      seo_description: article.seo_description === "GTA 6 vehicles list: trailer sightings with evidence labels, provisional names separated from reviewed claims. No speeds or prices claimed."
        ? "Learn which GTA 6 vehicle details footage can verify, what remains provisional, and where to browse the vehicle database."
        : article.seo_description,
    };
  }

  if (slug === "gta-6-sam-houser-statement-launch") {
    return {
      ...article,
      content: content
        .replace(
          "Houser's full statement, as published by RockstarINTEL from the text provided to GamesRadar, reads:",
          `Houser provided his statement to [GamesRadar+ on November 18, 2026](${gamesRadarStatement}). Here is the version published by RockstarINTEL:`,
        )
        .replace(
          /^### What did Sam Houser say about GTA 6\?[ \t]*\r?\n(?:[ \t]*\r?\n)*In a statement provided to GamesRadar on launch day,[^\r\n]*/m,
          "### What did Houser thank players for?\n\nHe thanked players for the ways they celebrate games and for joining Rockstar as it returned to Vice City.",
        ),
    };
  }

  return article;
}
