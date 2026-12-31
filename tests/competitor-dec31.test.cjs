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
  assert.equal(blips.length, named.length);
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
