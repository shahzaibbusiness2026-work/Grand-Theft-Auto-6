import data from "./map-items.json";
import type { Blip, BlipGroup } from "./map-blips";

/** Vehicles, weapons and collectibles from the site's own pages, joined to places on the map. */
export type MapItem = {
  kind: "vehicle" | "weapon" | "collectible";
  id: string;
  name: string;
  /** What the source says about where it is. */
  note: string;
  href: string;
  /** The named place or street the pin uses. */
  at: string;
  /** False when the source only says it is near that place or on that street. */
  exact: boolean;
  x: number;
  y: number;
};
export type StoreStock = [name: string, href: string, price: string][];

export const mapItems = data.items as MapItem[];
const stores = data.stores as unknown as Record<string, StoreStock>;
export const storeStock = (placeId: string): StoreStock => stores[placeId] ?? [];

export const ITEM_GROUPS: Record<MapItem["kind"], BlipGroup> = {
  vehicle: { id: "find-vehicles", label: "Vehicles to find", color: "#0a84ff", subcategories: ["item-vehicle"], defaultOn: true },
  weapon: { id: "find-weapons", label: "Weapons to find", color: "#d70015", subcategories: ["item-weapon"], defaultOn: true },
  collectible: { id: "collectibles", label: "Collectibles", color: "#ffd60a", subcategories: ["item-collectible"], defaultOn: true },
};
const LABELS = { vehicle: "Vehicle", weapon: "Weapon", collectible: "Collectible" } as const;

export type ItemBlip = Blip & { item: MapItem };
const slug = (text: string) => text.normalize("NFKD").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
// Built from the find and its place, so a shared link still works after the map data is updated.
export const itemPinId = (item: MapItem) => `item-${slug(item.id)}-${slug(item.at)}`;

/** Opens older links too: they held a number (item-14-vehicles-buzzard), or a place that has since been renamed. */
export function findItemPin(id: string): string | undefined {
  const exact = mapItems.find((item) => itemPinId(item) === id);
  const old = id.replace(/^item-(?:\d+-)?/, "");
  const match = exact ?? mapItems.find((item) => slug(item.id) === old) ?? mapItems.find((item) => old.startsWith(`${slug(item.id)}-`) && !/^\d/.test(old.slice(slug(item.id).length + 1)));
  return match && itemPinId(match);
}

/** Several finds can share one address. They fan out a few metres so each keeps its own pin. */
export function itemBlips(): ItemBlip[] {
  const used = new Map<string, number>();
  return mapItems.map((item) => {
    const key = `${item.x}:${item.y}`;
    const turn = (used.get(key) ?? 0) + 1;
    used.set(key, turn);
    const reach = 0.42 * Math.sqrt(turn), angle = turn * 2.4;
    return {
      id: itemPinId(item),
      name: item.name.replace(/^[^:]+: /, ""),
      nameUnconfirmed: false,
      area: item.exact ? item.at : `near ${item.at}`,
      group: ITEM_GROUPS[item.kind],
      subcategory: `item-${item.kind}`,
      subcategoryLabel: item.name.includes(": ") ? item.name.split(": ")[0] : LABELS[item.kind],
      x: item.x + Math.cos(angle) * reach,
      y: item.y + Math.sin(angle) * reach,
      inGame: true,
      item,
    };
  });
}

/** Link from a vehicle or weapon page to its pin. */
export function mapItemHref(href: string) {
  const item = mapItems.find((row) => row.href === href);
  return item ? `/map?item=${itemPinId(item)}` : null;
}
