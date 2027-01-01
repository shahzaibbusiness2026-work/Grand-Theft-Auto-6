/**
 * The realistic view of Leonida. Nothing here is a photograph: the ground, trees,
 * roofs, sea and cars are made by the scripts in scripts/leonida-map/satellite and
 * drawn at real size (one map unit of `s` is a metre).
 *
 * Far out, ready-made pictures of that drawing are shown. Close up, the browser
 * draws it live from shapes, so it never turns into pixels.
 */
import levels from "./leonida-satellite-levels.json";

const ROOT = "/maps/taish-leonida-v3/satellite";
/** Metres across the 1400-unit map canvas. */
export const MAP_METRES = 32768;
const TILE = 1024; // metres across one live tile
const PX = 4; // path units per metre
const LAND = { x: 4096, y: 4096, width: 17408, height: 22528 };
const DEEP = "#0e364d";
const GROUND = ["forest", "scrub", "field", "sand", "town", "road", "roof", "tile", "sea"] as const;
type Ground = (typeof GROUND)[number];

type Live = Record<string, Path2D | number[]>;
type Placed = { x: number; y: number; d: Record<string, Path2D> & Record<"ca" | "ln" | "tr", number[] | undefined> };
export type SatelliteFrame = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Device pixels per metre, and where the map's corner falls on the canvas. */
  scale: number;
  x: number;
  y: number;
  /** Paint the same place after dark. */
  night?: boolean;
};

const pictures = new Map<string, HTMLImageElement | "failed">();
function picture(file: string, redraw: () => void) {
  const known = pictures.get(file);
  if (known === "failed") return undefined;
  if (known) return known.complete && known.naturalWidth ? known : undefined;
  const image = new Image();
  image.decoding = "async";
  image.onload = redraw;
  image.onerror = () => {
    pictures.set(file, "failed");
    window.setTimeout(() => pictures.delete(file), 8000);
  };
  image.src = `${ROOT}/${file}.webp`;
  pictures.set(file, image);
  return undefined;
}

const live = new Map<string, Live | "loading" | "failed">();
function liveTile(key: string, redraw: () => void) {
  const known = live.get(key);
  if (known) return typeof known === "object" ? known : undefined;
  live.set(key, "loading");
  fetch(`${ROOT}/live/${key}.json`)
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((data: Record<string, string | number[]>) => {
      if (live.size > 90) for (const old of [...live.keys()].slice(0, 30)) live.delete(old);
      live.set(key, Object.fromEntries(Object.entries(data).map(([name, value]) => [name, typeof value === "string" ? new Path2D(value) : value])));
      redraw();
    })
    .catch(() => {
      live.set(key, "failed");
      window.setTimeout(() => live.delete(key), 8000);
    });
  return undefined;
}

/** Halved copies of a texture, so it stays calm when it is drawn small. */
const shrunk = new Map<string, (HTMLImageElement | HTMLCanvasElement)[]>();
function copies(name: Ground, image: HTMLImageElement) {
  let list = shrunk.get(name);
  if (list) return list;
  list = [image];
  for (let side = image.naturalWidth / 2; side >= 16; side /= 2) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = side;
    const ctx = canvas.getContext("2d");
    if (!ctx) break;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(list[list.length - 1], 0, 0, side, side);
    list.push(canvas);
  }
  shrunk.set(name, list);
  return list;
}

let cars: HTMLCanvasElement | undefined;
const CAR = { width: 48, height: 28 };
function carSheet() {
  if (cars) return cars;
  const paints = ["#f2f2f0", "#d9dadb", "#1d1f23", "#8c9197", "#b3261e", "#23487a", "#e8e6df", "#3a3d42", "#c9a227", "#5b6b5a"];
  cars = document.createElement("canvas");
  cars.width = paints.length * CAR.width;
  cars.height = CAR.height;
  const ctx = cars.getContext("2d");
  if (!ctx) return cars;
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, 5);
    else ctx.rect(x, y, w, h);
    ctx.fill();
  };
  paints.forEach((paint, index) => {
    const x = index * CAR.width;
    box(x + 7, 8, 38, 17, "rgba(8,10,14,.42)");
    box(x + 4, 4, 37, 16, paint);
    ctx.fillStyle = "rgba(12,18,26,.82)";
    ctx.fillRect(x + 26, 6, 5, 12);
    ctx.fillRect(x + 9, 6.5, 4, 11);
    ctx.fillStyle = "rgba(255,255,255,.22)";
    ctx.fillRect(x + 14, 6, 11, 5);
  });
  return cars;
}

