const { test } = require("node:test");
// Audit regressions: finance, editorial gates, evidence and private storage.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
// Compile pure TS modules only; no app server, database or browser required.
require.extensions[".ts"] = (module, filename) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    filename,
  );
const {
  savingsScenario,
  businessScenario,
  UNREACHABLE,
} = require("../src/lib/calculators.ts");
const {
  hasGuideBody,
  normalizeEditorialMarkdown,
  publicationImage,
  readingTime,
  editorialProblems,
} = require("../src/lib/editorial-quality.ts");
const {
  extractHeadings,
} = require("../src/lib/toc.ts");
const { validClaim, claimsFor } = require("../src/lib/catalog-evidence.ts");
const { catalogEntryPath, indexReady } = require("../src/lib/catalog-detail-availability.ts");
const { reviewedCatalogImage } = require("../src/lib/catalog-image-evidence.ts");
const {
  correctPublishedArticle,
  correctPublishedGuide,
  correctPublishedGuideContent,
} = require("../src/lib/published-editorial-corrections.ts");

test("public images resolve retired site files from older CMS rows", () => {
  assert.equal(publicationImage("/img/hero-vice-skyline-hd.jpg"), "/img/taish-coastal-skyline.jpg");
  assert.equal(
    publicationImage("https://www.taishgaming.com/img/gta-6-merch-rockstar-store-december-2026.jpg?v=1"),
    "/img/taish-merch-news.jpg",
  );
  assert.equal(publicationImage("/img/satellite-map-hd.jpg"), "/img/taish-location-guide.jpg");
  assert.equal(publicationImage("/img/leonida-map-v2.jpg"), "/img/taish-location-guide.jpg");
  assert.equal(
    publicationImage("https://example.com/img/satellite-map-hd.jpg"),
    "https://example.com/img/satellite-map-hd.jpg",
  );
  assert.equal(publicationImage("/img/catalog/coil-raiden.jpg"), "/img/catalog/coil-raiden.jpg");
});

test("rights corrections replace audited directions and broken covers without changing unrelated copy", () => {
  const heading = "## All 12 Key Lento standout vehicles";
  const oldGuide = `${heading}\n\n| # | Standout vehicle | Set | Where to find it |\n|---|---|---|---|\n| 1 | Spiderweb Coquette | Retro | Old directions |\n\n## The Spiderweb Coquette and the 092319 garage code\n\nKeep this independently written tip.\n\nMost of the twelve are walk-up-and-scan. Four need a little more.`;
  const revised = correctPublishedGuideContent("gta-6-key-lento-standout-vehicles", oldGuide);
  assert.match(revised, /Rainbow Ripple L20S/);
  assert.match(revised, /Clout Chaser/);
  assert.match(revised, /Keep this independently written tip/);
  assert.match(revised, /Scan both trailered boats while they are ashore/);
  assert.doesNotMatch(revised, /walk-up-and-scan/);
  assert.doesNotMatch(revised, /Old directions/);
  assert.equal(correctPublishedGuideContent("other-guide", oldGuide), oldGuide);
  assert.equal(publicationImage("/img/vice-city-27.jpg"), "/img/vice-city-27.jpg");
  assert.equal(publicationImage("/img/catalog/coil-raiden.jpg"), "/img/catalog/coil-raiden.jpg");
});

test("the drug supply story paraphrases its account of in-game items", () => {
  const { correctRightsArticle } = require("../src/lib/editorial-rights-corrections.ts");
  const original = "Studio comment about a complex drug network we've fully mapped out.\n\nAlmost none of it, by design — but not quite none of it. Older wording about items.\n\nThe quote includes singular awareness and visual identities.\n\nRetain this separate source link.";
  const revised = correctRightsArticle("gta-6-drug-supply-chain", original);
  assert.match(revised, /how its fictional gang compounds fit together/);
  assert.match(revised, /temporary boost to attributes such as health or stamina/);
  assert.match(revised, /the team gave background characters distinct appearances/);
  assert.match(revised, /Retain this separate source link/);
  assert.doesNotMatch(revised, /Older wording about items/);
  assert.doesNotMatch(revised, /singular awareness and visual identities/);
});

test("the aircraft guide drops the dead reference and retains the route instructions", () => {
  const slug = "gta-6-planes-helicopters-locations";
  const instruction = "- **By air:** Use the dirt-mound stunt jump.";
  const original = instruction + " Our [stunt jumps guide](/guides/best-stunt-jumps-locations) has more on how these jumps work.";
  assert.equal(correctPublishedGuideContent(slug, original), instruction);
  assert.equal(correctPublishedGuideContent("unrelated-guide", original), original);
  assert.equal(correctPublishedGuideContent(slug, instruction), instruction);
});

