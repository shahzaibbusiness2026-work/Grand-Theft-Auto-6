const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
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
const { publicLocation, asConcept } = require("../src/lib/world-evidence.ts");
const {
  readCatalogState,
  catalogStateUrl,
  catalogPageEntries,
  catalogSearchParams,
  catalogCanonicalPath,
  isCatalogVariant,
} = require("../src/lib/catalog-url-state.ts");
const { catalogSchema } = require("../src/lib/catalog-schema.ts");
const { publicCatalogEntry } = require("../src/lib/catalog-evidence.ts");
const { comparisonGroups, isCatalogStat } = require("../src/lib/comparison-fields.ts");
const {
  normalizeEditorialMarkdown,
  editorialProblems,
  articleBodyMarkdown,
  articlePublicationDates,
  hasArticleBody,
  hasGuideBody,
} = require("../src/lib/editorial-quality.ts");
const entries = Array.from({ length: 60 }, (_, i) => ({
  id: "entry-" + i,
  slug: "entry-" + i,
  name: "Entry " + i,
  category: i % 2 ? "Boat" : "Car",
  claims: [],
  img: "/img/hero-dark.jpg",
}));

test("the public catalog requires reviewed appearance evidence; image-pending entries are listed text-only", async () => {
  const catalogModule = { exports: {} };
  const filename = require("node:path").join(__dirname, "../src/lib/services/evidence-catalog.ts");
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const row = (slug, name, img = "") => ({ id: slug, slug, name, klass: "Test", img });
  const vehicle = { ...row("mammoth-dodo-seaplane", "Mammoth Dodo"), id: "seaplane-dodo" };
  const weapon = row("m4-carbine", "Duke 556");
  const unsupportedDuplicate = row("duke-556", "Duplicate Duke 556");
  const legacyVehicle = row("old-model-with-cms-image", "Old model", "/img/legacy-car.jpg");
  const rumor = row("unconfirmed-rumor-only", "Unofficial weapon");
  const corrected = row("adb-pd-90", "ADB PD-90");
  const imagePendingVehicle = row("90-annis-venturas-blvd-elegy", "’90 Annis Venturas BLVD Elegy");
  const imagePendingWeapon = row("goodwin-lmg-6", "Goodwin LMG 6");
  assert.ok(publicCatalogEntry("vehicles", imagePendingVehicle).claims.some((claim) => claim.field === "GTA VI appearance"));
  assert.ok(publicCatalogEntry("weapons", imagePendingWeapon).claims.some((claim) => claim.field === "GTA VI appearance"));
  new Function("require", "module", "exports", outputText)((name) => {
    if (name === "react") return { cache: (fn) => fn };
    if (name === "./catalog") return {
      getMergedVehicles: async () => [legacyVehicle, vehicle, imagePendingVehicle],
      getMergedWeapons: async () => [rumor, weapon, unsupportedDuplicate, row("adb-pd-80", "ADB PD-80"), corrected, imagePendingWeapon],
    };
    if (name.startsWith("@/lib/")) return require(`../src/lib/${name.slice(6)}.ts`);
    throw new Error(`Unexpected import ${name}`);
  }, catalogModule, catalogModule.exports);
  const { getEvidenceCatalog } = catalogModule.exports;
  const vehicles = await getEvidenceCatalog("vehicles");
  assert.deepEqual(vehicles.map((entry) => entry.slug), [vehicle.slug, imagePendingVehicle.slug]);
  assert.equal(vehicles[1].reviewedImage, undefined);
  const weapons = await getEvidenceCatalog("weapons");
  assert.ok(weapons.some((entry) => entry.slug === "duke-556" && entry.id === weapon.id));
  assert.ok(weapons.some((entry) => entry.slug === imagePendingWeapon.slug));
  assert.ok(!weapons.some((entry) => entry.slug === rumor.slug));
  assert.equal(weapons.filter((entry) => entry.slug === "duke-556").length, 1);
});

