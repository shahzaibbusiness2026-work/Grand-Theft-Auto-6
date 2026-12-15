const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) =>
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText,
    filename,
  );
const { WORLD_MEDIA, worldImageSchema } = require("../src/lib/world-media.ts");
const reviewedWorldSources = require("../src/lib/world-media-data.json");
const {
  WORLD_SECTIONS,
  WORLD_CATEGORIES,
  getWorldCategory,
} = require("../src/lib/gta-world.ts");
const {
  canonicalVehicles,
  canonicalWeapons,
} = require("../src/lib/canonical-data.ts");
const { catalogArtwork } = require("../src/lib/catalog-artwork.ts");
const { publicCatalogEntry } = require("../src/lib/catalog-evidence.ts");

test("world pages keep source evidence and serve the reviewed source image", () => {
  for (const [route, media] of Object.entries(WORLD_MEDIA)) {
    const original = reviewedWorldSources[route];
    // Source images were restored to public/ on 10 Dec 2026 by owner order:
    // world pages serve the reviewed source file itself, with its own credit.
    assert.equal(media.src, original.src);
    assert.ok(fs.existsSync(path.join(__dirname, "../public", media.src)));
    assert.match(original.sha256, /^[0-9a-f]{64}$/);
    assert.equal(media.width, original.width);
    assert.equal(media.height, original.height);
    assert.equal(media.credit, original.credit);
    assert.equal(media.sourceUrl, original.sourceUrl);
    assert.equal(new URL(media.sourceUrl).hostname, "www.rockstargames.com");
    assert.ok(media.alt.length > 30 && media.alt.length < 200);
    assert.ok(media.note.length > 20);
    if (media.kind === "trailer")
      assert.ok(
        Number.isInteger(media.seconds) &&
          media.seconds >= 0 &&
          media.seconds < 180,
      );
  }
});

test("every GTA6 hub card has a reviewed image matching its visible description", () => {
  for (const card of WORLD_SECTIONS.flatMap((section) => section.cards)) {
    const media = WORLD_MEDIA[card.href];
    assert.ok(media, card.href);
    assert.equal(card.image, media.src);
    assert.equal(card.imageAlt, media.alt);
  }
  assert.ok(WORLD_SECTIONS.flatMap((s) => s.cards).length >= 18);
});

test("birds, mammals and marine life remain distinct source-backed destinations", () => {
  assert.equal(
    new Set(WORLD_CATEGORIES.map((c) => c.slug)).size,
    WORLD_CATEGORIES.length,
  );
  for (const slug of ["birds", "mammals", "marine-life"]) {
    const category = getWorldCategory(slug);
    assert.ok(category);
    assert.ok(category.entries.length > 0);
    assert.ok(
      category.entries.every((entry) =>
        entry.sourceHref?.startsWith("https://"),
      ),
    );
    assert.ok(category.notConfirmed.length >= 3);
  }
  assert.ok(
    getWorldCategory("birds-marine-life"),
    "Existing combined URL remains available",
  );
});

test("catalogs resolve missing imagery without inventing an exact model photo or appearance evidence", () => {
  for (const [kind, rows] of [
    ["vehicles", canonicalVehicles],
    ["weapons", canonicalWeapons],
  ]) {
    for (const row of rows) {
      const entry = publicCatalogEntry(kind, row);
      const artwork = catalogArtwork(kind, entry);
      if (!artwork) continue;
      assert.ok(
        artwork.src &&
          fs.existsSync(path.join(__dirname, "../public", artwork.src)),
        entry.id,
      );
      assert.equal(artwork.src, entry.reviewedImage?.src);
    }
  }
  const original = {
    id: "unknown",
    name: "Unreviewed model",
    img: "/img/unapproved-reference.jpg",
    claims: [],
  };
  assert.equal(catalogArtwork("vehicles", original), null);
  assert.equal(catalogArtwork("weapons", original), null);
  assert.equal(
    catalogArtwork("weapons", { ...original, id: "unarmed-combat" }),
    null,
  );
  assert.deepEqual(original.claims, []);
});

test("image schema attributes the source image to its credit", () => {
  const media = WORLD_MEDIA["/gta-6-world/mammals"];
  const graph = worldImageSchema(
    media,
    "https://www.taishgaming.com/gta-6-world/mammals",
  );
  assert.equal(graph.creditText, media.credit);
  assert.equal(graph.caption, media.alt);
  assert.equal(
    graph["@id"],
    "https://www.taishgaming.com/gta-6-world/mammals#primaryimage",
  );
  assert.equal(graph.license, undefined);
  assert.equal(graph.aggregateRating, undefined);
});

test("AI-made and fan-made character images are retired to official art", () => {
  const retired = require("../src/lib/retired-public-images.json");
  const root = path.join(__dirname, "..", "public");
  const aiMade = ["char-jason.jpg", "char-lucia.jpg", "char-cal.jpg", "char-heder.jpg", "char-boobie.jpg", "trailer-lucia-call.webp", "trailer-jason-marina.webp"];
  for (const name of aiMade) {
    const source = `/img/${name}`;
    assert.ok(retired[source], `${source} has a replacement`);
    assert.equal(fs.existsSync(path.join(root, source)), false, `${source} is no longer served`);
  }
  for (const [source, destination] of Object.entries(retired)) {
    assert.ok(fs.existsSync(path.join(root, destination)), `${source} -> ${destination} exists`);
  }
});

test("ads.txt is built only from a valid AdSense client id", () => {
  const { adsTxt } = require("../src/lib/ads-txt.ts");
  assert.equal(adsTxt("ca-pub-1234567890123456"), "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n");
  assert.equal(adsTxt(undefined), null);
  assert.equal(adsTxt("pub-123"), null);
  assert.equal(adsTxt("ca-pub-12\nevil"), null);
});
