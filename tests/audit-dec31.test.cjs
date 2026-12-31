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
