const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const dir = path.join(__dirname, "../src/data/content-snapshot");
const read = (name) => JSON.parse(fs.readFileSync(path.join(dir, `${name}.json`), "utf8"));

test("the saved content holds only published pages", () => {
  for (const name of ["articles", "guides"]) {
    const rows = read(name);
    assert.ok(rows.length > 40, name);
    assert.ok(rows.every((row) => row.status === "published" && row.slug && row.content), name);
  }
});

test("the saved settings hold no private keys", () => {
  const keys = read("catalog").site_settings.map((row) => row.key);
  assert.ok(keys.every((key) => !/token|secret|webhook|password|session/i.test(key)), keys.join(", "));
});