const list = levels as Record<string, string[]>;
const known = Object.fromEntries(Object.entries(list).map(([level, names]) => [level, new Set(names)]));

function inView(frame: SatelliteFrame, side: number, names: Set<string>) {
  const { scale, x, y, width, height } = frame;
  const found: { key: string; x: number; y: number }[] = [];
  for (let row = Math.floor(-y / scale / side); row * side * scale + y < height; row++)
    for (let column = Math.floor(-x / scale / side); column * side * scale + x < width; column++)
      if (names.has(`${column}-${row}`)) found.push({ key: `${column}-${row}`, x: column * side, y: row * side });
  return found;
}

/** One picture pixel covers `metres` metres. */
function drawPictures(frame: SatelliteFrame, metres: 2 | 4 | 8, redraw: () => void) {
  const side = 512 * metres;
  let complete = true;
  for (const tile of inView(frame, side, known[metres])) {
    const image = picture(`${metres}/${tile.key}`, redraw);
    if (!image) complete = false;
    else {
      const left = Math.floor(frame.x + tile.x * frame.scale), top = Math.floor(frame.y + tile.y * frame.scale);
      const right = Math.ceil(frame.x + (tile.x + side) * frame.scale), bottom = Math.ceil(frame.y + (tile.y + side) * frame.scale);
      frame.ctx.drawImage(image, left, top, right - left, bottom - top);
    }
  }
  return complete;
}

