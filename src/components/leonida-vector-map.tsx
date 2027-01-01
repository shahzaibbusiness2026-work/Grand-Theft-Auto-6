"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import tileset from "../lib/leonida-map-tiles.json";
import labels from "../lib/leonida-map-labels.json";
import { LIVE_FROM, MAP_METRES, paintSatellite } from "../lib/leonida-satellite";
import { MAP_CANVAS, MAP_OVERVIEW } from "../lib/map-explorer";
import { MAP_LAYERS, MAP_PALETTES, type LeonidaLook, type MapLayer } from "../lib/leonida-map-style";

export type MapBaseStyle = "community" | "streets" | "satellite" | "neon";
/** Something already on the map, in 1400-unit coordinates. `box` is the screen space it covers around that point. */
export type MapPin = { id: string; name: string; x: number; y: number; box: [number, number, number, number] };

type Camera = { x: number; y: number; zoom: number };
type Size = { width: number; height: number };
type Tile = Partial<Record<MapLayer, Path2D>>;

const UNITS = tileset.tileUnits; // path units along one tile: four per source pixel
const levels = Object.fromEntries(
  Object.entries(tileset.levels as Record<string, string[]>).map(([z, names]) => [z, new Set(names)]),
) as Record<string, Set<string>>;
const TOP_LEVEL = 5;
/** Extra map drawn around the frame, so a drag has something to show before the next paint. */
const MARGIN = 160;

const tiles = new Map<string, Tile | "loading" | "failed">();
function requestTile(key: string, done: () => void) {
  if (tiles.has(key)) return;
  tiles.set(key, "loading");
  fetch(`${tileset.directory}/${key}.json`)
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((data: Partial<Record<MapLayer, string>>) => {
      const tile: Tile = {};
      for (const layer of MAP_LAYERS) if (data[layer]) tile[layer] = new Path2D(data[layer]);
      tiles.set(key, tile);
      done();
    })
    .catch(() => {
      // Leave the level below on screen and allow another try later.
      tiles.set(key, "failed");
      window.setTimeout(() => tiles.delete(key), 8000);
    });
}

let relief: HTMLImageElement | undefined;
function requestRelief(done: () => void) {
  if (relief) return relief.complete && relief.naturalWidth ? relief : undefined;
  relief = new Image();
  relief.onload = done;
  relief.src = `${tileset.directory}/relief.webp`;
  return undefined;
}

/** Tiles of one level that touch the painted area, in canvas (1400-unit) space. */
export function tilesInView(level: number, camera: Camera, size: Size, margin = MARGIN) {
  const side = MAP_CANVAS / 2 ** level;
  const x0 = Math.floor((-margin - camera.x) / camera.zoom / side);
  const y0 = Math.floor((-margin - camera.y) / camera.zoom / side);
  const x1 = Math.floor((size.width + margin - camera.x) / camera.zoom / side);
  const y1 = Math.floor((size.height + margin - camera.y) / camera.zoom / side);
  const found: { key: string; x: number; y: number }[] = [];
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (levels[level]?.has(`${x}-${y}`)) found.push({ key: `${level}/${x}-${y}`, x: x * side, y: y * side });
  return found;
}

export function levelFor(zoom: number, density = 1) {
  // Dense phone screens show more, so they switch to the detailed shapes sooner.
  const sharp = density > 1 ? 2.2 : 1.35;
  return Math.max(1, Math.min(TOP_LEVEL, Math.ceil(Math.log2((MAP_CANVAS * zoom * sharp) / 1382))));
}

/** Sizes a canvas and pins it to the screen: the parent moves and scales the 1400-unit
    map, and undoing that here keeps one canvas pixel to one screen pixel. */
function fitCanvas(canvas: HTMLCanvasElement, camera: Camera, size: Size, maxDensity: number, maxPixels: number, alpha: boolean) {
  const width = size.width + MARGIN * 2;
  const height = size.height + MARGIN * 2;
  const density = Math.min(window.devicePixelRatio || 1, maxDensity, Math.sqrt(maxPixels / (width * height)));
  const ctx = canvas.getContext("2d", { alpha });
  if (!ctx) return null;
  const pw = Math.round(width * density), ph = Math.round(height * density);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.style.transform = `translate(${(-MARGIN - camera.x) / camera.zoom}px, ${(-MARGIN - camera.y) / camera.zoom}px) scale(${1 / camera.zoom})`;
  canvas.style.opacity = "1";
  return { ctx, density, width, height, pw, ph };
}

