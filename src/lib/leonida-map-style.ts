/** Colours and textures for the Leonida map. Every shape is a vector, so the same data serves each look. */
export type LeonidaLook = "day" | "night" | "satellite";

/** Paint order, bottom to top. */
export const MAP_LAYERS = ["deep", "shal", "land", "sand", "green", "gdk", "glt", "bld", "roof", "rail", "road", "run", "hwy"] as const;
export type MapLayer = (typeof MAP_LAYERS)[number];
type Palette = Record<MapLayer | "bg", string> & { text: string; halo: string };

export const MAP_PALETTES: Record<LeonidaLook, Palette> = {
  day: {
    rail: "#b5afc4",
    bg: "#8ccbdf", deep: "#7dc0d7", shal: "#a3d8e8", land: "#e6e3ec", sand: "#f3dfae",
    green: "#c9e2bb", gdk: "#b5d5a7", glt: "#d6e9ca", bld: "#cbc6d9", roof: "#d8d4e3",
    road: "#ffffff", run: "#d3d8e4", hwy: "#ffb84d", text: "#1c2436", halo: "rgba(255,255,255,.9)",
  },
  night: {
    rail: "#4a5272",
    bg: "#101d33", deep: "#0c1729", shal: "#152641", land: "#252b40", sand: "#4a4439",
    green: "#1f3b38", gdk: "#1a3331", glt: "#254440", bld: "#363d58", roof: "#404866",
    road: "#5b6485", run: "#3a4260", hwy: "#d98a2b", text: "#f1f5ff", halo: "rgba(9,15,30,.9)",
  },
  satellite: {
    rail: "#847a70",
    bg: "#173f55", deep: "#123448", shal: "#2b7280", land: "#85827a", sand: "#cbb98d",
    green: "#4a5f38", gdk: "#33482b", glt: "#6d7a4b", bld: "#aaa59b", roof: "#cdc8bd",
    road: "#5d6066", run: "#474a50", hwy: "#c9a860", text: "#ffffff", halo: "rgba(6,12,16,.85)",
  },
};
