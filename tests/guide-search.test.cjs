const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const source = read("src/lib/guide-search.ts");

test("guide search titles and descriptions fit a search result", () => {
  for (const [, title] of source.matchAll(/title: "([^"]+)"/g)) assert.ok(title.length <= 60, `${title.length}: ${title}`);
  for (const [, text] of source.matchAll(/description: "([^"]+)"/g)) assert.ok(text.length <= 160, `${text.length}: ${text}`);
});

test("no two guides share a search title", () => {
  const titles = [...source.matchAll(/title: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(titles).size, titles.length);
});

test("every mapped guide exists", () => {
  const slugs = new Set(JSON.parse(read("src/data/content-snapshot/guides.json")).map((guide) => guide.slug));
  for (const [, slug] of source.matchAll(/^  "?([a-z0-9-]+)"?: \{/gm)) assert.ok(slugs.has(slug), slug);
});