function paintShapes(canvas: HTMLCanvasElement, camera: Camera, size: Size, look: LeonidaLook, redraw: () => void) {
  // Twice the screen density is already past what the eye can tell on flat shapes.
  const frame = fitCanvas(canvas, camera, size, 2, 7e6, false);
  if (!frame) return;
  const { ctx, density, pw, ph } = frame;
  const palette = MAP_PALETTES[look];
  const ox = camera.x + MARGIN, oy = camera.y + MARGIN;
  if (look === "satellite" || look === "neon") {
    const neon = look === "neon";
    const scale = (MAP_CANVAS * camera.zoom * density) / MAP_METRES;
    paintSatellite({ ctx, width: pw, height: ph, scale, x: ox * density, y: oy * density, night: neon }, redraw);
    // Grey streets get lost between grey roofs, so the road network is marked on top:
    // strongly from far away, and lighter the closer you get to the real asphalt.
    if (!neon || scale <= LIVE_FROM) {
      const near = Math.min(1, Math.max(0, Math.log2(scale / 0.34) / 3.4));
      const level = levelFor(camera.zoom, density);
      const roads = tilesInView(level, camera, size);
      const unit = ((MAP_CANVAS / 2 ** level) * camera.zoom * density) / UNITS;
      for (const { key, x, y } of roads) {
        requestTile(key, redraw);
        const tile = tiles.get(key);
        if (typeof tile !== "object") continue;
        ctx.save();
        ctx.setTransform(unit, 0, 0, unit, (ox + x * camera.zoom) * density, (oy + y * camera.zoom) * density);
        ctx.beginPath();
        ctx.rect(0, 0, UNITS, UNITS);
        ctx.clip();
        if (neon) {
          // City lights: buildings glimmer, streets glow amber, highways run in neon.
          ctx.globalCompositeOperation = "lighter";
          const thin = density / unit;
          for (const [layer, color, line, edge] of [
            ["bld", "rgba(120,92,190,.30)", 0.7, "rgba(255,90,180,.35)"],
            ["road", "rgba(255,160,74,.32)", 1.6, "rgba(255,120,40,.13)"],
            ["hwy", "rgba(255,196,110,.75)", 5, "rgba(255,40,150,.24)"],
          ] as const) {
            const path = tile[layer];
            if (!path) continue;
            ctx.strokeStyle = edge;
            ctx.lineWidth = line * thin;
            ctx.stroke(path);
            ctx.fillStyle = color;
            ctx.fill(path, "evenodd");
          }
        } else {
          const thin = density / unit;
          ctx.lineJoin = "round";
          for (const [layer, color, far, close] of [["road", "238,235,226", 0.62, 0.2], ["hwy", "255,212,122", 0.92, 0.34]] as const) {
            const path = tile[layer];
            if (!path) continue;
            ctx.strokeStyle = `rgba(24,26,30,${0.5 - 0.3 * near})`;
            ctx.lineWidth = (layer === "hwy" ? 2.2 : 1.3) * thin;
            ctx.stroke(path);
            ctx.fillStyle = `rgba(${color},${far + (close - far) * near})`;
            ctx.fill(path, "evenodd");
          }
        }
        ctx.restore();
      }
    }
    return;
  }

  const drawLevel = (level: number) => {
    const visible = tilesInView(level, camera, size);
    const ready = visible.filter(({ key }) => typeof tiles.get(key) === "object");
    if (!ready.length) return visible.length === 0;
    const unit = ((MAP_CANVAS / 2 ** level) * camera.zoom * density) / UNITS;
    const place = (tile: { x: number; y: number }) =>
      ctx.setTransform(unit, 0, 0, unit, (ox + tile.x * camera.zoom) * density, (oy + tile.y * camera.zoom) * density);
    for (const tile of ready) {
      place(tile);
      ctx.fillStyle = palette.bg;
      ctx.fillRect(-1 / unit, -1 / unit, UNITS + 2 / unit, UNITS + 2 / unit);
    }
    for (const layer of MAP_LAYERS) {
      for (const tile of ready) {
        const path = (tiles.get(tile.key) as Tile)[layer];
        if (!path) continue;
        place(tile);
        ctx.fillStyle = palette[layer];
        ctx.fill(path, "evenodd");
      }
      if (layer === "glt" && look !== "night") {
        const shading = requestRelief(redraw);
        if (shading) {
          const area = tileset.relief;
          ctx.setTransform(density, 0, 0, density, 0, 0);
          ctx.globalAlpha = 0.38;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(shading, ox + area.x * camera.zoom, oy + area.y * camera.zoom, area.width * camera.zoom, area.height * camera.zoom);
          ctx.globalAlpha = 1;
        }
      }
    }
    return ready.length === visible.length;
  };

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, pw, ph);
  const level = levelFor(camera.zoom, density);
  const wanted = tilesInView(level, camera, size);
  wanted.forEach(({ key }) => requestTile(key, redraw));
  if (!wanted.every(({ key }) => typeof tiles.get(key) === "object")) {
    // Show the nearest simpler level until the right one arrives.
    tilesInView(1, camera, size).forEach(({ key }) => requestTile(key, redraw));
    for (let lower = level - 1; lower >= 1; lower--) if (drawLevel(lower)) break;
  }
  drawLevel(level);
}

