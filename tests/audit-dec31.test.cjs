const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("the tools page lists no tool that is still waiting for data", () => {
  const list = read("src/lib/tools-data.ts").split("export const ALL_TOOLS")[1];
  assert.doesNotMatch(list, /status: "postlaunch"/);
});

test("the cookie default is set before Google Analytics starts", () => {
  const script = read("src/lib/consent.ts");
  assert.ok(script.indexOf("'consent', 'default'") < script.indexOf("gtag('config'"));
});

test("the shortened Fresh Evidence guide still matches the CMS text it replaces", () => {
  const source = read("src/lib/published-long-guide-revisions.ts");
  const guide = JSON.parse(read("src/data/content-snapshot/guides.json")).find((row) => row.slug === "gta-6-fresh-evidence-mission-guide");
  assert.ok(source.includes(JSON.stringify(guide.title)));
  assert.ok(guide.content.includes(source.match(/marker: "([^"]+)"/)[1]));
});