test("the audited weapons guide gives a sourced acquisition example and newer copy takes precedence", () => {
  const legacy = "## Which weapons are confirmed for GTA 6?\n\nRockstar has officially named the **Hawk & Little Morgan Revolvers** as part of the GTA VI Ultimate Edition Upgrade.";
  const corrected = correctPublishedGuideContent("best-weapons-tier-list", legacy);
  assert.match(corrected, /\/weapons\/duke-556/);
  assert.match(corrected, /The Kolt & Associates 556 has its own named pickup/);
  assert.match(corrected, /## GTA 6 weapon tier list/);
  assert.match(corrected, /\| S \| \[Fairview FF-SR\]\(\/weapons\/fairview-ff-sr\)/);
  assert.match(corrected, /## Best weapon in each class/);
  assert.doesNotMatch(corrected, /\$\{|undefined/);
  assert.match(corrected, /pcgamer\.com\/games\/grand-theft-auto\/gta-6-unique-weapons/);
  assert.equal(correctPublishedGuideContent("best-weapons-tier-list", corrected), corrected);
  assert.equal(correctPublishedGuideContent("best-weapons-tier-list", "A newer first-hand guide."), "A newer first-hand guide.");
});

test("settings revisions replace the audited legacy guides and leave other CMS copy in place", () => {
  const legacyGuides = [
    ["best-gta-6-settings-ps5", "Best GTA 6 Settings for PS5: HDR, Audio & Controls", "What to inspect inside GTA VI after release", /Settings → Display → HDR Calibration/],
    ["best-gta-6-settings-ps5-pro", "GTA 6 PS5 Pro Settings: PSSR, Ray Tracing & FPS", "After release: how to judge the actual Pro advantage", /youtube\.com\/watch\?v=lhx-NZmGAdQ/],
    ["best-gta-6-settings-xbox-series-x", "Best GTA 6 Xbox Settings: Series X|S & Cloud Play", "What graphics and control settings remain unconfirmed?", /Series S graphics settings/],
  ];

  for (const [slug, title, heading, evidence] of legacyGuides) {
    const legacy = { slug, title, content: `## ${heading}\n\nLegacy guide.`, updated_at: "2026-11-23T12:00:00.000Z" };
    const corrected = correctPublishedGuide(legacy);
    assert.equal(corrected.slug, legacy.slug);
    assert.match(corrected.content, evidence);
    assert.match(corrected.content, /\]\(\/settings-guide/);
    assert.ok(Date.parse(corrected.updated_at) > Date.parse(legacy.updated_at));
    assert.equal(correctPublishedGuide(corrected), corrected);
    for (const edit of [
      { ...legacy, updated_at: "2026-11-30T12:00:00.000Z" },
      { ...legacy, title: "Editor’s current title" },
      { ...legacy, content: "## Verified on the retail build\n\nEditor’s current guide." },
    ]) {
      assert.equal(correctPublishedGuide(edit), edit);
    }
  }
});

test("release reporting answers the post-launch availability question and preserves the story URL", () => {
  const story = {
    slug: "gta-6-release-date-pre-order-editions",
    title: "GTA 6 Release Date, Platforms and Pre-Order Checks",
    excerpt: "GTA 6 releases November 19, 2026 on PlayStation 5 and Xbox Series X|S.",
    content: "## When Is GTA VI Coming Out?\n\nOriginal launch coverage.",
  };
  const corrected = correctPublishedArticle(story);
  assert.equal(corrected.slug, story.slug);
  assert.match(corrected.excerpt, /released November 19, 2026/);
  assert.match(corrected.content, /grand-theft-auto-vi-now-available/);
});

test("priority editorial corrections target the current public version and preserve newer CMS edits", () => {
  const wildlife = {
    slug: "vice-city-wildlife-ecosystem",
    title: "Are There Alligators in GTA 6? Sightings and Wildlife",
    excerpt: "Wildlife observations.",
    content: "## How many animals are actually in GTA 6?\n\nOriginal coverage.",
    updated_at: "2026-11-24T21:05:41.569Z",
  };
  const revised = correctPublishedArticle(wildlife);
  assert.equal(revised.slug, wildlife.slug);
  // SEO title from the 14 Dec 2026 CTR batch (published-news-revisions.ts).
  assert.match(revised.seo_title, /Are There Alligators in GTA 6\? Wildlife/);
  assert.match(revised.content, /Yes, GTA 6 has alligators/);
  assert.deepEqual(correctPublishedArticle(revised), revised);
  const newer = {
    ...wildlife,
    content: `${wildlife.content}\n\nThe headline number comes from Game Informer:`,
    // Any CMS edit made after the revision's reviewedAt (14 Dec 2026) must win.
    updated_at: "2026-12-15T09:00:00Z",
  };
  assert.equal(correctPublishedArticle(newer), newer);
  assert.doesNotThrow(() => correctPublishedArticle({ ...wildlife, slug: "constructor" }));
});

test("the launch bugs update distinguishes official fixes from save-specific reports", () => {
  const story = {
    slug: "gta-6-launch-bugs",
    title: "GTA 6 Launch Bugs: Prologue Crashes, Lucia Softlock and What to Do",
    excerpt: "Launch problems",
    content: "Reports of crashes while Rockstar stays silent.\n\n## What to try before Rockstar patches it",
    updated_at: "2026-11-27T16:06:27.688061Z",
  };
  const revised = correctPublishedArticle(story);
  assert.match(revised.content, /What Rockstar fixed in the November 23 update/);
  assert.match(revised.content, /case-specific check/);
  assert.doesNotMatch(revised.content, /while Rockstar stays silent/);
  const newer = { ...story, updated_at: "2026-12-01T00:00:00Z" };
  assert.equal(correctPublishedArticle(newer), newer);
});

test("a catalog detail needs appearance and enough evidence, more when it has no matched image", () => {
  const entry = {
    slug: "assassin-nipper-38",
    name: "Assassin Nipper .38",
    img: "/img/placeholder.png",
    claims: [{ field: "GTA VI appearance" }, { field: "Acquisition method" }],
  };
  assert.equal(indexReady(entry), false);
  assert.equal(catalogEntryPath("weapons", entry), "/weapons?q=Assassin%20Nipper%20.38");
  const reviewedImage = reviewedCatalogImage("weapons", entry.slug);
  assert.ok(reviewedImage?.sourceUrl.startsWith("https://"));
  assert.ok(fs.existsSync(new URL("../public" + reviewedImage.src, require("node:url").pathToFileURL(__filename))));
  assert.equal(indexReady({ ...entry, reviewedImage, claims: [{ field: "GTA VI appearance" }] }), false);
  assert.equal(catalogEntryPath("weapons", { ...entry, reviewedImage }), "/weapons/assassin-nipper-38");
  assert.equal(reviewedCatalogImage("weapons", "constructor"), undefined);
  const textOnly = { ...entry, claims: [{ field: "GTA VI appearance" }, { field: "Damage" }, { field: "Price shown" }] };
  assert.equal(indexReady(textOnly), true);
  assert.equal(indexReady({ ...textOnly, claims: [{ field: "Damage" }, { field: "Price shown" }] }), false);
});

test("the beginner guide accepts the audited apostrophe variants and removes launch-era instructions", () => {
  const guide = {
    slug: "gta-6-beginners-guide",
    title: "GTA 6 Beginner's Guide: 10 Things to Do First",
    description: "Preload advice",
    content: "## Before your first session: practical checklist\n\nCheck the release clock.",
    updated_at: "2026-11-23T05:05:01.241Z",
  };
  const revised = correctPublishedGuide(guide);
  assert.equal(revised.slug, guide.slug);
  assert.match(revised.title, /What to Do First/);
  // The per-console guides were consolidated into /controls (15 Dec 2026).
  assert.match(revised.content, /\]\(\/controls\)/);
  assert.doesNotMatch(revised.content, /\/guides\/gta-6-(ps5|xbox)-controls/);
  assert.doesNotMatch(revised.content, /release clock/);
  assert.doesNotThrow(() => correctPublishedGuideContent("constructor", guide.content));
});

test("guide title, description and body refresh together while later CMS saves win", () => {
  const original = {
    slug: "heists-big-score-guide",
    title: "GTA 6 Heists and Robberies: Details and Questions",
    description: "A pre-launch guide.",
    content: "GTA VI plainly revolves around criminal jobs.",
    updated_at: "2026-11-25T09:00:00Z",
  };
  const revised = correctPublishedGuide(original);
  assert.match(revised.title, /Story Jobs, Safes and Vaults/);
  assert.match(revised.description, /Chapter 2 example/);
  assert.match(revised.content, /Hit Kingpin Bowling/);
  assert.notEqual(revised.updated_at, original.updated_at);
  assert.deepEqual(correctPublishedGuide(revised), revised);
  const newer = { ...original, updated_at: "2026-11-28T09:00:00Z" };
  assert.equal(correctPublishedGuide(newer), newer);
});

test("the Easter eggs revision repairs the locations table and preserves subsequent finds", () => {
  const guide = {
    slug: "gta-6-easter-eggs-found-first-24-hours",
    title: "GTA 6 Easter Eggs: 7 Secrets Found in the First 24 Hours",
    updated_at: "2026-11-26T06:05:20Z",
    content: [
      "GTA 6 officially launched on November 19, 2026. Here are seven discoveries worth hunting.",
      "## GTA 6 Easter egg locations at a glance",
      "| Easter egg | Where to look | What you find |\n| Fast & Furious tribute | Vespucci Island | Green tuner |\n| Literal Easter egg | Tall communications tower, Vice City | Painted eggs in a nest |",
      "## Update (26 November): the Silent Hill-style Marbelle Hotel",
      "The later guide entry and its sources.",
    ].join("\n\n"),
  };
  const revised = correctPublishedGuide(guide);
  assert.equal(revised.title, "GTA 6 Easter Eggs and Where to Find Them");
  assert.match(revised.content, /\| --- \| --- \| --- \|/);
  assert.match(revised.content, /Radio mast north of Hamlet/);
  assert.match(revised.content, /The later guide entry and its sources\./);
  assert.equal(correctPublishedGuide(revised), revised);
  const newer = { ...guide, updated_at: new Date(Date.parse(revised.updated_at) + 1).toISOString() };
  assert.equal(correctPublishedGuide(newer), newer);
});

test("editorial links open the equivalent destination without a redirect", () => {
  const guide = correctPublishedGuideContent("gta-6-car-customization", [
    "[fastest cars guide](/guides/fastest-cars-in-gta-6)",
    // Unreviewed catalog entries lose their link (their pages 404). Use a slug
    // that can never be published so wiring new images live can't break this.
    "[Unreviewed Weapon](/weapons/never-published-test-weapon)",
    // Reviewed entries keep a trailing-slash-free, same-origin link.
    "[Donnie’s H&L](https://www.taishgaming.com/weapons/donnies-h-and-l-38/)",
    "[Girardi ES9](/weapons/girardi-es9)",
    "[external](https://example.com/weapons/donnies-h-and-l-38)",
  ].join(" "));
  assert.match(guide, /\[vehicle comparison tool\]\(\/compare\/vehicles\)/);
  assert.match(guide, /Unreviewed Weapon \[Donnie’s H&L\]\(\/weapons\/donnies-h-and-l-38\) \[Girardi ES9\]\(\/weapons\/girardi-es9\)/);
  assert.match(guide, /https:\/\/example\.com\/weapons\/donnies-h-and-l-38/);
  const article = correctPublishedArticle({
    slug: "gta-6-missables-guide",
    title: "Missables",
    excerpt: "The reward.",
    content: "[Gutterball](/weapons/moreland-850) and [Photo Mode](/tools/photo-spot-finder)",
  });
  // Retired Moreland slugs resolve to the reviewed Gutterball Moreland 850 page (live since 9 Dec 2026).
  assert.match(article.content, /^\[Gutterball\]\(\/weapons\/gutterball-moreland-850\) and /);
  assert.match(article.content, /\/guides\/gta-6-photo-mode-locations/);
  const album = correctPublishedArticle({
    slug: "gta-6-album-billboard-200-number-1",
    title: "GTA 6 Album Hits No. 1 on the Billboard 200",
    excerpt: "Soundtrack news.",
    content: "[Radio guide](/news/gta-6-radio-stations-music-guide)",
  });
  assert.equal(album.content, "[Radio guide](/news/gta-6-radio-stations-podcasts-revealed)");
});

test("the Golden Bill fact-check answers the location claim and preserves later edits", () => {
  const original = {
    slug: "gta-6-golden-bill-fake",
    title: "GTA 6 $100K Golden Bill Is Fake",
    excerpt: "The original report.",
    content: "## Game Rant checked the spot in the game — and found nothing",
    updated_at: "2026-11-28T10:05:00.000Z",
  };
  const revised = correctPublishedArticle(original);
  assert.equal(revised.title, "Is the $100K Golden Bill in GTA 6 Real?");
  assert.match(revised.content, /Both publications refer to the same check/);
  assert.match(revised.content, /\]\(\/guides\/make-money-fast\)/);
  const newer = { ...original, updated_at: "2026-12-01T00:00:00Z" };
  assert.equal(correctPublishedArticle(newer), newer);
});

test("public editorial corrections retain the album table and respect newer CMS copy", () => {
  const original = {
    slug: "gta-6-soundtrack-the-album-out-now",
    title: "GTA 6 Soundtrack: The Album Is Out Now",
    excerpt: "Find all 34 tracks.",
    content: [
      "One honesty note before the list: Rockstar has not published the running order itself.",
      "## The full 34-track list",
      "| # | Song | Artist |",
      "|---|---|---|",
      "| 1 | Starting From Zero | Justice |",
      "The list above follows the order published today by news outlets.",
    ].join("\n\n"),
  };
  const corrected = correctPublishedArticle(original);
  assert.match(corrected.content, /\[Rockstar’s official 34-track list\]\(https:\/\/www\.rockstargames\.com\/VI\/music\)/);
  assert.match(corrected.content, /\| 1 \| Starting From Zero \| Justice \|/);
  assert.doesNotMatch(corrected.content, /has not published the running order/);
  assert.deepEqual(correctPublishedArticle(corrected), corrected);
  const edited = { ...original, content: "A newly edited introduction and its own sources." };
  assert.deepEqual(correctPublishedArticle(edited), edited);
  const unrelated = { ...original, slug: "future-soundtrack-story" };
  assert.equal(correctPublishedArticle(unrelated), unrelated);
});

test("crossplay coverage links both platforms and updates the purchase claim", () => {
  const article = correctPublishedArticle({
    slug: "is-gta-6-crossplay",
    title: "Is GTA 6 Crossplay?",
    excerpt: "Single player on PS5 and Xbox.",
    content: [
      "No — not at launch, and not because Rockstar blocked it. GTA 6 launches as a single-player game.",
      "The store listings agree. The PlayStation Store lists one player. The Microsoft Store lists only single player.",
      "| No microtransactions at launch | Confirmed | Zelnick, 17 September 2026 shareholder meeting |",
    ].join("\n\n"),
  });
  assert.match(article.content, /playstation\.com/);
  assert.match(article.content, /xbox\.com/);
  assert.match(article.content, /Optional in-game purchases/);
  assert.doesNotMatch(article.content, /No microtransactions at launch/);
  assert.deepEqual(correctPublishedArticle(article), article);
});

test("the seaplane roundup keeps its URL and distinguishes a mission sighting from a spawn", () => {
  const article = correctPublishedArticle({
    slug: "gta-6-watercraft-aircraft-guide",
    title: "From Airboats to Executive Jets: Every GTA 6 Boat, Plane & Helicopter Spotted So Far",
    excerpt: "Leonida is ocean, swamp, and open sky — so boats and aircraft matter as much as supercars in GTA 6. Here's the full watercraft and aircraft rundown from both trailers and the Extended Look, from the Airgator to the Mammoth Dodo.",
    subtitle: "Airboats, executive jets, and the Sea Sparrow on the cover",
    content: "IGN's PS5 Pro launch gameplay, with a mission objective. Our vehicle catalog lists each entry with its evidence status. Our vehicle catalog lists each entry with its evidence status.",
    seo_title: "GTA 6 Seaplane Locations & Water Planes",
    seo_description: "Where to find seaplanes and water planes in GTA 6 — every boat, plane and helicopter spotted so far, with the scene each one appears in.",
  });
  assert.equal(article.slug, "gta-6-watercraft-aircraft-guide");
  assert.match(article.title, /^GTA 6 Seaplanes/);
  assert.match(article.excerpt, /Sherwin Boatworks hangar and docks in Southwind/);
  assert.match(article.seo_description, /Find the Mammoth Dodo seaplane in Southwind/);
  assert.match(article.content, /youtube\.com\/watch\?v=3PiR0G3rVw8/);
  assert.equal(article.content.match(/Our vehicle catalog lists each entry/g).length, 1);
  assert.deepEqual(correctPublishedArticle(article), article);
});

test("the wildlife article cites the source of a sighting and qualifies repeatable spawns", () => {
  const article = correctPublishedArticle({
    slug: "vice-city-wildlife-ecosystem",
    title: "The Living State: Alligators, Everglades & Dynamic Ecosystems",
    excerpt: "An edited summary that should remain.",
    content: "Yes — alligators are in GTA 6. They prowl the Grassrivers swamps, turn up in suburban swimming pools, and star in one famous Trailer 1 shot walking through a convenience store.",
  });
  assert.match(article.title, /^Are There Alligators in GTA 6/);
  assert.equal(article.excerpt, "An edited summary that should remain.");
  assert.match(article.content, /gameinformer\.com\/exclusive/);
  assert.match(article.content, /repeatable free-roam spawn .* remains unverified/);
  assert.deepEqual(correctPublishedArticle(article), article);
});

test("zero income cannot produce a completion date or mission count", () => {
  const r = savingsScenario(0, 1000, 0, 0, 3);
  assert.equal(r.missionsNeeded, UNREACHABLE);
  assert.equal(r.hoursNeeded, UNREACHABLE);
  assert.equal(r.completionDateStr, UNREACHABLE);
});
test("zero daily time cannot produce a calendar date", () => {
  const r = savingsScenario(0, 1000, 500, 100, 0);
  assert.equal(r.hoursNeeded, 10);
  assert.equal(r.daysNeeded, UNREACHABLE);
  assert.equal(r.completionDateStr, UNREACHABLE);
});
test("completed and zero goals need no further income or time", () => {
  for (const r of [
    savingsScenario(1000, 500, 0, 0, 0),
    savingsScenario(0, 0, 0, 0, 0),
  ]) {
    assert.equal(r.progressPct, 100);
    assert.equal(r.remaining, 0);
    assert.equal(r.hoursNeeded, 0);
    assert.equal(r.missionsNeeded, 0);
  }
});
test("ordinary goal counts missions by ceiling and computes hours", () => {
  const r = savingsScenario(
    100,
    1100,
    300,
    200,
    2,
    new Date("2026-10-27T12:00:00Z"),
  );
  assert.equal(r.missionsNeeded, 4);
  assert.equal(r.hoursNeeded, 5);
  assert.equal(r.daysNeeded, 2.5);
});
test("invalid inputs never propagate NaN or Infinity", () => {
  const r = savingsScenario(NaN, Infinity, -1, NaN, -2);
  assert.equal(JSON.stringify(r).includes("null"), false);
  assert.equal(r.progressPct, 100);
});
test("losses remain negative and cannot recover an investment", () => {
  const r = businessScenario({
    purchasePrice: 1000,
    upgradeCost: 500,
    grossRevenuePerHour: 100,
    operatingCostPerHour: 150,
    hoursPerDay: 4,
  });
  assert.equal(r.netProfitPerHour, -50);
  assert.equal(r.netProfitPerDay, -200);
  assert.equal(r.breakEvenHours, UNREACHABLE);
  assert.equal(r.breakEvenDays, UNREACHABLE);
  assert.ok(r.annualRoiPct < 0);
});
test("zero working hours and zero investment are separate cases", () => {
  assert.equal(
    businessScenario({
      purchasePrice: 100,
      upgradeCost: 0,
      grossRevenuePerHour: 10,
      operatingCostPerHour: 0,
      hoursPerDay: 0,
    }).breakEvenDays,
    UNREACHABLE,
  );
  assert.equal(
    businessScenario({
      purchasePrice: 0,
      upgradeCost: 0,
      grossRevenuePerHour: 0,
      operatingCostPerHour: 0,
      hoursPerDay: 0,
    }).breakEvenHours,
    0,
  );
});
test("daily business hours cannot exceed a calendar day", () => {
  assert.equal(
    businessScenario({
      purchasePrice: 240,
      upgradeCost: 0,
      grossRevenuePerHour: 10,
      operatingCostPerHour: 0,
      hoursPerDay: 100,
    }).netProfitPerDay,
    240,
  );
});
test("guide summaries and empty bodies cannot masquerade as full guides", () => {
  assert.equal(hasGuideBody({ content: "  " }), false);
  assert.equal(
    hasGuideBody({ content: "Same summary", description: "Same summary" }),
    false,
  );
  assert.equal(
    hasGuideBody({
      content: "## Evidence\nA source-checked explanation.",
      description: "Summary",
    }),
    true,
  );
  assert.equal(readingTime("word ".repeat(221)), "2 min read");
});
test("the imported malformed heading yields readable, matching navigation ids", () => {
  const input =
    "## GTA 6 [Launch Trailer](https://www.youtube.com/watch?v=rz1B4B2yBZY: The Main Takeaways";
  const body = normalizeEditorialMarkdown(input);
  const headings = extractHeadings(body);
  assert.equal(headings[0].text, "GTA 6 Launch Trailer: The Main Takeaways");
  assert.equal(headings[0].id, "gta-6-launch-trailer-the-main-takeaways");
  assert.equal(normalizeEditorialMarkdown(body), body);
});
test("guide jump links match rendered headings with entities, indentation and fenced code", async () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const { default: Markdown } = await import("react-markdown");
  const { default: gfm } = await import("remark-gfm");
  const input = "## GTA &amp; Xbox\n\n```\n## Driving\n```\n\n## Driving\n\n   ## Aiming";
  const headings = extractHeadings(input);
  assert.deepEqual(headings.map(({ id }) => id), ["gta-xbox", "driving", "aiming"]);
  const ids = new Map(headings.map(({ offset, id }) => [offset, id]));
  const html = renderToStaticMarkup(React.createElement(Markdown, {
    remarkPlugins: [gfm],
    components: {
      h2: ({ node, children }) => React.createElement("h2", { id: ids.get(node.position.start.offset) }, children),
    },
  }, input));
  for (const { id } of headings) assert.ok(html.includes(`id="${id}"`), id);
});
test("a source URL alone cannot verify a whole entity or a field", () => {
  const c = {
    kind: "vehicles",
    id: "test",
    field: "Top speed",
    value: "100 mph",
    source: "https://example.com/source",
    locator: "test measurement, section 2",
    reviewedAt: "2026-10-26",
    reviewer: "Reviewer",
  };
  assert.equal(validClaim(c), true);
  for (const change of [
    { source: "javascript:alert(1)" },
    { locator: "" },
    { reviewer: "" },
    { reviewedAt: "2100-01-01" },
    { source: "https://user:pass@example.com" },
  ])
    assert.equal(validClaim({ ...c, ...change }), false);
  assert.deepEqual(claimsFor("vehicles", "not-reviewed"), []);
});
test("unsubscribe tokens bind an address and subscription without accepting tampering", () => {
  process.env.NEWSLETTER_TOKEN_SECRET = "test-only-secret-never-used-by-an-app";
  const {
    newsletterToken,
    verifyNewsletterToken,
  } = require("../src/lib/newsletter-tokens.ts");
  const token = newsletterToken("Reader@example.org", "2026-10-26T00:00:00Z");
  assert.deepEqual(verifyNewsletterToken(token), {
    email: "reader@example.org",
    subscribedAt: "2026-10-26T00:00:00Z",
  });
  const parts = token.split(".");
  assert.equal(verifyNewsletterToken(parts[0] + "." + parts[1] + "x"), null);
  assert.equal(
    verifyNewsletterToken(
      Buffer.from(
        JSON.stringify({
          email: "other@example.org",
          subscribedAt: "2026-10-26",
        }),
      ).toString("base64url") +
        "." +
        parts[1],
    ),
    null,
  );
  assert.equal(verifyNewsletterToken("not-a-token"), null);
  assert.equal(verifyNewsletterToken("x".repeat(3000)), null);
  assert.equal(
    businessScenario({
      purchasePrice: 0,
      upgradeCost: 0,
      grossRevenuePerHour: 10,
      operatingCostPerHour: 0,
      hoursPerDay: 1,
    }).annualRoiPct,
    null,
  );
});
test("a private storage failure never writes a public fallback", async () => {
  const Module = require("node:module"),
    original = Module._load,
    seen = [];
  const client = {
    from(table) {
      seen.push(table);
      return {
        upsert: async () => ({ error: { message: "unavailable" } }),
        select() {
          return this;
        },
        eq() {
          return this;
        },
        maybeSingle: async () => ({
          error: { message: "unavailable" },
          data: null,
        }),
      };
    },
  };
  Module._load = function (request, ...args) {
    if (request === "@/lib/supabase/admin")
      return { createAdminClient: () => client };
    return original.call(this, request, ...args);
  };
  let privateSettings;
  try {
    privateSettings = require("../src/lib/services/private-settings.ts");
  } finally {
    Module._load = original;
  }
  assert.equal(
    await privateSettings.setPrivateSetting("newsletter_subscribers", []),
    false,
  );
  await assert.rejects(
    () => privateSettings.getPrivateSetting("newsletter_subscribers"),
    /unavailable/,
  );
  assert.deepEqual(seen, ["private_settings", "private_settings"]);
});

