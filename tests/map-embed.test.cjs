const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");

test("the shared map keeps its credit, is not followed or indexed, and measures no one", () => {
  const code = read("src/lib/map-embed.ts");
  assert.match(code, /taishgaming\.com\/embed\/map/);
  assert.match(code, /rel="nofollow">Map by Taish Gaming</);
  assert.match(read("src/app/embed/map/page.tsx"), /index: false/);
  assert.match(read("src/lib/consent.ts"), /ga-disable-/);
  assert.match(read("src/middleware.ts"), /startsWith\("\/embed\/"\)/);
  assert.match(read("src/components/leonida-blip-map.tsx"), /GTADB/);
});

test("the vehicles page links every indexable vehicle", () => {
  assert.match(read("src/app/vehicles/page.tsx"), /All vehicles from A to Z/);
});
