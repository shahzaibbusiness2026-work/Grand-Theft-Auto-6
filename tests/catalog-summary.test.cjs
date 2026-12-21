const test = require("node:test");
const assert = require("node:assert/strict");
const { similarEntries, missingKeyFacts, ratingRows, standing } = require("../src/lib/catalog-summary.ts");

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

const gun = (slug, d) => ({ id: slug, slug, name: slug, category: "Shotgun", claims: [claim("Damage", `${d}/10`)] });

test("rating rows rank a weapon within its class and say best, lowest or position", () => {
  const peers = [gun("a", 9), gun("b", 7.4), gun("c", 5), gun("d", 3)];
  const row = (e) => ratingRows("weapons", e, peers)[0];
  assert.equal(standing(row(peers[0])), "Best of 4");
  assert.equal(standing(row(peers[1])), "2nd of 4");
  assert.equal(standing(row(peers[3])), "Lowest of 4");
  const tiedLow = [gun("x", 3), ...peers];
  assert.equal(standing(ratingRows("weapons", tiedLow[0], tiedLow)[0]), "Joint lowest of 5");
});

test("rating rows give no standing when too few peers are rated", () => {
  const only = [gun("solo", 6), gun("other", 5)];
  assert.equal(standing(ratingRows("weapons", only[0], only)[0]), "");
});

const { searchIndexable } = require("../src/lib/catalog-detail-availability.ts");

test("search index gate: ratings alone stay out of Google, location or price gets in", () => {
  const appear = claim("GTA VI appearance", "Listed");
  const ratingsOnly = { ...car("ratings-only", "Sports Car", [5, 5, 5, 5, 5]), claims: [appear, ...car("x", "Sports Car", [5, 5, 5, 5, 5]).claims] };
  assert.equal(searchIndexable(ratingsOnly), false);
  assert.equal(searchIndexable({ ...ratingsOnly, claims: [...ratingsOnly.claims, claim("Observed location", "Dock")] }), true);
  assert.equal(searchIndexable({ ...ratingsOnly, claims: [...ratingsOnly.claims, claim("Registration cost", "$6,550")] }), true);
  assert.equal(searchIndexable({ ...ratingsOnly, slug: "vapid-dominator-65" }), true);
  assert.equal(searchIndexable({ id: "n", slug: "n", name: "n", category: "Boat", claims: [claim("Observed location", "Dock")] }), false);
});