test("the catalog uses the sourced vehicle name for a CMS row and excludes legacy estimates", () => {
  const record = {
    id: "remote-record-id",
    slug: "grotti-furia",
    name: "Grotti Furia",
    klass: "Super",
    img: "",
    notes: "Estimated top speed is 198 mph.",
    topSpeed: 198,
  };
  const entry = publicCatalogEntry("vehicles", record);
  assert.equal(entry.id, record.id);
  assert.equal(entry.slug, record.slug);
  assert.equal(entry.name, "Piccia Furia");
  assert.equal(entry.category, "Super Car");
  assert.equal(entry.notes, undefined);
  assert.equal(entry.topSpeed, undefined);
  assert.equal(entry.claims.find((claim) => claim.field === "Official name")?.value, "Piccia Furia");
});

test("a researched weapon name can supersede its provisional label while retaining its route", () => {
  const entry = publicCatalogEntry("weapons", {
    id: "m4-carbine",
    slug: "duke-556",
    name: "Duke Arms Carbine",
    klass: "Assault Rifle",
  });
  assert.equal(entry.slug, "duke-556");
  assert.equal(entry.name, "Duke 556");
  assert.ok(entry.claims.some((claim) => claim.field === "GTA VI appearance"));
});

test("the comparison distinguishes menu speed and acceleration ratings from physical measurements", () => {
  const performance = comparisonGroups("vehicles").find((group) => group.name === "Performance");
  for (const field of ["Speed rating", "Top speed", "Acceleration rating", "Asphalt handling rating", "Strength rating"]) {
    assert.ok(performance.fields.includes(field), field);
    assert.equal(isCatalogStat("vehicles", field), true, field);
  }
  assert.equal(isCatalogStat("weapons", "Accuracy"), true);
  assert.equal(isCatalogStat("weapons", "Price shown"), false);
});

test("a legacy Outlaw row resolves to the canonical vehicle route and identity", () => {
  const entry = publicCatalogEntry("vehicles", {
    id: "nagasaki-outlaw",
    slug: "nagasaki-outlaw",
    name: "Nagasaki Outlaw",
    klass: "Off-Road",
  });
  assert.equal(entry.slug, "mer-can-outlaw");
  assert.equal(entry.name, "Mer-Can Outlaw");
  assert.ok(entry.claims.some((claim) => claim.field === "GTA VI appearance"));
});

test("draft location confidence cannot publish unsupported mechanics or spawn associations", () => {
  const draft = {
    name: "Example shop",
    confidence: "CONFIRMED",
    source: "Trailer",
    verified: true,
    desc: "Passive income and guaranteed weapon spawns",
    hours: "08:00-23:00",
    threatLevel: "High",
    relatedWeapons: ["rifle"],
    relatedVehicles: ["car"],
  };
  const safe = publicLocation(draft);
  assert.equal(safe.confidence, "SPECULATION");
  assert.equal(safe.verified, false);
  assert.equal(safe.hours, "Unknown");
  assert.equal(safe.threatLevel, "Unknown");
  assert.deepEqual(safe.relatedWeapons, []);
  assert.deepEqual(safe.relatedVehicles, []);
  assert.doesNotMatch(safe.desc, /Passive income|guaranteed/);
  assert.equal(draft.verified, true);
  assert.equal(draft.hours, "08:00-23:00");
  assert.equal(
    asConcept({ confidence: "OFFICIAL", source: "broad homepage" }).confidence,
    "SPECULATION",
  );
});
test("public catalog URL round-trips filters and cumulative page without exposing collections", () => {
  const state = { q: "Entry", category: "Boat", tab: "", sort: "reverse", page: 2, from: 1 };
  const url = catalogStateUrl(
    new URL(
      "https://www.taishgaming.com/vehicles?ids=entry-1&saved=1&recent=1",
    ),
    state,
  );
  assert.deepEqual(readCatalogState(url.searchParams, entries, 24), state);
  assert.equal(url.searchParams.get("ids"), "entry-1");
  assert.equal(url.searchParams.has("saved"), false);
  assert.equal(url.searchParams.has("recent"), false);
  const reset = catalogStateUrl(url, {
    q: "",
    category: "",
    sort: "name",
    page: 1,
  });
  assert.equal(reset.search, "?ids=entry-1");
});
test("tampered catalog filters and unbounded pagination are normalized", () => {
  const state = readCatalogState(
    new URLSearchParams({
      q: "x".repeat(999),
      category: "invented",
      sort: "recent",
      page: "999999",
    }),
    entries,
    24,
  );
  assert.equal(state.q.length, 120);
  assert.equal(state.category, "");
  assert.equal(state.sort, "name");
  assert.equal(state.page, 1);
  for (const page of ["NaN", "Infinity", "0", "-1", "1.5", "2abc", "0x2"]) {
    assert.equal(
      readCatalogState(new URLSearchParams({ page }), entries, 24).page,
      1,
    );
  }
});
test("numbered pages are distinct, while Show more can share the expanded range", () => {
  const first = readCatalogState(new URLSearchParams(), entries, 24);
  const next = readCatalogState(new URLSearchParams("page=2"), entries, 24);
  const last = readCatalogState(new URLSearchParams("page=99999"), entries, 24);
  const names = (state) => catalogPageEntries(entries, state, 24).map((e) => e.name);
  assert.deepEqual([first.page, next.page, last.page], [1, 2, 3]);
  assert.deepEqual([names(first).length, names(next).length, names(last).length], [24, 24, 12]);
  assert.equal(new Set([...names(first), ...names(next), ...names(last)]).size, 60);
  const expanded = readCatalogState(new URLSearchParams("page=2&from=1"), entries, 24);
  assert.deepEqual(names(expanded), [...names(first), ...names(next)]);
  assert.equal(readCatalogState(new URLSearchParams("page=2&from=3"), entries, 24).from, undefined);
});

