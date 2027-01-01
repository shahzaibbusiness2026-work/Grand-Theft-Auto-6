const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => module._compile(
  ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText, filename,
);

const root = path.resolve(__dirname, "..");
const guides = JSON.parse(fs.readFileSync(path.join(root, "src/data/content-snapshot/guides.json"), "utf8"));
const articles = JSON.parse(fs.readFileSync(path.join(root, "src/data/content-snapshot/articles.json"), "utf8"));
const { correctPublishedGuide, correctPublishedArticle } = require("../src/lib/published-editorial-corrections.ts");
const { WORLD_CATEGORIES } = require("../src/lib/gta-world.ts");
const { placesByTown, chains, namedPlaces, townOf } = require("../src/lib/place-directory.ts");
const { placesInText } = require("../src/lib/article-extras.ts");

test("world pages show only entries with a link to their source", () => {
  for (const category of WORLD_CATEGORIES)
    for (const entry of [...category.entries, ...(category.retail?.entries ?? [])]) assert.ok(entry.sourceHref, `${category.slug}: ${entry.name}`);
  const page = fs.readFileSync(path.join(root, "src/app/gta-6-world/[slug]/page.tsx"), "utf8");
  assert.doesNotMatch(page, /Unreviewed source note|pending review/);
});

test("place lists come from the map, without generic names", () => {
  const ids = new Set(namedPlaces.map(({ id }) => id));
  const food = placesByTown(["fastfood", "restaurant", "eatery", "cafe", "bakery", "icecream", "bar"]);
  assert.ok(food.reduce((sum, { places }) => sum + places.length, 0) > 250);
  for (const { places } of food) for (const place of places) assert.ok(ids.has(place.id) && !/^(bar|fast food|restaurant)$/i.test(place.name));
  assert.ok(chains(["gas"])[0].name.startsWith("Xero"));
  assert.equal(townOf("SW 4th St, Tequesta, Vice City"), "Tequesta, Vice City");
  assert.equal(townOf("I-404, Port Gellhorn"), "Port Gellhorn");
  assert.equal(townOf("US-628, Lummox County"), "Lummox County");
});

test("an article's places are matched as whole names, outside its links and sources", () => {
  const names = (text) => placesInText(text).map(({ name }) => name);
  assert.deepEqual(names("Start at Sherwin Boatworks, then drive to Kingpin Bowling."), ["Sherwin Boatworks", "Kingpin Bowling"]);
  assert.deepEqual(names("Sources: [Kingpin Bowling](https://example.com)"), []);
  assert.deepEqual(names("Nothing here."), []);
});

test("rebuilt articles drop the pre-launch and made-up-feelings text and keep every heist", () => {
  const guide = (slug) => correctPublishedGuide(guides.find((row) => row.slug === slug));
  const heists = guide("heists-big-score-guide");
  assert.match(heists.title, /in Order/);
  assert.doesNotMatch(heists.content, /plainly revolves|^## Update|No verified gameplay frame|kraken-stg|Heist FAQs/m);
  for (const name of ["Heist Planning", "The Cartel Heist", "Child’s Play", "Power Play", "Close Surveillance", "Delivery Method", "Team Building", "VCIA Takedown"])
    assert.match(heists.content, new RegExp(`^## ${name}`, "m"));
  assert.equal((heists.content.match(/^\*Sources/gm) ?? []).length >= 8, true);
  const cast = guide("all-main-characters-explained");
  assert.match(cast.content, /Dylan Rourke/);
  assert.doesNotMatch(cast.content, /undefined|\| +\|/);
  const settings = guide("best-gta-6-settings-ps5");
  assert.match(settings.content, /Simplified Mini Games/);
  assert.doesNotMatch(settings.content, /Once the retail build is accessible/);
  const trailers = correctPublishedArticle(articles.find((row) => row.slug === "trailer-2-breakdown-analysis"));
  assert.match(trailers.title, /Every GTA 6 Trailer/);
  const online = correctPublishedArticle(articles.find((row) => row.slug === "gta-6-online-multiplayer-at-launch"));
  assert.doesNotMatch(online.excerpt, /November 19/);
  assert.doesNotMatch(online.content, /midnight session/);
  assert.doesNotMatch(correctPublishedArticle(articles.find((row) => row.slug === "gta-6-ps5-update-required-firmware-14-23")).content, /launches tomorrow/);
});
