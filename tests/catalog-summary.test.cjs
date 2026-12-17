const test = require("node:test");
const assert = require("node:assert/strict");
const { similarEntries, missingKeyFacts } = require("../src/lib/catalog-summary.ts");

const claim = (field, value) => ({ field, value, source: "https://example.com", locator: "x", reviewedAt: "2026-12-01", reviewer: "t" });
const car = (slug, category, [s, a, h, o, st], extra = []) => ({
  id: slug, slug, name: slug, category,
  claims: [
    claim("Speed rating", `${s}/10`), claim("Acceleration rating", `${a}/10`),
    claim("Asphalt handling rating", `${h}/10`), claim("Off-road handling rating", `${o}/10`),
    claim("Strength rating", `${st}/10`), ...extra,
  ],
});

test("similar entries come from the same category, closest ratings first", () => {
  const me = car("me", "Sports Car", [6, 7, 5, 4, 3]);
  const peers = [me,
    car("near", "Sports Car", [6, 7, 5, 4, 3.2]),
    car("far", "Sports Car", [2, 2, 2, 2, 2]),
    car("other-class", "SUV", [6, 7, 5, 4, 3]),
  ];
  const result = similarEntries("vehicles", me, peers).map((s) => s.entry.slug);
  assert.deepEqual(result, ["near", "far"]);
});

test("entries without ratings get no suggestions, never a guess", () => {
  const bare = { id: "b", slug: "b", name: "b", category: "Boat", claims: [claim("Observed location", "Dock")] };
  assert.deepEqual(similarEntries("vehicles", bare, [bare, car("x", "Boat", [5, 5, 5, 5, 5])]), []);
});

test("missing key facts names only what has no reviewed claim", () => {
  const priced = car("p", "Sports Car", [6, 7, 5, 4, 3], [claim("Registration cost", "$1,600")]);
  assert.deepEqual(missingKeyFacts("vehicles", priced), ["where to find it or how to get it"]);
});