test("clean pagination canonicals exclude filters, selections and expanded ranges", () => {
  const plain = catalogSearchParams({ page: ["2", "3"], utm_source: "test" });
  assert.equal(catalogCanonicalPath("vehicles", plain, entries), "/vehicles?page=2");
  assert.equal(isCatalogVariant(plain), false);
  for (const query of ["q=Entry&page=2", "category=Boat", "sort=reverse", "ids=entry-1", "page=2&from=1"]) {
    const params = new URLSearchParams(query);
    assert.equal(isCatalogVariant(params), true, query);
    assert.equal(catalogCanonicalPath("weapons", params, entries), "/weapons");
  }
  const filtered = readCatalogState(new URLSearchParams("category=Boat&sort=reverse&page=2"), entries, 24);
  assert.equal(catalogPageEntries(entries, filtered, 24).length, 6);
  assert.ok(catalogPageEntries(entries, filtered, 24).every((entry) => entry.category === "Boat"));
});
test("entity graph has stable page/entity/breadcrumb references and no fabricated offers or ratings", () => {
  const graph = catalogSchema(
    entries[0],
    "vehicles",
    "https://www.taishgaming.com",
  )["@graph"];
  const ids = new Set(graph.map((x) => x["@id"]));
  assert.equal(graph[0].mainEntity["@id"], graph[1]["@id"]);
  assert.ok(ids.has(graph[0].breadcrumb["@id"]));
  assert.equal(
    graph[2].itemListElement[2].item,
    "https://www.taishgaming.com/vehicles/entry-0",
  );
  assert.doesNotMatch(
    JSON.stringify(graph),
    /Product|Offer|aggregateRating|reviewRating|priceCurrency/,
  );
});
test("both imported trailer heading patterns are repaired while valid links remain unchanged", () => {
  for (const label of ["Launch Trailer", "Trailer 2"]) {
    const broken = `## What Did [${label}](https://www.youtube.com/watch?v=example-ID Reveal?`;
    const repaired = normalizeEditorialMarkdown(broken);
    assert.match(repaired, /example-ID\) Reveal/);
    assert.deepEqual(editorialProblems(repaired), []);
    assert.equal(normalizeEditorialMarkdown(repaired), repaired);
  }
  assert.equal(
    normalizeEditorialMarkdown("[Link](https://example.com/path)"),
    "[Link](https://example.com/path)",
  );
});
test("publish dates preserve timezone information and discard a pre-publication edit", () => {
  const published = "2026-11-19T05:00:00+05:00";
  assert.deepEqual(articlePublicationDates(published, "2026-11-18T23:00:00Z"), {
    published,
    modified: undefined,
  });
  assert.deepEqual(articlePublicationDates(published, "2026-11-19T01:00:00Z"), {
    published,
    modified: "2026-11-19T01:00:00Z",
  });
  assert.deepEqual(articlePublicationDates("invalid", "2026-11-19T01:00:00Z"), {
    published: undefined,
    modified: undefined,
  });
});
test("the actual Markdown renderer emits semantic table cells and escapes raw HTML", async () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const Markdown = (await import("react-markdown")).default;
  const gfm = (await import("remark-gfm")).default;
  const html = renderToStaticMarkup(
    React.createElement(
      Markdown,
      { remarkPlugins: [gfm] },
      "| Platform | Status |\n| --- | --- |\n| Xbox Series X\\|S | Listed |\n\n<script>alert(1)</script>",
    ),
  );
  assert.match(html, /<table>/);
  assert.match(html, /<th>Platform<\/th>/);
  assert.match(html, /<td>Xbox Series X\|S<\/td>/);
  assert.doesNotMatch(html, /<script>/);
});