test("publishing rejects unclosed heading links while allowing valid links and fenced examples", () => {
  assert.equal(
    editorialProblems("## [Rockstar](https://www.rockstargames.com/VI").length,
    1,
  );
  assert.deepEqual(
    editorialProblems(
      "## [Rockstar](https://www.rockstargames.com/VI): Overview",
    ),
    [],
  );
  const fence = String.fromCharCode(96).repeat(3);
  assert.deepEqual(
    editorialProblems(fence + "\n## [Example](https://example.org\n" + fence),
    [],
  );
});

const comparisonHelpers = require("../src/lib/comparison-fields.ts");
test("comparison keeps unsupported fields unknown and includes every reviewed extension", () => {
  const entry = {
    id: "fixture",
    slug: "fixture",
    name: "Fixture",
    category: "Sports Car",
    img: "",
    claims: [],
  };
  assert.equal(comparisonHelpers.claimFor(entry, "Top speed"), undefined);
  assert.match(
    comparisonHelpers.comparisonCsv([entry], ["Top speed"]),
    /Not verified/,
  );
  const sourced = {
    ...entry,
    claims: [
      {
        field: "topSpeed",
        value: "100 mph",
        source: "https://example.org/source",
        locator: "Fixture measurement",
        reviewer: "Test reviewer",
        reviewedAt: "2026-10-26",
      },
      { field: "Reviewed custom feature", value: "Fixture value" },
    ],
  };
  assert.equal(
    comparisonHelpers.claimFor(sourced, "Top speed").value,
    "100 mph",
  );
  assert.ok(
    comparisonHelpers
      .comparisonGroups("vehicles", [sourced])
      .some((g) => g.fields.includes("Reviewed custom feature")),
  );
  assert.match(
    comparisonHelpers.comparisonCsv([sourced], ["Top speed"]),
    /https:\/\/example.org\/source/,
  );
});
test("comparison exports escape spreadsheet formulas and quotes", () => {
  assert.equal(comparisonHelpers.csvCell("=SUM(1,2)"), '"\'=SUM(1,2)"');
  assert.equal(comparisonHelpers.csvCell('Say "hello"'), '"Say ""hello"""');
  assert.ok(comparisonHelpers.csvCell("@command").includes("'@command"));
});