function drawLive(frame: SatelliteFrame, tiles: Placed[], ground: Record<Ground, HTMLImageElement>, macro: HTMLImageElement, trees: HTMLImageElement) {
  const { ctx, width, height, scale: s, x: ox, y: oy } = frame;
  const unit = s / PX;
  const fill = (name: Ground) => {
    const sizes = copies(name, ground[name]);
    const size = sizes[Math.max(0, Math.min(sizes.length - 1, Math.floor(Math.log2(Math.max(1, (PX / s) * 0.9)))))];
    const pattern = ctx.createPattern(size, "repeat");
    if (!pattern) return DEEP;
    const ratio = sizes[0].width / size.width;
    pattern.setTransform(new DOMMatrix([ratio, 0, 0, ratio, 0, 0]));
    return pattern;
  };
  const place = (tile: Placed) => ctx.setTransform(unit, 0, 0, unit, ox + tile.x * s, oy + tile.y * s);
  /** Solid layers overlap a little between tiles, which hides the joins. */
  const layer = (name: string, paint: string | CanvasPattern) => {
    for (const tile of tiles) {
      if (!tile.d[name]) continue;
      place(tile);
      ctx.fillStyle = paint;
      ctx.fill(tile.d[name], "evenodd");
    }
  };
  /** See-through layers must stop at the tile's edge, or the overlap would show twice. */
  const within = (name: string, draw: (path: Path2D) => void) => {
    for (const tile of tiles) {
      if (!tile.d[name]) continue;
      ctx.save();
      place(tile);
      ctx.beginPath();
      ctx.rect(0, 0, TILE * PX, TILE * PX);
      ctx.clip();
      draw(tile.d[name]);
      ctx.restore();
    }
  };
  const wash = (name: string, color: string) =>
    within(name, (path) => {
      ctx.fillStyle = color;
      ctx.fill(path, "evenodd");
    });

  ctx.setTransform(unit, 0, 0, unit, ox, oy);
  ctx.fillStyle = fill("sea");
  ctx.fillRect(-ox / unit, -oy / unit, width / unit, height / unit);
  layer("land", fill("town"));
  layer("sand", fill("sand"));
  layer("green", fill("scrub"));
  layer("glt", fill("field"));
  layer("if", fill("field"));
  layer("gdk", fill("forest"));
  layer("ap", fill("road"));
  wash("ap", "rgba(208,205,197,.52)");
  if (s > 0.6)
    within("land", (path) => {
      ctx.lineWidth = 2.4 * PX;
      ctx.strokeStyle = "rgba(235,240,232,.20)";
      ctx.stroke(path);
    });

  // Depth of the sea, sun on the hills and slow changes of colour.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const left = ox + LAND.x * s, top = oy + LAND.y * s, right = left + LAND.width * s, bottom = top + LAND.height * s;
  ctx.drawImage(macro, left, top, right - left, bottom - top);
  ctx.fillStyle = "rgba(6,34,58,.62)";
  if (left > 0) ctx.fillRect(0, 0, left, height);
  if (right < width) ctx.fillRect(right, 0, width - right, height);
  if (top > 0) ctx.fillRect(Math.max(0, left), 0, Math.min(width, right) - Math.max(0, left), top);
  if (bottom < height) ctx.fillRect(Math.max(0, left), bottom, Math.min(width, right) - Math.max(0, left), height - bottom);

  // Jetties, walkways and broken bridges standing in the water.
  layer("pi", "#a9a59b");
  layer("po", "#4fb9c6");
  layer("rail", "#847a70");
  if (s > 1.6)
    within("rail", (path) => {
      ctx.lineWidth = 0.5 * PX;
      ctx.strokeStyle = "rgba(40,34,32,.6)";
      ctx.stroke(path);
    });
  if (s > 1.2)
    within("road", (path) => {
      ctx.lineWidth = 2.6 * PX;
      ctx.strokeStyle = "rgba(186,181,170,.8)";
      ctx.stroke(path);
    });
  layer("road", fill("road"));
  wash("hwy", "rgba(158,154,146,.40)");
  wash("run", "rgba(34,36,40,.45)");
  wash("rm", "rgba(240,240,234,.82)");
  if (s > 1.6)
    within("hwy", (path) => {
      ctx.lineWidth = 0.5 * PX;
      ctx.strokeStyle = "rgba(240,236,214,.34)";
      ctx.stroke(path);
    });

  const turned = (px: number, py: number, angle: number) => {
    const cos = Math.cos(angle) * unit, sin = Math.sin(angle) * unit;
    ctx.setTransform(cos, sin, -sin, cos, px, py);
  };
  for (const tile of tiles) {
    const tx = ox + tile.x * s, ty = oy + tile.y * s;
    const spot = (values: number[], i: number) => [tx + values[i] * unit, ty + values[i + 1] * unit] as const;
    const only = (name: "ca" | "ln", step: number, draw: (values: number[], i: number, px: number, py: number) => void) => {
      const values = tile.d[name];
      if (!values) return;
      for (let i = 0; i < values.length; i += step) {
        const [px, py] = spot(values, i);
        if (px > -9 * s && py > -9 * s && px < width + 9 * s && py < height + 9 * s) draw(values, i, px, py);
      }
    };
    if (s > 1.6) {
      ctx.fillStyle = "rgba(240,232,196,.78)";
      only("ln", 3, (values, i, px, py) => {
        turned(px, py, (values[i + 2] * Math.PI) / 256);
        ctx.fillRect(-6, -0.35, 12, 0.7);
      });
    }
    if (s > 0.9)
      only("ca", 4, (values, i, px, py) => {
        turned(px, py, (values[i + 2] * Math.PI) / 256);
        ctx.drawImage(carSheet(), values[i + 3] * CAR.width, 0, CAR.width, CAR.height, -10.2, -5.2, 22, 12.8);
      });
  }

  wash("sh", "rgba(10,14,24,.46)");
  layer("el", "#a8a49b");
  if (s > 1)
    within("el", (path) => {
      ctx.lineWidth = 0.9 * PX;
      ctx.strokeStyle = "rgba(52,50,50,.55)";
      ctx.stroke(path);
    });
  for (const name of ["b2", "b3", "b4", "b5", "b6"]) layer(name, fill("roof"));
  layer("b1", fill("tile"));
  wash("b2", "rgba(92,86,82,.46)");
  wash("b4", "rgba(150,118,84,.30)");
  wash("b5", "rgba(70,76,86,.34)");
  wash("b6", "rgba(34,36,42,.58)");
  wash("roof", "rgba(255,253,246,.16)");
  if (s > 1)
    for (const name of ["b1", "b2", "b3", "b4", "b5", "b6"])
      within(name, (path) => {
        ctx.lineWidth = 0.55 * PX;
        ctx.strokeStyle = "rgba(28,28,32,.42)";
        ctx.translate(0.35 * PX, 0.35 * PX);
        ctx.stroke(path);
        ctx.translate(-0.7 * PX, -0.7 * PX);
        ctx.strokeStyle = "rgba(255,252,240,.5)";
        ctx.stroke(path);
      });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const tile of tiles) {
    const tx = ox + tile.x * s, ty = oy + tile.y * s;
    const values = tile.d.tr;
    if (!values) continue;
    for (let i = 0; i < values.length; i += 3) {
      const px = tx + values[i] * unit, py = ty + values[i + 1] * unit;
      if (px < -12 * s || py < -12 * s || px > width + 12 * s || py > height + 12 * s) continue;
      ctx.drawImage(trees, (values[i + 2] & 7) * 96, (values[i + 2] >> 3) * 96, 96, 96, px - 6.7 * s, py - 6.7 * s, 16 * s, 16 * s);
    }
  }
}