/** Names. Bigger places first; a name that would touch another is moved or left out. */
function paintNames(canvas: HTMLCanvasElement, camera: Camera, size: Size, look: LeonidaLook, pins: MapPin[], pinNames: boolean) {
  const frame = fitCanvas(canvas, camera, size, 3, 13e6, true);
  if (!frame) return;
  const { ctx, density, width, height, pw, ph } = frame;
  const palette = MAP_PALETTES[look];
  const ox = camera.x + MARGIN, oy = camera.y + MARGIN;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, pw, ph);
  ctx.setTransform(density, 0, 0, density, 0, 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  const family = getComputedStyle(canvas).fontFamily;
  const z = camera.zoom;
  // Pins sit on top of the canvas, so names keep clear of them.
  const taken = pins.map(({ x, y, box }) => [ox + x * z + box[0], oy + y * z + box[1], ox + x * z + box[2], oy + y * z + box[3]]);
  const pinned = new Set(pins.map(({ name }) => name));
  const write = (text: string, x: number, y: number, font: string, gap: number, alpha = 1) => {
    ctx.font = `${font} ${family}`;
    const half = ctx.measureText(text).width / 2;
    const box = [x - half - gap, y - 8 - gap, x + half + gap, y + 8 + gap];
    if (taken.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) return false;
    taken.push(box);
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = palette.halo;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = palette.text;
    ctx.fillText(text, x, y);
    ctx.globalAlpha = 1;
    return true;
  };
  if (pinNames) for (const pin of pins) write(pin.name, ox + pin.x * z + (pin.box[0] + pin.box[2]) / 2, oy + pin.y * z + pin.box[3] + 11, "600 12px", 1);
  for (const [text, x, y, rank] of labels as [string, number, number, number][]) {
    const sx = ox + x * z, sy = oy + y * z;
    if (sx < -120 || sy < -60 || sx > width + 120 || sy > height + 60) continue;
    if (pinned.has(text)) continue;
    if ((rank === 0 && z > 9) || (rank === 1 && (z < 1.7 || z > 14)) || (rank === 2 && (z < 3.4 || z > 26)) || (rank === 3 && z < 8)) continue;
    // Slide a covered name a little up or down before giving up on it.
    for (const slide of rank === 3 ? [0] : [0, -26, 26, -42, 42])
      if (write(text, sx, sy + slide, ["700 15px", "700 13px", "600 13px", "500 12px"][rank], 4, rank === 3 ? 0.85 : 1)) break;
  }
}