const {
  selectionFromParams,
  selectionUrl,
} = require("../src/lib/catalog-selection.ts");
test("shared comparisons resolve legacy slugs, remove unknowns and duplicates, and stop at four picks", () => {
  const entries = Array.from({ length: 5 }, (_, index) => ({
    id: "id-" + index,
    slug: "slug-" + index,
  }));
  assert.deepEqual(
    selectionFromParams(
      new URLSearchParams("v=slug-0,id-0,unknown,slug-1,id-2,id-3,id-4"),
      "vehicles",
      entries,
    ),
    ["id-0", "id-1", "id-2", "id-3"],
  );
  assert.deepEqual(
    selectionFromParams(new URLSearchParams("w=slug-1"), "weapons", entries),
    ["id-1"],
  );
  assert.deepEqual(
    selectionFromParams(
      new URLSearchParams("ids=&v=id-1"),
      "vehicles",
      entries,
    ),
    [],
  );
});
test("comparison URLs preserve unrelated parameters and remove legacy selections on reset", () => {
  const original = new URL(
    "https://example.org/compare/vehicles?v=old&w=other&view=full#details",
  );
  const selected = selectionUrl(original, ["one", "two"]);
  assert.equal(selected.searchParams.get("ids"), "one,two");
  assert.equal(selected.searchParams.get("view"), "full");
  assert.equal(selected.hash, "#details");
  assert.equal(selected.searchParams.has("v"), false);
  assert.equal(selected.searchParams.has("w"), false);
  assert.equal(selectionUrl(selected, []).searchParams.has("ids"), false);
  assert.equal(original.searchParams.get("v"), "old");
});