const NEON = ["#ff3fa4", "#27e0ff", "#a66bff", "#ffb02e", "#ff5f6d", "#38f0b6"];
let halo: HTMLCanvasElement | undefined;
function glow() {
  if (halo) return halo;
  halo = document.createElement("canvas");
  halo.width = halo.height = 64;
  const ctx = halo.getContext("2d");
  if (!ctx) return halo;
  const light = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, "rgba(255,226,170,.95)");
  light.addColorStop(0.16, "rgba(255,186,98,.5)");
  light.addColorStop(1, "rgba(255,150,60,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 64, 64);
  return halo;
}

/** Turns what is already on the canvas into moonlight. */
export function dusk({ ctx, width, height }: Pick<SatelliteFrame, "ctx" | "width" | "height">) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = "#30396e";
  ctx.fillRect(0, 0, width, height);
  ctx.globalCompositeOperation = "source-over";
}

/** Street lamps, headlights, lit pools and neon roof edges over the dark ground. */
function lightUp(frame: SatelliteFrame, tiles: Placed[]) {
  const { ctx, width, height, scale: s, x: ox, y: oy } = frame;
  const unit = s / PX;
  dusk(frame);
  ctx.globalCompositeOperation = "lighter";
  const clipped = (tile: Placed, draw: () => void) => {
    ctx.save();
    ctx.setTransform(unit, 0, 0, unit, ox + tile.x * s, oy + tile.y * s);
    ctx.beginPath();
    ctx.rect(0, 0, TILE * PX, TILE * PX);
    ctx.clip();
    draw();
    ctx.restore();
  };
  for (const tile of tiles)
    clipped(tile, () => {
      for (const [name, color] of [["road", "rgba(150,92,44,.30)"], ["hwy", "rgba(190,120,44,.30)"], ["po", "rgba(20,150,190,.42)"], ["rm", "rgba(214,232,255,.75)"]] as const) {
        if (!tile.d[name]) continue;
        ctx.fillStyle = color;
        ctx.fill(tile.d[name], "evenodd");
      }
      // Each kind of roof has its own sign colour, wide and faint first, then a bright tube.
      ["b3", "b4", "b5", "b6", "el"].forEach((name, index) => {
        const path = tile.d[name];
        if (!path) return;
        ctx.strokeStyle = NEON[index];
        for (const [line, alpha] of [[5, 0.13], [1.1, 0.8]] as const) {
          ctx.globalAlpha = alpha;
          ctx.lineWidth = Math.max(line * PX, (line / s) * PX * 0.9);
          ctx.stroke(path);
        }
      });
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = "#ffcf87";
      for (const name of ["b1", "b2"]) if (tile.d[name]) ctx.fill(tile.d[name], "evenodd");
      ctx.globalAlpha = 1;
    });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const lamp = glow(), reach = 15 * s;
  for (const tile of tiles) {
    const tx = ox + tile.x * s, ty = oy + tile.y * s;
    const lanes = tile.d.ln ?? [], cars = tile.d.ca ?? [];
    // Every third lane mark carries a street lamp.
    for (let i = 0; i < lanes.length; i += 9) {
      const px = tx + lanes[i] * unit, py = ty + lanes[i + 1] * unit;
      if (px > -reach && py > -reach && px < width + reach && py < height + reach) ctx.drawImage(lamp, px - reach, py - reach, reach * 2, reach * 2);
    }
    if (s < 1.2) continue;
    for (let i = 0; i < cars.length; i += 4) {
      const px = tx + cars[i] * unit, py = ty + cars[i + 1] * unit;
      if (px < 0 || py < 0 || px > width || py > height) continue;
      const angle = (cars[i + 2] * Math.PI) / 256, cos = Math.cos(angle), sin = Math.sin(angle);
      ctx.fillStyle = "rgba(255,244,214,.95)";
      ctx.beginPath();
      ctx.arc(px + cos * 2.5 * s, py + sin * 2.5 * s, 0.7 * s, 0, 7);
      ctx.fill();
      ctx.drawImage(lamp, px + cos * 6 * s - 5 * s, py + sin * 6 * s - 5 * s, 10 * s, 10 * s);
      ctx.fillStyle = "rgba(255,40,50,.95)";
      ctx.beginPath();
      ctx.arc(px - cos * 2.5 * s, py - sin * 2.5 * s, 0.6 * s, 0, 7);
      ctx.fill();
    }
  }
  ctx.globalCompositeOperation = "source-over";
}