/**
 * The Leonida map, drawn by the browser from vector shapes instead of stretched
 * pictures, so streets and coastlines stay sharp at any zoom and screen density.
 * Place it inside the 1400-unit element that is moved by `pan` and `zoom`.
 */
export function LeonidaVectorMap({
  zoom,
  pan,
  viewport,
  mode = "standard",
  base = "community",
  pins,
  pinNames = false,
}: {
  zoom: number;
  pan: { x: number; y: number };
  viewport: Size;
  mode?: string;
  base?: MapBaseStyle;
  /** What the page puts on the map, so names do not end up behind it. */
  pins?: MapPin[];
  /** Write each pin's name under it. */
  pinNames?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const names = useRef<HTMLCanvasElement>(null);
  const drawn = useRef<{ camera: Camera; key: string; pins: string } | null>(null);
  const timer = useRef(0);
  const arrival = useRef(0);
  const latest = useRef<(shapes: boolean) => void>(() => undefined);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const read = () => setDark(!document.documentElement.classList.contains("light"));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const look: LeonidaLook = base === "satellite" || base === "neon" ? base : base === "streets" || dark ? "night" : "day";

  useLayoutEffect(() => {
    const camera = { x: pan.x, y: pan.y, zoom };
    const key = `${look}:${viewport.width}x${viewport.height}`;
    const pinKey = `${pinNames}${pins?.map(({ id }) => id).join() ?? ""}`;
    // A finger or wheel only moves and stretches the last picture. The map is drawn
    // again once the movement rests, or sooner if the picture is running out.
    const schedule = (wait: number) => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => requestAnimationFrame(() => latest.current(false)), wait);
    };
    latest.current = (force) => {
      if (!canvas.current || !names.current || !viewport.width || !viewport.height) return;
      const last = drawn.current;
      const moved = !last || last.key !== key || last.camera.zoom !== zoom || last.camera.x !== pan.x || last.camera.y !== pan.y;
      if (force || moved) paintShapes(canvas.current, camera, viewport, look, () => { window.clearTimeout(arrival.current); arrival.current = window.setTimeout(() => latest.current(true), 60); });
      paintNames(names.current, camera, viewport, look, pins ?? [], pinNames);
      drawn.current = { camera, key, pins: pinKey };
    };
    const last = drawn.current;
    if (!last || last.key !== key) {
      latest.current(true);
      return;
    }
    const stretch = zoom / last.camera.zoom;
    const spent = Math.max(Math.abs(last.camera.x - pan.x), Math.abs(last.camera.y - pan.y));
    if (stretch !== 1 ? stretch > 2.2 || stretch < 0.7 : spent > MARGIN * 0.9) latest.current(false);
    else if (stretch !== 1 || spent > 0 || last.pins !== pinKey) schedule(140);
  }, [zoom, pan.x, pan.y, viewport, look, pins, pinNames]);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(arrival.current);
  }, []);

  const brighten = look === "satellite" ? "brightness(1.14) saturate(1.06)" : look === "neon" ? "saturate(1.15) contrast(1.05)" : undefined;
  const filter = mode === "tactical" ? "grayscale(1) contrast(1.2)" : mode === "radar" ? "sepia(0.8) hue-rotate(90deg)" : undefined;
  return (
    <div className="pointer-events-none absolute inset-0" style={{ filter, background: MAP_PALETTES[look].bg }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- first picture while the shapes load */}
      <img
        src={MAP_OVERVIEW}
        alt="Map of Leonida, the state in GTA 6, drawn by Taish Gaming"
        width={1536}
        height={1536}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full"
        style={look === "satellite" || look === "neon" ? { filter: look === "neon" ? "brightness(.3) saturate(.8) hue-rotate(15deg)" : brighten } : { visibility: "hidden" }}
      />
      <canvas ref={canvas} aria-hidden className="absolute left-0 top-0 max-w-none origin-top-left" style={{ opacity: 0, filter: brighten }} />
      <canvas ref={names} aria-hidden className="absolute left-0 top-0 max-w-none origin-top-left font-sans" style={{ opacity: 0 }} />
    </div>
  );
}