test("IndexNow queues only canonical production publications and uses the deployed key file", async (context) => {
  const path = require('node:path');
  const callbacks = [];
  const siteUrl = "https://www.taishgaming.com";
  const source = fs.readFileSync(path.join(__dirname, "../src/lib/services/indexnow.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
  const module = { exports: {} };
  new Function("require", "module", "exports", outputText)((name) => {
    if (name === "next/server") return { after: (callback) => callbacks.push(callback) };
    if (name === "@/lib/constants") return { SITE_CONFIG: { url: siteUrl } };
    throw new Error(`Unexpected import ${name}`);
  }, module, module.exports);
  const { queuePublishedIndexNow } = module.exports;
  const previousEnv = process.env.VERCEL_ENV;
  context.after(() => {
    if (previousEnv === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previousEnv;
  });

  process.env.VERCEL_ENV = "preview";
  queuePublishedIndexNow("news", "test-story");
  process.env.VERCEL_ENV = "production";
  queuePublishedIndexNow("news", "../test-story");
  queuePublishedIndexNow("news", "test-story", "https://example.org/test-story");
  assert.equal(callbacks.length, 0);

  const requests = [];
  context.mock.method(globalThis, "fetch", async (endpoint, options) => {
    requests.push({ endpoint, method: options.method, ...JSON.parse(options.body) });
    return { status: 200 };
  });
  queuePublishedIndexNow("guides", "test-guide", `${siteUrl}/guides/test-guide`);
  assert.equal(callbacks.length, 1);
  assert.equal(requests.length, 0);
  await callbacks[0]();

  assert.equal(requests.length, 1);
  const { endpoint, host, key, keyLocation, method, urlList } = requests[0];
  assert.equal(endpoint, "https://api.indexnow.org/indexnow");
  assert.equal(host, "www.taishgaming.com");
  assert.equal(method, "POST");
  assert.deepEqual(urlList, [`${siteUrl}/guides/test-guide`]);
  assert.equal(keyLocation, `${siteUrl}/${key}.txt`);
  const fileContent = fs.readFileSync(path.join(__dirname, "../public", `${key}.txt`), "utf8").trim();
  assert.ok(fileContent === key);
});

test("robots.txt never blocks the whole site, even from a bad admin edit", () => {
  const { buildRobotsTxt, blocksWholeSite } = require("../src/lib/robots.ts");
  const base = "https://www.taishgaming.com";
  const fallback = buildRobotsTxt("", base);
  assert.match(fallback, /^User-agent: \*/);
  assert.match(fallback, /Sitemap: https:\/\/www\.taishgaming\.com\/sitemap\.xml/);
  assert.equal(blocksWholeSite(fallback), false);
  // A stray site-wide Disallow falls back to the safe default.
  assert.equal(buildRobotsTxt("User-agent: *\nDisallow: /", base), fallback);
  assert.equal(buildRobotsTxt("User-agent: *\ndisallow : /  # oops", base), fallback);
  // Path-level rules are kept; a missing Sitemap line is appended.
  const custom = buildRobotsTxt("User-agent: *\nDisallow: /admin/", base);
  assert.match(custom, /Disallow: \/admin\//);
  assert.match(custom, /Sitemap: https:\/\/www\.taishgaming\.com\/sitemap\.xml$/);
  assert.equal(blocksWholeSite(custom), false);
});

test("catalog summaries use only reviewed claims and rank within the category", () => {
  const { catalogSummary } = require("../src/lib/catalog-summary.ts");
  const claim = (id, field, value) => ({ kind: "weapons", id, field, value, source: "s", locator: "l", reviewedAt: "2026-11-29", reviewer: "r" });
  const entry = (id, category, claims) => ({ id, slug: id, name: id.toUpperCase(), category, img: "", claims });
  const verro = entry("verro", "Shotgun", [
    claim("verro", "Damage", "7.4/10 (shop rating)"),
    claim("verro", "Range", "2.0/10 (shop rating)"),
    claim("verro", "Price shown", "$2,700 at Hamlet Traders"),
    claim("verro", "Magazine size", "5 rounds"),
  ]);
  const peers = [
    verro,
    entry("a", "Shotgun", [claim("a", "Damage", "8.0/10"), claim("a", "Range", "1.0/10")]),
    entry("b", "Shotgun", [claim("b", "Damage", "6.0/10"), claim("b", "Range", "3.0/10")]),
    entry("pistol", "Pistol", [claim("pistol", "Damage", "9.9/10")]),
  ];
  const s = catalogSummary("weapons", verro, peers);
  assert.match(s.lead, /VERRO is listed under Shotgun/);
  assert.match(s.lead, /7\.4\/10 for damage and 2\.0\/10 for range/);
  assert.deepEqual(s.glance, [
    { label: "Price", value: "$2,700 at Hamlet Traders" },
    { label: "Magazine", value: "5 rounds" },
  ]);
  // The pistol is another category and must not affect shotgun ranks.
  assert.deepEqual(s.ranks, [
    "2nd for damage out of 3 shotguns with a reviewed rating.",
    "2nd for range out of 3 shotguns with a reviewed rating.",
  ]);
  // No ratings and no peers: no invented comparisons.
  const { pluralCategory } = require("../src/lib/catalog-summary.ts");
  assert.equal(pluralCategory("Off-Road", "vehicle"), "off-road vehicles");
  assert.equal(pluralCategory("SMG", "weapon"), "SMGs");
  assert.equal(pluralCategory("Sports Car", "vehicle"), "sports cars");
  const bare = catalogSummary("weapons", entry("knife", "Melee", []), []);
  assert.equal(bare.ranks.length, 0);
  assert.doesNotMatch(bare.lead, /rating/);
});

test("the water-vehicle guide answers the searches it ranks for, with sources", () => {
  const article = correctPublishedArticle({
    slug: "gta-6-watercraft-aircraft-guide",
    title: "From Airboats to Executive Jets: Every GTA 6 Boat, Plane & Helicopter Spotted So Far",
    excerpt: "Old excerpt.",
    content: "## Where to find seaplanes in GTA 6\n\nOld body.",
    updated_at: "2026-11-29T12:16:36.000Z",
  });
  assert.match(article.content, /Nagasaki Sea Sparrow/);
  assert.match(article.content, /## How to get a boat in GTA 6/);
  assert.match(article.content, /Auto-Drive/);
  assert.match(article.content, /28 watercraft/);
  assert.match(article.content, /vice\.com\/en\/article\/gta-6-helicopter-locations/);
  // Every new section links its source; no template placeholders leak.
  assert.doesNotMatch(article.content, /\$\{|undefined/);
  assert.equal(article.updated_at, "2026-12-14T21:00:00.000Z");
});

test("the wildlife guide answers crocodile and alligator-location searches with sources", () => {
  const article = correctPublishedArticle({
    slug: "vice-city-wildlife-ecosystem",
    title: "Are There Alligators in GTA 6? Sightings and Wildlife",
    excerpt: "Wildlife observations.",
    content: "## How many animals are actually in GTA 6?\n\nOriginal coverage.",
    updated_at: "2026-11-24T21:05:41.569Z",
  });
  assert.match(article.content, /^\*\*Yes, GTA 6 has alligators, and American crocodiles too\.\*\*/);
  assert.match(article.content, /## Are there crocodiles in GTA 6\?/);
  assert.match(article.content, /## Where to find alligators in GTA 6/);
  assert.match(article.content, /Shrewsbury SM-69/);
  assert.doesNotMatch(article.content, /\$\{|undefined/);
  assert.equal(article.updated_at, "2026-12-14T21:30:00.000Z");
});

test("the Port Gellhorn guide names the Chapter 2 motel and links its sources", () => {
  const article = correctPublishedArticle({
    slug: "gta-6-port-gellhorn-forgotten-coast-guide",
    title: "Port Gellhorn in GTA 6: Locations, Story Clues and What Rockstar Confirmed",
    excerpt: "Old excerpt.",
    content: "## Where is Port Gellhorn on the GTA 6 map?\n\nOld body.",
    updated_at: "2026-11-28T13:08:45.000Z",
  });
  assert.match(article.content, /## Where is the motel in Port Gellhorn\?/);
  assert.match(article.content, /\*\*Starlet Motel\*\*/);
  assert.match(article.content, /\/news\/gta-6-missing-tourists-serial-killer-guide/);
  assert.match(article.content, /gtabase\.com\/properties\/gta-6\/starlet-motel-safehouse/);
  assert.doesNotMatch(article.content, /\$\{|undefined/);
});

test("the file-size guide leads with post-launch store sizes and update sizes", () => {
  const article = correctPublishedArticle({
    slug: "gta-6-file-size-210-gb-ps5-storage-guide",
    title: "GTA 6 Download Size: Up to 212 GB, Official Preload Dates & PS5/Xbox Guide",
    excerpt: "Old.",
    content: "## Is GTA 6 Really 212 GB?\n\nOld body.",
  });
  assert.match(article.content, /^\*\*GTA 6 is a 223\.1 GB download on PS5 and 225\.3 GB on Xbox Series X\|S\*\*/);
  assert.match(article.content, /\| \[1\.003\.000\]\(\/news\/gta-6-update-1-003-000-patch-notes-size\) \| 30 November 2026 \| 1\.178 GB \| 2\.34 GB \|/);
  assert.match(article.content, /4 hours 57 minutes/);
  // Table rows must not contain a bare "X|S", which would split a cell.
  for (const row of article.content.split("\n").filter((l) => l.startsWith("|")))
    assert.doesNotMatch(row, /X\|S/, row);
  assert.match(article.seo_description, /^GTA 6 is a 223\.1 GB download/);
});

test("the map-size article answers the size question with labelled sources", () => {
  const article = correctPublishedArticle({
    slug: "map-size-comparison-gtav-rdr2",
    title: "GTA 6 Map Size in km²: Why There Is No Official Number Yet",
    excerpt: "Old.",
    content: "## Why map-size estimates differ\n\nOld body.",
    updated_at: "2026-11-20T10:00:00.000Z",
  });
  assert.equal(article.seo_title, "GTA 6 Map Size vs GTA 5 & RDR2: How Big Is It?");
  assert.ok(article.seo_title.length <= 60);
  assert.match(article.content, /^\*\*Rockstar has not published a GTA 6 map size/);
  assert.match(article.content, /## GTA 6 map size vs GTA 5/);
  assert.match(article.content, /## GTA 6 map size vs RDR2/);
  assert.match(article.content, /82\.7 km² \(31\.9 sq mi\), 1\.66 times GTA 5/);
  assert.match(article.content, /\| Community measurement \|/);
  assert.match(article.content, /videogameschronicle\.com/);
  assert.doesNotMatch(article.content, /\$\{|undefined/);
  assert.equal(article.updated_at, "2026-12-15T10:00:00.000Z");
});

test("the launch sales story leads with a dated sales tracker", () => {
  const article = correctPublishedArticle({
    slug: "gta-6-day-one-sales-3-79-billion",
    title: "GTA 6 Sales Hit $3.79 Billion on Day One",
    excerpt: "Old.",
    content: "## What Take-Two announced\n\nOld body.",
    updated_at: "2026-12-04T03:07:19.560536+00:00",
  });
  assert.equal(article.seo_title, "GTA 6 Sales So Far: Copies Sold and Revenue");
  assert.match(article.content, /^\*\*GTA 6 has sold an estimated 60 million copies/);
  assert.match(article.content, /## GTA 6 sales so far[\s\S]*## What Take-Two announced/);
  assert.doesNotMatch(article.content, /\$\{|undefined/);
  assert.equal(correctPublishedArticle(article).content, article.content);
});

test("merged news slugs redirect to final destinations", () => {
  const retired = require("../src/lib/retired-news.json");
  for (const [slug, destination] of Object.entries(retired)) {
    assert.match(destination, /^(?:\/[a-z0-9-]+)+$/);
    assert.ok(!Object.hasOwn(retired, destination.slice(6)), `${slug} chains`);
  }
});

test("every character guide has SEO-length metadata, a profile, real links and existing portraits", () => {
  const { CHARACTER_GUIDES } = require("../src/lib/character-guides.ts");
  const { characterEvidence } = require("../src/lib/character-evidence.ts");
  const { characterProfiles } = require("../src/lib/character-profile.ts");
  const slugs = Object.keys(CHARACTER_GUIDES);
  assert.equal(slugs.length, 20);
  for (const slug of slugs) {
    const guide = CHARACTER_GUIDES[slug];
    assert.ok(guide.seoTitle.length <= 60, `${slug} title ${guide.seoTitle.length}`);
    assert.ok(guide.description.length <= 160, `${slug} description ${guide.description.length}`);
    assert.ok(characterEvidence[slug] && characterProfiles[slug], slug);
    assert.equal(characterEvidence[slug].summary, guide.description);
    assert.ok(guide.sources.length >= 2 && guide.faq.length >= 2 && guide.missions.length >= 1, slug);
    for (const rel of guide.related) assert.ok(CHARACTER_GUIDES[rel.slug], `${slug} -> ${rel.slug}`);
    if (guide.portrait) {
      assert.ok(fs.existsSync(require("node:path").join(__dirname, "../public", guide.portrait.src)), guide.portrait.src);
      assert.match(guide.portrait.credit, /^Official Rockstar Games/);
    }
    const words = [guide.description, ...guide.sections.flatMap((s) => s.body), ...guide.faq.flat()].join(" ").split(/\s+/).length;
    assert.ok(words >= 120, `${slug} has ${words} words`);
  }
  assert.deepEqual(characterProfiles.jason.info.find((row) => row.label === "Age"), { label: "Age", value: "30" });
});

test("the missions list has 93 real missions and hides the three spoilers", () => {
  const { STORY_CHAPTERS, STORY_MISSIONS, WALKTHROUGHS, missionPosition } = require("../src/lib/story-missions.ts");
  assert.deepEqual(STORY_CHAPTERS.map((c) => c.missions.length), [22, 13, 26, 25, 7]);
  assert.equal(STORY_MISSIONS.filter((m) => m.hidden).length, 3);
  assert.equal(new Set(STORY_CHAPTERS.flatMap((c) => c.missions)).size, 93);
  const names = STORY_CHAPTERS.flatMap((c) => c.missions);
  for (const name of Object.keys(WALKTHROUGHS)) assert.ok(names.includes(name), name);
  assert.equal(missionPosition("gta-6-fresh-evidence-mission-guide").mission.number, 15);
  assert.equal(missionPosition("constructor"), null);
});

test("every guide video has a real YouTube id, date and length", () => {
  const { GUIDE_VIDEOS, guideVideo } = require("../src/lib/guide-videos.ts");
  assert.equal(guideVideo("constructor"), undefined);
  for (const [slug, video] of Object.entries(GUIDE_VIDEOS)) {
    assert.match(video.videoId, /^[\w-]{11}$/, slug);
    assert.ok(Number.isFinite(Date.parse(video.uploadDate)), slug);
    assert.match(video.duration, /^PT(\d+H)?(\d+M)?(\d+S)?$/, slug);
  }
});