/** Above this many device pixels per metre the picture is drawn live. */
export const LIVE_FROM = 0.68;

export function paintSatellite(frame: SatelliteFrame, redraw: () => void) {
  const { ctx, width, height, scale } = frame;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = DEEP;
  ctx.fillRect(0, 0, width, height);
  const base = picture("base", redraw);
  const fallback = () => {
    if (base) ctx.drawImage(base, frame.x + LAND.x * scale, frame.y + LAND.y * scale, LAND.width * scale, LAND.height * scale);
  };

  if (scale <= LIVE_FROM) {
    fallback();
    const metres = scale > 0.31 ? 2 : scale > 0.155 ? 4 : 8;
    if (metres === 2) drawPictures(frame, 8, redraw);
    drawPictures(frame, metres, redraw);
    if (frame.night) dusk(frame);
    return;
  }

  const wanted = inView(frame, TILE, known.live);
  const tiles = wanted.flatMap(({ key, x, y }) => {
    const data = liveTile(key, redraw);
    return data ? [{ x, y, d: data as Placed["d"] }] : [];
  });
  const ground = Object.fromEntries(GROUND.map((name) => [name, picture(name, redraw)])) as Record<Ground, HTMLImageElement | undefined>;
  const macro = picture("macro", redraw), trees = picture("trees", redraw);
  if (tiles.length === wanted.length && macro && trees && GROUND.every((name) => ground[name])) {
    drawLive(frame, tiles, ground as Record<Ground, HTMLImageElement>, macro, trees);
    if (frame.night) lightUp(frame, tiles);
    return;
  }
  // Until everything has arrived, show the ready-made picture of the same place.
  fallback();
  drawPictures(frame, 8, redraw);
  drawPictures(frame, 2, redraw);
  if (frame.night) dusk(frame);
}
