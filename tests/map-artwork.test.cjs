const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => module._compile(
  ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText, filename,
);

const root = path.resolve(__dirname, "..");

test("our own map ships every tile it lists and credits where its shapes come from", () => {
  const tileset = require(path.join(root, "src/lib/leonida-map-tiles.json"));
  const folder = path.join(root, "public", tileset.directory);
  const source = require(path.join(folder, "source.json"));
  assert.match(source.basedOn, /GTADB.*CC BY 4\.0/);
  assert.match(source.gameMapCopyright, /Rockstar Games/);
  assert.ok(fs.existsSync(path.join(folder, "LICENSE-DATA.txt")));
  const layers = new Set(["deep", "shal", "land", "sand", "green", "gdk", "glt", "bld", "roof", "rail", "road", "run", "hwy"]);
  for (const [level, names] of Object.entries(tileset.levels)) {
    assert.deepEqual(fs.readdirSync(path.join(folder, level)).map((file) => file.replace(".json", "")).sort(), [...names].sort());
    for (const name of names.slice(0, 12)) {
      const tile = JSON.parse(fs.readFileSync(path.join(folder, level, `${name}.json`), "utf8"));
      for (const [layer, shape] of Object.entries(tile)) {
        assert.ok(layers.has(layer), layer);
        assert.match(shape, /^M[-\d]/);
      }
    }
  }
  assert.ok(!fs.existsSync(path.join(root, "public/maps/gtadb-official-day")), "picture tiles blur when stretched");
});

test("the realistic view ships every file it asks for", () => {
  const levels = require(path.join(root, "src/lib/leonida-satellite-levels.json"));
  const folder = path.join(root, "public/maps/taish-leonida-v3/satellite");
  for (const [level, names] of Object.entries(levels)) {
    const files = fs.readdirSync(path.join(folder, level)).map((file) => file.replace(/\.\w+$/, "")).sort();
    assert.deepEqual(files, [...names].sort());
  }
  for (const name of ["base", "macro", "trees", "forest", "scrub", "field", "sand", "town", "road", "roof", "tile", "sea"])
    assert.ok(fs.existsSync(path.join(folder, `${name}.webp`)), name);
});

test("vehicles, weapons and collectibles on the map match the site's current pages", async () => {
  const { buildMapItems } = await import("../scripts/leonida-map/link-items.mjs");
  const { items, stores } = buildMapItems();
  assert.deepEqual(require(path.join(root, "src/lib/map-items.json")), JSON.parse(JSON.stringify({ items, stores })), "run: node scripts/leonida-map/link-items.mjs");
  assert.ok(items.length > 90 && items.every((item) => item.note && item.href && item.at));
  assert.ok(items.filter((item) => /^Lake |(Bight|Swamp|Creek|Reservoir|Bay)$/.test(item.at)).every((item) => !item.exact), "a lake or bay is not an exact spot");
  const { itemBlips, mapItemHref, findItemPin } = require("../src/lib/map-items.ts");
  const blips = itemBlips();
  assert.equal(new Set(blips.map((blip) => blip.id)).size, blips.length);
  assert.match(mapItemHref(items.find((item) => item.kind === "vehicle").href), /^\/map\?item=item-vehicles-/);
  assert.ok(blips.some((blip) => blip.id === findItemPin("item-14-vehicles-buzzard")), "links from before 1 January still open their pin");
  assert.equal(findItemPin(blips[5].id), blips[5].id);
  const { mapView } = require("../src/lib/map-explorer.ts");
  assert.equal(mapView({ item: blips[0].id }), "full");
});

test("map labels sit on the map and use only names from the landmark data", () => {
  const labels = require(path.join(root, "src/lib/leonida-map-labels.json"));
  const areas = new Set(require(path.join(root, "src/lib/community-map-data.json")).flatMap((row) => row.area.split(",").map((part) => part.trim())));
  assert.ok(labels.length > 100);
  for (const [name, x, y, rank] of labels) {
    assert.ok(areas.has(name), name);
    assert.ok(x > 0 && x < 1400 && y > 0 && y < 1400 && rank >= 0 && rank <= 3, name);
  }
});

test("the explorer only pins positions supplied by the selected community snapshot", () => {
  const { explorerPlaces, findExplorerPlace, searchExplorerPlaces } = require("../src/lib/map-explorer.ts");
  const rows = require("../src/lib/community-map-data.json");
  const places = explorerPlaces(rows);
  const byId = new Map(rows.map((row) => [row.id, row]));
  assert.ok(places.length > 500);
  for (const place of places) {
    const row = byId.get(place.record);
    assert.equal(place.x, row.position.left * 14);
    assert.equal(place.y, row.position.top * 14);
  }
  assert.equal(findExplorerPlace(places, "vice-city")?.record, "gtadb-L441");
  // Post-launch GTADB data names Permit Keys, so the old slug now resolves to its record.
  assert.equal(findExplorerPlace(places, "permit keys")?.record, "gtadb-L3439");
  assert.ok(searchExplorerPlaces(places, "Leonida Keys").some(({ id }) => id === "leonida-keys"));
  const removed = explorerPlaces(rows.filter((row) => row.id !== "gtadb-L441"));
  assert.equal(findExplorerPlace(removed, "vice-city"), undefined);
});