test("imported article titles render once while body sections stay navigable", async () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const Markdown = (await import("react-markdown")).default;
  const { extractHeadings } = require("../src/lib/toc.ts");
  const title = "How Money Works in GTA 6: Robberies, Fences & the Criminal Economy";
  for (const heading of [`# ${title}`, `${title}\n===`]) {
    const body = articleBodyMarkdown(
      `${heading}\n\nIntroduction.\n\n# Robberies\n\n## Fences\n\nKeep the source links.`,
      title,
    );
    const html = renderToStaticMarkup(React.createElement(Markdown, null, body));
    assert.doesNotMatch(html, /<h1|How Money Works/);
    assert.match(html, /<h2>Robberies<\/h2>/);
    assert.match(html, /<h2>Fences<\/h2>/);
    assert.deepEqual(extractHeadings(body).map((h) => h.id), ["robberies", "fences"]);
    assert.match(html, /Introduction/);
    assert.match(html, /Keep the source links/);
  }
});

test("article heading normalization preserves fenced and indented code examples", () => {
  const code = "````markdown\n# Literal title\n```\n# Still code\n````\n\n    # Indented example\n\n  # Real section";
  const body = articleBodyMarkdown(code, "Different page title");
  assert.equal(body, code.replace("  # Real section", "  ## Real section"));
  assert.equal(articleBodyMarkdown("# A different title\n\nText", "Page title"), "## A different title\n\nText");
  const { extractHeadings } = require("../src/lib/toc.ts");
  const setext = articleBodyMarkdown("Other section\n===\n\n## Other section", "Page title");
  assert.deepEqual(extractHeadings(setext).map((heading) => heading.id), ["other-section", "other-section-2"]);
});

test("published stories and guides need useful text beyond a placeholder or summary", () => {
  const title = "GTA 6 Map Guide";
  const excerpt = "Explore the Leonida regions.";
  for (const content of ["", "Coming soon.", "# GTA 6 Map Guide\n\nTBD", "**Explore the Leonida regions.**", "<!-- unpublished -->\n\n![Cover](/img/map.jpg)", "https://www.rockstargames.com/VI"]) {
    assert.equal(hasArticleBody({ content, title, excerpt }), false, content);
    assert.equal(hasGuideBody({ content, title, description: excerpt }), false, content);
  }
  const content = "## Where is Vice City?\n\nVice City is one of Rockstar’s six featured destinations in Leonida.";
  assert.equal(hasArticleBody({ content, title, excerpt }), true);
  assert.equal(hasGuideBody({ content, title, description: excerpt }), true);
});

test("catalog list entries drop evidence text but keep what cards and tabs need", () => {
  const { catalogListEntry } = require("../src/lib/catalog-list-entry.ts");
  const { indexReady } = require("../src/lib/catalog-detail-availability.ts");
  const { statClaimValue } = require("../src/lib/catalog-url-state.ts");
  for (const [kind, stat, klass] of [["vehicles", "Speed rating", "Sports Car"], ["weapons", "Damage", "Pistol"]]) {
    const claim = { kind, id: "x", field: stat, value: "7.5/10", source: "https://example.com", locator: "l", reviewedAt: "2026-12-01", reviewer: "r" };
    const entry = { id: "x", slug: "x", name: "X", category: klass, img: "", claims: [claim] };
    const slim = catalogListEntry(kind, entry);
    assert.deepEqual(slim.claims, []);
    assert.equal(indexReady(slim), indexReady(entry));
    assert.equal(statClaimValue(slim, stat), 7.5);
    // An entry without its own page keeps its evidence on the listing card.
    assert.equal(catalogListEntry(kind, entry, true).claims.length, indexReady(entry) ? 0 : 1);
  }
});

