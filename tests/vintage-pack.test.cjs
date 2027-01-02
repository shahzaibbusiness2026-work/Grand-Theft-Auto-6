const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("the bonus guide correction still matches the saved article", () => {
  const guide = JSON.parse(read("src/data/content-snapshot/guides.json")).find((g) => g.slug === "gta-6-ultimate-edition-bonus-locations");
  assert.ok(guide.content.includes("The Ultimate Edition also includes the Vintage Vice City Pack, which adds the '55 Vapid Stanier and extra outfits and a weapon pattern in Chapter 3."));
  assert.match(guide.content, /Yes [—–-] the Ultimate Edition includes the Vintage Vice City Pack, which is why .*?before 20 November 2026\./);
});