test("Jason's safehouse is searchable with a single pin and a reviewed preview", () => {
  const { explorerPlaces, findExplorerPlace, searchExplorerPlaces } = require("../src/lib/map-explorer.ts");
  const { explorerLocationSymbol } = require("../src/lib/map-icons.ts");
  const rows = require("../src/lib/community-map-data.json");
  const places = explorerPlaces(rows);
  const house = findExplorerPlace(places, "jasons-house");
  assert.equal(house?.area, "Key Lento, Leonida Keys");
  assert.equal(findExplorerPlace(places, "gtadb-L266"), house);
  for (const term of ["Jason house", "Jason’s House", "Leonida Keys Safehouse"]) {
    assert.equal(searchExplorerPlaces(places, term)[0], house);
  }
  assert.equal(places.filter(({ record }) => record === "gtadb-L266").length, 1);
  assert.equal(explorerLocationSymbol(house.name, house.types).id, "safehouse");
  assert.match(house.preview.pinLabel, /Approximate community pin/);
  assert.equal(house.preview.posterGrid, "K6 (Key Lento)");
  assert.match(house.preview.screenshots.href, /rockstargames\.com\/VI\/trailer-2$/);
  assert.equal(findExplorerPlace(places, "ambrosia").record, "gtadb-L399");
  assert.match(findExplorerPlace(places, "southwind").preview.directions, /Route 1A/);
});

test("old map links stay on-site and zoom retains its anchor", () => {
  const { mapView, mapFit, zoomAt, MAP_MAX_ZOOM } = require("../src/lib/map-explorer.ts");
  assert.equal(mapView({}), "full");
  assert.equal(mapView({ view: "community" }), "planner");
  assert.equal(mapView({ view: "search" }), "explore");
  assert.equal(mapView({ style: "official" }), "explore");
  assert.equal(mapView({ place: "permit-keys" }), "explore");
  assert.equal(mapView({ poi: "gtadb-L441" }), "planner");
  assert.equal(mapView({ edition: "legacy" }), "planner");
  const camera = mapFit({ width: 390, height: 520 });
  const anchor = { x: 170, y: 230 };
  const zoomed = zoomAt(camera, 99, anchor, camera.zoom);
  assert.equal(zoomed.zoom, MAP_MAX_ZOOM);
  assert.ok(Math.abs((anchor.x - zoomed.x) / zoomed.zoom - (anchor.x - camera.x) / camera.zoom) < 1e-6);
});

test("Vice City opens a focused street view with distinct icons and source-aligned pins", () => {
  const { mapView, mapFit, explorerPlaces, searchExplorerPlaces, explorerPins } = require("../src/lib/map-explorer.ts");
  const { viceCityExplorerPlaces } = require("../src/lib/vice-city-map.ts");
  const { explorerLocationSymbol } = require("../src/lib/map-icons.ts");
  const rows = require("../src/lib/community-map-data.json");
  const allPlaces = explorerPlaces(rows);
  const viceCityPlaces = viceCityExplorerPlaces(allPlaces);
  const featured = viceCityPlaces.filter((place) => place.preview);
  assert.equal(mapView({ view: "vice-city", place: "ocean-beach" }), "vice-city");
  assert.equal(viceCityPlaces.length, new Set(viceCityPlaces.map(({ id }) => id)).size);
  assert.equal(featured.length, 9);
  assert.ok(featured.every(({ preview }) => preview.imageAlt && preview.guide.href && preview.directions && preview.posterGrid));
  const port = featured.find(({ id }) => id === "vc-port");
  assert.equal(port.record, "gtadb-L692");
  assert.equal(port.preview.posterGrid, "H8");
  const positions = new Map(allPlaces.map((place) => [place.record, place]));
  for (const place of viceCityPlaces) {
    assert.deepEqual([place.x, place.y], [positions.get(place.record).x, positions.get(place.record).y]);
  }
  assert.ok(searchExplorerPlaces(viceCityPlaces, "Burger Shot").some(({ id }) => id === "ocean-beach"));
  assert.equal(searchExplorerPlaces(viceCityPlaces, "Marbelle")[0].name, "Marbelle Hotel");
  assert.ok(searchExplorerPlaces(viceCityPlaces, "Marbelle").some(({ id }) => id === "crosstown"));
  for (const [id, symbol] of [["vcia", "airport"], ["ocean-beach", "beach"], ["vc-port", "marina"], ["starfish-island", "island"]]) {
    const place = featured.find((place) => place.id === id);
    assert.equal(explorerLocationSymbol(place.name, place.types).id, symbol);
  }
  assert.equal(explorerLocationSymbol("Downtown Metro Station", ["enterable"]).id, "metro");
  for (const [types, id] of [[["#paynspray"], "paynspray"], [["#bank"], "bank"], [["#fence"], "fence"], [["fence"], "poi"], [["#convenience"], "convenience"], [["#garage"], "garage"], [["#guns", "retail"], "guns"]]) {
    assert.equal(explorerLocationSymbol("Test", types).id, id);
  }
  const rendered0 = explorerPins(allPlaces, mapFit({ width: 1024, height: 650 }), { width: 1024, height: 650 });
  const firstLandmark = rendered0.find((place) => place.id.startsWith("gtadb-"));
  assert.ok(firstLandmark.types.some((type) => type.startsWith("#")));
  const size = { width: 1024, height: 650 };
  const cityView = mapFit(size, "vice-city");
  assert.ok(cityView.zoom > mapFit(size).zoom * 2);
  const rendered = explorerPins([...featured, { ...featured[0], id: "duplicate" }], cityView, size);
  assert.ok(rendered.some(({ id }) => id === "vcia"));
  assert.ok(!rendered.some(({ id }) => id === "duplicate"));
});