test("the review-scores article shows the corrected Metascore until the CMS row is edited", () => {
  const { correctPublishedArticle } = require("../src/lib/published-editorial-corrections.ts");
  const slug = "gta-6-review-scores-metacritic-99";
  const row = {
    slug,
    title: "GTA 6 Review Scores: 99 on Metacritic",
    content: "a **99 on Metacritic from 165 critic reviews — with 100% of them positive**",
    updated_at: "2026-12-10T11:05:36.083176+00:00",
  };
  const live = correctPublishedArticle(row);
  assert.match(live.title, /98/);
  assert.match(live.content, /\*\*98 on Metacritic\*\*/);
  assert.doesNotMatch(live.content, /6\.2 out of 10|127,152/);
  const edited = { ...row, updated_at: "2027-01-05T00:00:00.000Z" };
  assert.equal(correctPublishedArticle(edited).title, row.title);
});

test("character names link once, outside headings, tables and existing links", () => {
  const { linkCharacterNames } = require("../src/lib/character-links.ts");
  const out = linkCharacterNames("## Lori Heder\n| Lori Heder | x |\n[Lori Heder](/x) and Lori Heder, then Lori Heder.");
  assert.equal(out, "## Lori Heder\n| Lori Heder | x |\n[Lori Heder](/x) and [Lori Heder](/characters/lori-heder), then Lori Heder.");
  assert.equal(linkCharacterNames(out), out);
});

test("no published news text still states the old Metascore as current", () => {
  const { SCORE_CORRECTIONS } = require("../src/lib/published-score-corrections.ts");
  const { correctPublishedArticle } = require("../src/lib/published-editorial-corrections.ts");
  const slug = "gta-6-album-billboard-200-number-1";
  const [[from, to]] = SCORE_CORRECTIONS[slug];
  const fixed = correctPublishedArticle({ slug, title: "t", excerpt: "e", content: `Intro. ${from}.` });
  assert.ok(fixed.content.includes(to));
});

test("merged pages redirect once and are not listed in the sitemap source", async () => {
  const merged = require("../src/lib/merged-pages.json");
  const retired = require("../src/lib/retired-news.json");
  const sources = new Set([...Object.keys(merged), ...Object.keys(retired).map((slug) => `/news/${slug}`)]);
  const { default: config } = await import("../next.config.mjs");
  for (const { source, destination } of await config.redirects())
    assert.ok(!sources.has(destination.split("?")[0]), `${source} -> ${destination} would redirect twice`);
  const sitemap = fs.readFileSync("src/app/sitemap.ts", "utf8");
  for (const source of Object.keys(merged)) assert.ok(!sitemap.includes(`"${source}"`), source);
});

test("topic clusters give every page the same number of links and skip merged pages", () => {
  const clusters = require("../src/lib/topic-clusters.json");
  const merged = require("../src/lib/merged-pages.json");
  const retired = require("../src/lib/retired-news.json");
  const { readNext, linkTopicPhrases } = require("../src/lib/internal-links.ts");
  const paths = clusters.flatMap(({ pages }) => pages.map(([href]) => href));
  assert.equal(new Set(paths).size, paths.length, "a page belongs to one topic");
  const inbound = new Map();
  for (const path of paths) {
    assert.ok(!Object.hasOwn(merged, path) && !Object.hasOwn(retired, path.replace("/news/", "")), path);
    for (const { href, label } of readNext(path).links) {
      assert.notEqual(href, path);
      assert.ok(label.length <= 60, label);
      inbound.set(href, (inbound.get(href) || 0) + 1);
    }
  }
  for (const path of paths) assert.equal(inbound.get(path), 4, path);
  const text = "Intro.\n## Snap Gun\nUse the Snap Gun, then the Snap Gun.";
  assert.equal(linkTopicPhrases(text, "/x"), "Intro.\n## Snap Gun\nUse the [Snap Gun](/news/gta-6-yasmani-jewelry-jobs-safe-codes), then the Snap Gun.");
  assert.equal(linkTopicPhrases(text, "/news/gta-6-yasmani-jewelry-jobs-safe-codes"), text);
});
