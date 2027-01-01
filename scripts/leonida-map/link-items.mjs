// Puts the site's vehicles, weapons and collectibles on the map.
// A pin is made only when the sourced text names a place or street that the
// landmark data has a position for. Text that names just a town makes no pin.
// Run: node scripts/leonida-map/link-items.mjs   (tests fail if the file is out of date)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const OUT = "src/lib/map-items.json";

const plain = (text) =>
  text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[’'"“”.?#]/g, "").replace(/&/g, " and ")
    .replace(/\bavenue\b/g, "ave").replace(/\bstreet\b/g, "st").replace(/\bdrive\b/g, "dr").replace(/\broad\b/g, "rd")
    .replace(/\bboulevard\b/g, "blvd").replace(/\bhighway\b/g, "hwy").replace(/\bcourt\b/g, "ct").replace(/\bcircle\b/g, "cir").replace(/\blane\b/g, "ln")
    .replace(/[^a-z0-9]+/g, " ").trim();
const has = (text, name) => ` ${text} `.includes(` ${name} `);
const TOWNS = /^(vice city|vice beach|port gellhorn|key lento|capri|ambrosia|hamlet|.* county|waning sands|watson bay|belville|downtown|leonida|.* keys?|grassrivers|ocean beach|southside|crosstown|rockridge|stockyard|balsero|salton|little cuba|tequesta|.* beach|.* island|.* islands|la perle|decor district|mount kalaga.*|.* national park|vice city international airport|.* bay)$/;
const GENERIC = new Set(["warehouse", "garage", "marina", "church", "hospital", "gas station", "bridge", "pool", "motel", "hotel", "school", "parking garage", "police station", "fire station", "construction site", "lighthouse", "radio tower", "water tower", "boat house", "boathouse", "junkyard", "storage", "restaurant", "house", "apartments", "park", "pier", "dock", "harbor", "beach", "bank", "airport", "prison", "white house", "breakwater", "suburban", "intersection", "boardwalk", "mini mart", "quarters", "big house", "car wash", "auto shop", "train station", "trailer park", "refinery", "go postal", "police impound", "liquor store", "gas pumps", "storage unit", "tennis court", "basketball court", "parking lot", "big pine", "gulf of leonida", "the cabin", "effluvia", "moorings", "coast guard", "electrical", "ammu nation", "pay n spray", "pawn shop", "basketball courts", "motel", "clothes shop", "office building", "trailer", "strip mall", "xero gas station", "xero food mart"]);
// "West of X" says which way to go, not where the thing is.
const DIRECTION = /\b(north|south|east|west|northeast|northwest|southeast|southwest|north east|north west|south east|south west)(ern)?( [a-z]+){0,3} of( the)?( [a-z0-9]+)?$/;
const BESIDE = /\b(near|by|beside|behind|outside|across|off|close to|next to|down the road from|past|toward|east|west|north|south|directly beneath)\b[^,;]*$|\b(house|home) (down|up) the\b/;
// The name of a lake, bay or island covers too much ground to be an exact spot.
const WIDE = /^lake |\b(lake|creek|swamp|bight|bay|reservoir|river|sound|lagoon|springs|straits|keys?|islands?|beach|national park|county)$/;
const NOT_A_PLACE = /^\s*(register|take it|collect it|reward from|restore)|business card/i;

export function buildMapItems() {
  const positioned = read("src/lib/community-map-data.json").filter((row) => row.position && row.name);
  const landmarks = positioned.filter((row) => !row.name.startsWith("Unnamed "));
  const places = new Map();
  const streets = new Map();
  const streetLabel = new Map();
  const swamps = new Map();
  for (const row of landmarks) {
    const point = { id: row.id, name: row.name.replace(/^["“](.*)["”]$/, "$1").replace(/\?+$/, "").trim(), area: plain(row.area), x: row.position.left * 14, y: row.position.top * 14 };
    const key = plain(point.name).replace(/^the /, "");
    if (key.length >= 5 && !GENERIC.has(key) && !TOWNS.test(key)) places.set(key, [...(places.get(key) ?? []), point]);
    for (const [part, label] of row.area.split(",").map((value) => [plain(value), value.trim()]))
      if (/\b(st|ave|dr|blvd|rd|ln|ct|cir|hwy|cswy)$/.test(part) && !part.includes(" and ")) {
        streets.set(part, [...(streets.get(part) ?? []), point]);
        streetLabel.set(part, label);
      }
  }
  for (const row of positioned)
    for (const label of row.area.split(",").map((value) => value.trim()).filter((value) => / Swamp$/.test(value)))
      swamps.set(label, [...(swamps.get(label) ?? []), { x: row.position.left * 14, y: row.position.top * 14 }]);
  const names = [...places.keys()].sort((a, b) => b.length - a.length);
  const streetNames = [...streets.keys()].sort((a, b) => b.length - a.length);

  function locate(text) {
    if (NOT_A_PLACE.test(text)) return null;
    const clean = plain(text.replace(/\([^)]*\)/g, " "));
    for (const name of names) {
      // One-word names are too easily a coincidence unless they are long.
      if ((!name.includes(" ") && name.length < 8) || !has(clean, name)) continue;
      let found = places.get(name);
      if (found.length > 1) {
        const near = found.filter((point) => point.area.split(" ").length && point.area && areaWords(point.area).some((word) => has(clean, word)));
        if (near.length) found = near;
      }
      const spread = Math.max(...found.map((a) => Math.hypot(a.x - found[0].x, a.y - found[0].y)));
      if (spread > 4) continue; // the same name in different towns: not safe to choose
      const before = ` ${clean} `.split(` ${name} `)[0].trim().split(" ").slice(-7).join(" ").replace(/ the$/, "");
      if (DIRECTION.test(before) && !/directly/.test(before)) continue;
      return { x: found[0].x, y: found[0].y, at: found[0].name, exact: !BESIDE.test(before) && !WIDE.test(name) };
    }
    for (const name of streetNames) {
      if (!has(clean, name)) continue;
      const found = streets.get(name);
      const xs = found.map((p) => p.x).sort((a, b) => a - b), ys = found.map((p) => p.y).sort((a, b) => a - b);
      if (xs.at(-1) - xs[0] > 28 || ys.at(-1) - ys[0] > 28) continue; // a long street does not say where
      return { x: xs[xs.length >> 1], y: ys[ys.length >> 1], at: streetLabel.get(name), exact: false };
    }
    // A swamp known only as an area: its middle, never an exact spot.
    for (const [label, found] of swamps) {
      if (found.length < 5 || !has(clean, plain(label))) continue;
      const mid = (axis) => found.map((p) => p[axis]).sort((a, b) => a - b)[found.length >> 1];
      return { x: mid("x"), y: mid("y"), at: label, exact: false };
    }
    return null;
  }
  const areaWords = (area) => [area, ...area.split(/ (?=vice|port|key|capri|hamlet|ambrosia)/)].filter((word) => word.length > 4);

  const items = [];
  const add = (kind, id, name, note, href, spot) =>
    items.push({ kind, id, name, note: note.replace(/\s+/g, " ").trim(), href, at: spot.at, exact: spot.exact, x: Math.round(spot.x * 100) / 100, y: Math.round(spot.y * 100) / 100 });

  const claims = read("src/lib/catalog-evidence.json").filter((claim) => !/\bREPORTED\b/.test(claim.locator));
  // The names the catalog pages use.
  const canonical = { exports: {} };
  new Function("module", "exports", "require", ts.transpileModule(fs.readFileSync(path.join(root, "src/lib/canonical-data.ts"), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText)(canonical, canonical.exports, createRequire(import.meta.url));
  const label = new Map();
  for (const [kind, rows] of [["vehicles", canonical.exports.canonicalVehicles], ["weapons", canonical.exports.canonicalWeapons]])
    for (const row of rows) for (const key of [row.id, row.slug]) if (key) label.set(`${kind}/${key}`, [row.name, row.slug ?? row.id]);
  const PLACES = { vehicles: ["Observed location", "Spawn location", "Spawn locations", "Mission location", "Acquisition location"], weapons: ["Observed location", "Acquisition method"] };
  const seen = new Set();
  for (const claim of claims) {
    if (!PLACES[claim.kind]?.includes(claim.field)) continue;
    for (const part of claim.value.split(/;|\s\|\s/)) {
      const spot = locate(part);
      const key = spot && `${claim.kind}/${claim.id}/${spot.at}`;
      const known = label.get(`${claim.kind}/${claim.id}`);
      if (!spot || !known || seen.has(key)) continue;
      seen.add(key);
      add(claim.kind === "vehicles" ? "vehicle" : "weapon", `${claim.kind}/${claim.id}`, known[0], part, `/${claim.kind}/${known[1]}`, spot);
    }
  }

  // What each gun store sells.
  const price = new Map(claims.filter((claim) => claim.kind === "weapons" && claim.field === "Price shown").map((claim) => [claim.id, claim.value.match(/\$[\d,]+/)?.[0]]));
  const stores = {};
  for (const row of landmarks.filter((landmark) => landmark.types.includes("#guns"))) {
    const name = plain(row.name).replace(/^the /, "");
    const sold = [];
    for (const claim of claims) {
      if (claim.kind !== "weapons" || claim.field !== "Purchase locations") continue;
      const text = plain(claim.value), known = label.get(`weapons/${claim.id}`);
      if (!known || !(has(text, name) || /\b(all|every) leonida gun stores?\b/.test(text))) continue;
      sold.push([known[0], `/weapons/${known[1]}`, price.get(claim.id) ?? ""]);
    }
    if (sold.length) stores[row.id] = sold.sort((a, b) => a[0].localeCompare(b[0]));
  }

  // Location tables of the published collectible guides.
  const TABLES = [
    ["gta-6-collectible-cards-hamlet", "Collectible card", "Card", "Where it is"],
    ["gta-6-collectible-cards-port-gellhorn", "Collectible card", "Card", "Where it is"],
    ["gta-6-luxury-watch-locations", "Luxury watch", "Watch", "Where"],
    ["gta-6-secret-tattoo-locations", "Secret tattoo", "Tattoo", "Where"],
    ["gta-6-1010-mural-locations", "1010 mural", "Mural", "Where to stand"],
    ["gta-6-book-swap-locations", "Book swap", "Book", "Where to look"],
    ["gta-6-underwater-meteorite-locations", "Meteorite", "Facility", "Location"],
    ["gta-6-key-lento-standout-vehicles", "Standout vehicle", "Standout vehicle", "Where to find it"],
    ["gta-6-garage-locations", "Garage", "Garage", "Location"],
  ];
  const guides = new Map(read("src/data/content-snapshot/guides.json").map((guide) => [guide.slug, guide]));
  const missed = [];
  for (const [slug, type, nameColumn, placeColumn] of TABLES) {
    const lines = (guides.get(slug)?.content ?? "").split("\n");
    let head = null, index = 0;
    for (const line of lines) {
      if (!line.startsWith("|")) { head = null; continue; }
      const cells = line.split("|").slice(1, -1).map((cell) => cell.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").trim());
      if (!head) { head = cells; continue; }
      if (/^[-: ]+$/.test(cells[0])) continue;
      const a = head.indexOf(nameColumn), b = head.indexOf(placeColumn);
      if (a < 0 || b < 0) continue;
      const area = head.indexOf("Area") >= 0 ? `, ${cells[head.indexOf("Area")]}` : "";
      const spot = locate(type === "Garage" ? `${cells[a]}, ${cells[b]}` : cells[b] + area);
      index++;
      if (spot) add("collectible", `${slug}-${index}`, `${type}: ${cells[a]}`, cells[b], `/guides/${slug}`, spot);
      else missed.push(`${type}: ${cells[a]} — ${cells[b]}`);
    }
  }
  return { items, stores, missed };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { items, stores, missed } = buildMapItems();
  fs.writeFileSync(path.join(root, OUT), `${JSON.stringify({ items, stores })}\n`);
  console.log("stores", Object.entries(stores).map(([id, sold]) => `${id}:${sold.length}`).join(" "));
  const count = {};
  for (const item of items) count[item.kind] = (count[item.kind] ?? 0) + 1;
  console.log(count, "exact", items.filter((item) => item.exact).length, "of", items.length, "| tables without a pin", missed.length);
  if (process.argv.includes("-v")) for (const item of items) console.log(`${item.kind} | ${item.name} | ${item.note.slice(0, 90)} => ${item.at} ${item.exact ? "" : "(street)"}`);
  if (process.argv.includes("-m")) console.log(missed.join("\n"));
}