test("the full map shows coloured blips for in-game services without overlaps", () => {
  const { mapBlips, placePins, visibleBlips, BLIP_GROUPS } = require("../src/lib/map-blips.ts");
  const { communityLandmarks } = require("../src/lib/community-map.ts");
  const blips = mapBlips(communityLandmarks);
  assert.ok(blips.length > 400);
  const groups = new Set(blips.map((blip) => blip.group.id));
  for (const id of ["weapons", "vehicles", "money", "safehouses", "food", "shops", "travel"]) assert.ok(groups.has(id), id);
  assert.ok(blips.find((blip) => blip.name === "Jason's House")?.group.id === "safehouses");
  assert.equal(new Set(BLIP_GROUPS.map((group) => group.color)).size, BLIP_GROUPS.length);
  const view = { x: -1000, y: -1200, zoom: 2 };
  const size = { width: 1200, height: 800 };
  const places = placePins(blips, 28);
  const shown = visibleBlips(blips, places, view, size, 0);
  for (let i = 0; i < shown.length; i++)
    for (let j = i + 1; j < shown.length; j++) {
      const a = shown[i], b = shown[j];
      assert.ok(Math.hypot((a.x - b.x) * view.zoom, (a.y - b.y) * view.zoom) > 27);
    }
  // Dragging must not reshuffle: what both frames can see is the same in both.
  const dragged = { ...view, x: view.x - 173, y: view.y + 91 };
  const both = (blip) => [view, dragged].every((v) => v.x + blip.x * v.zoom >= 0 && v.x + blip.x * v.zoom <= size.width && v.y + blip.y * v.zoom >= 0 && v.y + blip.y * v.zoom <= size.height);
  const ids = (list) => list.filter(both).map(({ id }) => id);
  assert.ok(ids(shown).length > 20);
  assert.deepEqual(ids(visibleBlips(blips, places, dragged, size, 0)), ids(shown));
  // Zooming in only adds pins, and at full zoom every pin is there with room to tap it.
  assert.equal(places.size, blips.length);
  assert.ok(Math.max(...[...places.values()].map(({ zoom }) => zoom)) < 64);
});

test("the closest services are real pins, measured in metres and never the place itself", () => {
  const { mapBlips, nearestServices } = require("../src/lib/map-blips.ts");
  const blips = mapBlips(require("../src/lib/community-map-data.json"));
  const store = blips.find((blip) => blip.subcategory === "guns");
  const near = nearestServices(store, blips);
  assert.deepEqual(near.map(({ label }) => label), ["Gun store", "Mod shop", "Clothes", "Gas station"]);
  for (const { blip, metres } of near) {
    assert.notEqual(blip.id, store.id);
    assert.ok(Math.abs(metres - Math.hypot(blip.x - store.x, blip.y - store.y) * (32768 / 1400)) <= 5.01);
  }
});

test("the map keeps what stands in the water and marks streets in the satellite view", () => {
  const live = (key) => JSON.parse(fs.readFileSync(`public/maps/taish-leonida-v3/satellite/live/${key}.json`, "utf8"));
  // The oil platform at Crude Islands and the marina and ships off Vice City.
  for (const key of ["7-13", "17-16"]) assert.ok(live(key).pi?.length > 200, `no piers in ${key}`);
  assert.ok(live("17-16").b5?.length > 200, "cargo ships");
  const painter = fs.readFileSync("src/lib/leonida-satellite.ts", "utf8");
  assert.match(painter, /layer\("pi"/);
  assert.match(fs.readFileSync("src/components/leonida-vector-map.tsx", "utf8"), /if \(!neon \|\| scale <= LIVE_FROM\)/);
});
