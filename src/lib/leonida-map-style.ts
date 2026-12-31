/** Colours and textures for the Leonida map. Every shape is a vector, so the same data serves each look. */
export type LeonidaLook = "day" | "night" | "satellite";

/** Paint order, bottom to top. */
export const MAP_LAYERS = ["deep", "shal", "land", "sand", "green", "gdk", "glt", "bld", "roof", "road", "run", "hwy"] as const;
export type MapLayer = (typeof MAP_LAYERS)[number];
type Palette = Record<MapLayer | "bg", string> & { text: string; halo: string };

export const MAP_PALETTES: Record<LeonidaLook, Palette> = {
  day: {
    bg: "#8ccbdf", deep: "#7dc0d7", shal: "#a3d8e8", land: "#e6e3ec", sand: "#f3dfae",
    green: "#c9e2bb", gdk: "#b5d5a7", glt: "#d6e9ca", bld: "#cbc6d9", roof: "#d8d4e3",
    road: "#ffffff", run: "#d3d8e4", hwy: "#ffb84d", text: "#1c2436", halo: "rgba(255,255,255,.9)",
  },
  night: {
    bg: "#101d33", deep: "#0c1729", shal: "#152641", land: "#252b40", sand: "#4a4439",
    green: "#1f3b38", gdk: "#1a3331", glt: "#254440", bld: "#363d58", roof: "#404866",
    road: "#5b6485", run: "#3a4260", hwy: "#d98a2b", text: "#f1f5ff", halo: "rgba(9,15,30,.9)",
  },
  satellite: {
    bg: "#173f55", deep: "#123448", shal: "#2b7280", land: "#85827a", sand: "#cbb98d",
    green: "#4a5f38", gdk: "#33482b", glt: "#6d7a4b", bld: "#aaa59b", roof: "#cdc8bd",
    road: "#5d6066", run: "#474a50", hwy: "#c9a860", text: "#ffffff", halo: "rgba(6,12,16,.85)",
  },
};

/** Deterministic noise, so the ground looks the same on every visit. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const TEXTURE = 256;

/** A seamless square of ground texture. Shapes near an edge are repeated on the opposite edge. */
function texture(base: string, seed: number, marks: { count: number; min: number; max: number; colors: string[]; shadow?: string }[]) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TEXTURE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, TEXTURE, TEXTURE);
  const next = random(seed);
  for (const mark of marks)
    for (let i = 0; i < mark.count; i++) {
      const x = next() * TEXTURE, y = next() * TEXTURE;
      const r = mark.min + next() * (mark.max - mark.min);
      const color = mark.colors[Math.floor(next() * mark.colors.length)];
      for (const dx of [-TEXTURE, 0, TEXTURE])
        for (const dy of [-TEXTURE, 0, TEXTURE]) {
          if (x + dx < -r * 2 || y + dy < -r * 2 || x + dx > TEXTURE + r * 2 || y + dy > TEXTURE + r * 2) continue;
          if (mark.shadow) {
            ctx.fillStyle = mark.shadow;
            ctx.beginPath();
            ctx.arc(x + dx + r * 0.45, y + dy + r * 0.45, r, 0, 7);
            ctx.fill();
          }
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, r, 0, 7);
          ctx.fill();
        }
    }
  return canvas;
}

let cached: Partial<Record<MapLayer | "bg", HTMLCanvasElement>> | undefined;

/** Ground textures for the satellite look: tree canopy, scrub, sand, concrete and water. */
export function satelliteTextures() {
  if (cached) return cached;
  const p = MAP_PALETTES.satellite;
  const shade = "rgba(8,16,8,.35)";
  cached = {
    bg: texture(p.bg, 3, [{ count: 500, min: 3, max: 12, colors: ["rgba(255,255,255,.012)", "rgba(0,12,24,.03)"] }]),
    shal: texture(p.shal, 5, [{ count: 420, min: 3, max: 11, colors: ["rgba(190,240,230,.035)", "rgba(0,40,50,.04)"] }]),
    land: texture(p.land, 7, [
      { count: 1500, min: 0.6, max: 2.4, colors: ["rgba(255,255,255,.07)", "rgba(20,20,20,.08)"] },
      { count: 46, min: 2, max: 4, colors: ["#4d6139", "#5a6f42"], shadow: shade },
    ]),
    sand: texture(p.sand, 11, [{ count: 1700, min: 0.6, max: 2.2, colors: ["rgba(255,250,230,.16)", "rgba(110,85,40,.09)"] }]),
    green: texture(p.green, 13, [
      { count: 900, min: 1, max: 4, colors: ["rgba(120,140,80,.16)", "rgba(20,36,16,.16)"] },
      { count: 300, min: 2, max: 5, colors: ["#3f5530", "#4b6238", "#567041"], shadow: shade },
    ]),
    gdk: texture(p.gdk, 17, [
      { count: 1000, min: 2.6, max: 6, colors: ["#2f4427", "#384f2d", "#425b34", "#2a3d24"], shadow: shade },
    ]),
    glt: texture(p.glt, 19, [
      { count: 1300, min: 0.8, max: 3.4, colors: ["rgba(200,195,120,.12)", "rgba(40,56,24,.13)"] },
      { count: 60, min: 2, max: 4, colors: ["#4d6338", "#5a7042"], shadow: shade },
    ]),
  };
  return cached;
}
