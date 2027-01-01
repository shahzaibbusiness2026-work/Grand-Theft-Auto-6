const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    }).outputText,
    filename,
  );
const { mapBlips } = require("../src/lib/map-blips.ts");
const { communityLandmarks } = require("../src/lib/community-map.ts");
const { editorialCategory } = require("../src/lib/catalog-evidence.ts");
const { CATALOG_TABS } = require("../src/lib/catalog-url-state.ts");
const { comparisonGroups } = require("../src/lib/comparison-fields.ts");
const evidence = require("../src/lib/catalog-evidence.json");

test("the main map holds every named place, so the 2,000+ in its title is true", () => {
  const named = communityLandmarks.filter((row) => row.position && row.name && !row.name.startsWith("Unnamed "));
  const blips = mapBlips(communityLandmarks);
  // Places listed building by building (the prison, hotels) share one pin.
  const pinned = blips.filter((blip) => blip.named).length;
  assert.ok(pinned <= named.length && pinned > named.length * 0.97, `${pinned} of ${named.length}`);
  assert.ok(blips.length > 2000);
});

test("every sourced weapon class lands on a tab visitors can open", () => {
  const shelves = new Set(CATALOG_TABS.weapons.flatMap((tab) => tab.categories));
  const classes = new Set(evidence.filter((e) => e.kind === "weapons" && e.field === "Weapon class").map((e) => e.value));
  for (const value of classes) assert.ok(shelves.has(editorialCategory(value)), value);
  assert.equal(editorialCategory("Magnum Revolver"), "Revolver");
  assert.equal(editorialCategory("Muscle"), "Muscle Car");
});

test("comparisons lead with ratings", () => {
  assert.equal(comparisonGroups("weapons")[0].name, "Combat performance");
  assert.equal(comparisonGroups("vehicles")[0].name, "Performance");
});

const { comparisonRows, comparisonVerdict, suggestedPairs } = require("../src/lib/comparison-scores.ts");
const pick = (id, claims, category = "Pistol") => ({
  id, slug: id, name: id, category, img: "",
  claims: Object.entries(claims).map(([field, value]) => ({ field, value, source: "https://example.com", locator: "x", reviewedAt: "2026-12-31", reviewer: "t" })),
});

test("comparison names a leader only for confirmed, different scores", () => {
  const a = pick("A", { Damage: "5.8/10 (shop rating)", Range: "7.2/10", Accuracy: "7.5/10", "Price shown": "$1,400 at a shop" });
  const b = pick("B", { Damage: "5.0/10", Accuracy: "7.5/10", "Fire mode": "Full Auto" });
  const { scores, get, specs, unconfirmed } = comparisonRows("weapons", [a, b]);
  const leader = Object.fromEntries(scores.map((row) => [row.field, row.leader]));
  assert.deepEqual(leader, { Damage: 0, Accuracy: null, Range: null });
  assert.deepEqual(comparisonVerdict([a, b], scores), ["A scores higher for damage.", "Both score the same for accuracy."]);
  assert.deepEqual(get.map((row) => row.label), ["Price"]);
  assert.deepEqual(specs.map((row) => row.field), ["Fire mode"]);
  assert.ok(unconfirmed.includes("Recoil"));
});

test("a worded value is never dropped from a score row", () => {
  const { scores, specs } = comparisonRows("weapons", [pick("A", { Damage: "High" }), pick("B", { Damage: "5.0/10" })]);
  assert.equal(scores.length, 0);
  assert.equal(specs[0].values[0], "High");
});

test("suggested pairs have different scores when the class allows it", () => {
  const list = [pick("a", { Damage: "5.5/10" }), pick("b", { Damage: "5.5/10" }), pick("c", { Damage: "4.0/10" })];
  assert.deepEqual(suggestedPairs("weapons", list, () => true)[0].map((e) => e.id), ["a", "c"]);
});

const { matchingCatalogEntries, readCatalogState } = require("../src/lib/catalog-url-state.ts");

test("catalogs open with pictured entries, and A-Z is still one choice away", () => {
  const list = [
    { id: "a", slug: "a", name: "Alpha", category: "Van", img: "", claims: [] },
    { id: "b", slug: "b", name: "Bravo", category: "Van", img: "/b.jpg", claims: [] },
  ];
  const names = (query) => matchingCatalogEntries(list, readCatalogState(new URLSearchParams(query), list, 24)).map((e) => e.name);
  assert.deepEqual(names(""), ["Bravo", "Alpha"]);
  assert.deepEqual(names("sort=az"), ["Alpha", "Bravo"]);
});
