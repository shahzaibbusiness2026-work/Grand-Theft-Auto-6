"use client";

import Link from "next/link";
import {
  Car,
  Check,
  Crosshair,
  Layers,
  Maximize,
  Minimize,
  Minus,
  Plus,
  RotateCcw,
  Star,
  Search,
  X,
} from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { applyCommunityOverrides } from "@/lib/community-map";
import type { AdminMapMarker } from "@/lib/admin-store";
import { ITEM_GROUPS, findItemPin, itemBlips, storeStock, type ItemBlip } from "@/lib/map-items";
import { BLIP_GROUPS as PLACE_GROUPS, mapBlips, nearestServices, placePins, visibleBlips, type Blip } from "@/lib/map-blips";
import { keepMapVisible, mapFit, MAP_MAX_ZOOM, zoomAt } from "@/lib/map-explorer";
import type { MapCamera, MapPoint, MapSize } from "@/lib/map-explorer";
import { FALLBACK_SUBCATEGORY, PLACE_KINDS } from "@/lib/map-icons";
import { LeonidaVectorMap, type MapBaseStyle, type MapPin } from "./leonida-vector-map";
import { MapStyleSwitch } from "./map-style-switch";
import { useFoundItems } from "./use-found-items";

const BLIP = 26;
/** Pins and their names are ready this far outside the frame, so nothing pops in at the edge of a drag. */
const OFFSCREEN = 240;
const HERE = { dx: 0, dy: 0 };
const BLIP_GROUPS = [...Object.values(ITEM_GROUPS), ...PLACE_GROUPS];
const ITEM_ICONS = { "item-vehicle": Car, "item-weapon": Crosshair, "item-collectible": Star } as const;
const iconFor = (subcategory: string) =>
  ITEM_ICONS[subcategory as keyof typeof ITEM_ICONS] ??
  PLACE_KINDS.find((sub) => sub.id === subcategory)?.icon ??
  FALLBACK_SUBCATEGORY.icon;
const isFind = (groupId: string) => Object.values(ITEM_GROUPS).some(({ id }) => id === groupId);

/** Our own pins: places are dark badges edged in their colour, things to find are solid diamonds. */
const PinFace = memo(function PinFace({ group, subcategory, size, found = false, rough = false }: { group: Blip["group"]; subcategory: string; size: number; found?: boolean; rough?: boolean }) {
  const Icon = found ? Check : iconFor(subcategory);
  const find = isFind(group.id);
  const ink = group.color === "#ffd60a" ? "#111827" : "#ffffff";
  return (
    <span aria-hidden className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <span
        className={`absolute border-2 ${rough ? "border-dashed" : ""} ${find ? "inset-[1px] rotate-45 rounded-[7px]" : "inset-0 rounded-[9px]"}`}
        style={find ? { background: found ? "#64748b" : group.color, borderColor: "#ffffff" } : { background: "#0b1020", borderColor: group.color }}
      />
      <Icon size={Math.round(size * 0.54)} strokeWidth={2.5} className="relative" style={{ color: find ? (found ? "#ffffff" : ink) : group.color }} />
    </span>
  );
});
const center = ({ width, height }: MapSize) => ({ x: width / 2, y: height / 2 });

/** Full-screen GTA-style map: coloured blips for every in-game service, legend and search on the map. */
export function LeonidaBlipMap({ markers = [], initialPlace, embedded = false }: { markers?: AdminMapMarker[]; initialPlace?: string; embedded?: boolean }) {
  const blips = useMemo<(Blip | ItemBlip)[]>(() => [...itemBlips(), ...mapBlips(applyCommunityOverrides(markers))], [markers]);
  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const blip of blips) result[blip.group.id] = (result[blip.group.id] ?? 0) + 1;
    return result;
  }, [blips]);
  const [enabled, setEnabled] = useState(() => new Set(BLIP_GROUPS.filter((g) => g.defaultOn).map((g) => g.id)));
  const [legendOpen, setLegendOpen] = useState(!embedded);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Blip | ItemBlip | undefined>(() => {
    const wanted = initialPlace?.startsWith("item-") ? findItemPin(initialPlace) : initialPlace;
    return blips.find((b) => b.id === wanted);
  });
  const [size, setSize] = useState<MapSize>({ width: 0, height: 0 });
  const [camera, setCamera] = useState<MapCamera>();
  const [fullscreen, setFullscreen] = useState(false);
  const [mapStyle, setMapStyle] = useState<MapBaseStyle>("satellite"); // every visit opens on the satellite view
  const [found, toggleFound] = useFoundItems();
  const [hideFound, setHideFound] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, MapPoint>());
  const moved = useRef(false);

  const fit = mapFit(size);
  const view = camera ?? (selected ? focus(selected) : fit);
  const active = useMemo(() => blips.filter((b) => enabled.has(b.group.id) && !(hideFound && "item" in b && found.has(b.item.id))), [blips, enabled, hideFound, found]);
  const finds = useMemo(() => blips.filter((b): b is ItemBlip => "item" in b), [blips]);
  const foundCount = finds.filter((b) => found.has(b.item.id)).length;
  const nearby = useMemo(() => (selected ? nearestServices(selected, blips) : []), [selected, blips]);
  const places = useMemo(() => placePins(active, BLIP + 2), [active]);
  const shown = useMemo(() => {
    const list = visibleBlips(active, places, view, size, OFFSCREEN);
    return selected && !list.some((b) => b.id === selected.id) ? [...list, selected] : list;
  }, [active, places, view, size, selected]);
  const pins = useMemo(
    () => shown.map(({ id, name, x, y }): MapPin => {
      const { dx, dy } = places.get(id) ?? HERE;
      return { id, name, x, y, box: [dx - BLIP / 2, dy - BLIP / 2, dx + BLIP / 2, dy + BLIP / 2] };
    }),
    [shown, places],
  );
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return blips.filter((b) => `${b.name} ${b.area} ${b.subcategoryLabel}`.toLowerCase().includes(term)).slice(0, 8);
  }, [blips, query]);

  function focus(blip: Blip): MapCamera {
    const zoom = Math.max(fit.zoom, "item" in blip ? 26 : 12);
    const { x, y: middle } = center(size);
    const y = middle * 0.62; // the open card fills the lower half
    return keepMapVisible({ x: x - blip.x * zoom, y: y - blip.y * zoom, zoom }, size);
  }

  function select(blip?: Blip, move = false) {
    if (blip && size.width < 640) setLegendOpen(false);
    setSelected(blip);
    if (blip && move) setCamera(focus(blip));
    const url = new URL(window.location.href);
    url.searchParams.delete("place");
    url.searchParams.delete("item");
    if (blip) url.searchParams.set("item", blip.id);
    window.history.replaceState(null, "", url);
  }

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setSize({ width: element.clientWidth, height: element.clientHeight }));
    observer.observe(element);
    if (window.matchMedia("(max-width: 767px)").matches) setLegendOpen(false);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const delta = Math.max(-160, Math.min(160, event.deltaY * (event.deltaMode === 1 ? 20 : 1)));
      setCamera((previous) => keepMapVisible(zoomAt(previous ?? view, (previous ?? view).zoom * Math.exp(-delta * 0.004), point, fit.zoom), size));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [fit.zoom, size, view]);

  useEffect(() => {
    const changed = () => setFullscreen(document.fullscreenElement === shell.current);
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);

  function zoomBy(factor: number) {
    setCamera((previous) => keepMapVisible(zoomAt(previous ?? view, (previous ?? view).zoom * factor, center(size), fit.zoom), size));
  }

  function down(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointers.current.set(event.pointerId, { x: event.clientX - rect.left, y: event.clientY - rect.top });
    moved.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (Math.hypot(point.x - previous.x, point.y - previous.y) > 2) moved.current = true;
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, point);
    const mid = (a: MapPoint, b: MapPoint) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    const from = other ? mid(previous, other) : previous;
    const to = other ? mid(point, other) : point;
    const ratio = other ? Math.hypot(point.x - other.x, point.y - other.y) / Math.max(1, Math.hypot(previous.x - other.x, previous.y - other.y)) : 1;
    setCamera((last) => {
      const next = zoomAt(last ?? view, (last ?? view).zoom * ratio, from, fit.zoom);
      return keepMapVisible({ ...next, x: next.x + to.x - from.x, y: next.y + to.y - from.y }, size);
    });
  }

  function up(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await shell.current?.requestFullscreen?.().catch(() => undefined);
  }

  const toggle = (id: string) => setEnabled((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });

  const phone = size.width < 640;
  const stock = selected ? storeStock(selected.id) : [];
  const selectedScreen = selected && { x: view.x + selected.x * view.zoom, y: view.y + selected.y * view.zoom };

  return (
    <div
      ref={shell}
      // Inside someone else's page, links open the full site in a new tab.
      onClickCapture={embedded ? (event) => {
        const link = (event.target as Element).closest("a");
        if (!link) return;
        event.preventDefault();
        event.stopPropagation();
        window.open(link.href, "_blank", "noopener");
      } : undefined}
      className={`relative isolate overflow-hidden bg-[#2f90b0] ${fullscreen || embedded ? "h-full w-full" : "h-[78dvh] min-h-[520px] rounded-xl border border-border"}`}>
      <div
        ref={canvas}
        role="region"
        tabIndex={0}
        aria-label="GTA 6 map of Leonida. Drag to pan, scroll or pinch to zoom."
        className="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={() => { if (!moved.current) select(undefined); }}
        onDoubleClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setCamera(keepMapVisible(zoomAt(view, view.zoom * 1.8, { x: event.clientX - rect.left, y: event.clientY - rect.top }, fit.zoom), size));
        }}
      >
        {size.width > 0 && (
          <div
            className="pointer-events-none absolute left-0 top-0 origin-top-left"
            style={{ width: 1400, height: 1400, transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.zoom})` }}
          >
            <LeonidaVectorMap zoom={view.zoom} pan={view} viewport={size} base={mapStyle} pins={pins} pinNames={view.zoom >= 9} />
          </div>
        )}
        {/* One moving layer, so the pins travel with the map exactly. */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 will-change-transform" style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0)` }}>
        {shown.map((blip) => {
          const { dx, dy } = places.get(blip.id) ?? HERE;
          const isSelected = selected?.id === blip.id;
          return (
            <button
              key={blip.id}
              type="button"
              title={`${blip.name} · ${blip.subcategoryLabel}`}
              aria-label={`${blip.name}, ${blip.subcategoryLabel}${"item" in blip && found.has(blip.item.id) ? ", found" : ""}`}
              aria-pressed={isSelected}
              className={`pointer-events-auto absolute rounded-[9px] transition-transform hover:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${isSelected ? "z-30 scale-125" : "z-10"}`}
              style={{
                left: blip.x * view.zoom + dx - BLIP / 2,
                top: blip.y * view.zoom + dy - BLIP / 2,
                width: BLIP,
                height: BLIP,
              }}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => { event.stopPropagation(); select(blip); }}
            >
              <PinFace group={blip.group} subcategory={blip.subcategory} size={BLIP} found={"item" in blip && found.has(blip.item.id)} rough={"item" in blip && !blip.item.exact} />
            </button>
          );
        })}
        </div>
      </div>

      {selected && selectedScreen && (
        <section
          aria-label={selected.name}
          className={`absolute z-50 overflow-y-auto rounded-xl border border-white/15 bg-[#0b1620]/95 p-3 text-white ${phone ? "bottom-3 left-3 right-3 max-h-[46%]" : "max-h-80 w-72 -translate-x-1/2"}`}
          style={phone ? undefined : { left: Math.min(Math.max(selectedScreen.x, 156), size.width - 156), top: Math.min(selectedScreen.y + 20, size.height - 330) }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-bold leading-tight">{selected.name}</p>
              <p className="mt-0.5 text-xs text-white/70">{selected.subcategoryLabel}{selected.area ? ` · ${selected.area}` : ""}</p>
              {"item" in selected && (
                <>
                  <p className="mt-2 text-[13px] leading-snug">{selected.item.note}</p>
                  {!selected.item.exact && <p className="mt-1 text-xs text-white/70">The pin marks {selected.item.at}. The source gives no exact spot.</p>}
                  <button
                    type="button"
                    aria-pressed={found.has(selected.item.id)}
                    onClick={() => toggleFound(selected.item.id)}
                    className={`mt-2 flex min-h-10 items-center gap-2 rounded-lg border px-3 text-[13px] font-semibold ${found.has(selected.item.id) ? "border-[#38f0b6] bg-[#38f0b6] text-slate-900" : "border-white/30 hover:bg-white/10"}`}
                  >
                    <Check size={15} aria-hidden /> {found.has(selected.item.id) ? "Found" : "Mark as found"}
                  </button>
                  <Link href={selected.item.href} className="mt-2 inline-block text-[13px] font-semibold text-[#ff8fce] underline">
                    {selected.item.kind === "collectible" ? "Open the guide" : `Open the ${selected.item.kind} page`}
                  </Link>
                </>
              )}
              {stock.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-semibold text-white/70">Weapons sold here</p>
                  <ul className="mt-1 max-h-36 overflow-y-auto text-[13px]">
                    {stock.map(([name, href, price]) => (
                      <li key={href} className="flex justify-between gap-2 py-0.5">
                        <Link href={href} className="underline decoration-white/40 underline-offset-2">{name}</Link>
                        <span className="text-white/70">{price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {nearby.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-semibold text-white/70">Closest from here, in a straight line</p>
                  <ul className="mt-1 text-[13px]">
                    {nearby.map(({ label, blip, metres }) => (
                      <li key={label}>
                        <button type="button" className="flex w-full items-baseline justify-between gap-3 py-1 text-left hover:underline" onClick={() => select(blip, true)}>
                          <span>{label}{blip.name.toLowerCase() === label.toLowerCase() || blip.named === false ? "" : `: ${blip.name}`}</span>
                          <span className="shrink-0 text-white/70">{metres >= 1000 ? `${(metres / 1000).toFixed(1)} km` : `${metres} m`}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {selected.nameUnconfirmed && <p className="mt-0.5 text-[11px] text-white/50">Name not yet confirmed in-game</p>}
            </div>
            <button type="button" aria-label="Close" className="grid h-7 w-7 place-items-center rounded-md hover:bg-white/10" onClick={() => select(undefined)}>
              <X size={15} />
            </button>
          </div>
          <button
            type="button"
            className="mt-2 text-xs font-semibold text-[#ff6bbd] underline"
            onClick={() => navigator.clipboard?.writeText(embedded ? `https://www.taishgaming.com/map?item=${encodeURIComponent(selected.id)}` : window.location.href)}
          >
            Copy link to this place
          </button>
        </section>
      )}

      {/* Search */}
      <div className="absolute right-3 top-3 z-30 w-[calc(100%-8.75rem)] sm:left-1/2 sm:right-auto sm:w-[min(26rem,calc(100%-19rem))] sm:-translate-x-1/2">
        <div className="relative">
          <Search size={16} aria-hidden className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter" && results[0]) { select(results[0], true); setQuery(""); } }}
            placeholder="Search cars, weapons, cards, places…"
            aria-label="Search the map"
            className="w-full rounded-xl border border-white/15 bg-[#0b1620]/90 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-white/50 backdrop-blur"
          />
        </div>
        {results.length > 0 && (
          <ul className="mt-1 max-h-72 overflow-y-auto rounded-xl border border-white/15 bg-[#0b1620]/95 py-1 text-sm text-white">
            {results.map((blip) => (
              <li key={blip.id}>
                <button type="button" className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-white/10" onClick={() => { select(blip, true); setQuery(""); }}>
                  <PinFace group={blip.group} subcategory={blip.subcategory} size={22} found={"item" in blip && found.has(blip.item.id)} />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{blip.name}</span>
                    <span className="block truncate text-xs text-white/60">{blip.subcategoryLabel}{blip.area ? ` · ${blip.area}` : ""}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Legend */}
      <div className="absolute left-3 top-3 z-40">
        {legendOpen ? (
          <div className="w-60 max-h-[calc(78dvh-1.5rem)] overflow-y-auto rounded-xl border border-white/15 bg-[#0b1620]/95 p-3 text-white backdrop-blur">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold">Legend</p>
              <button type="button" aria-label="Hide legend" className="grid h-7 w-7 place-items-center rounded-md hover:bg-white/10" onClick={() => setLegendOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="mb-2 flex gap-3 text-xs font-semibold text-[#ff6bbd]">
              <button type="button" onClick={() => setEnabled(new Set(BLIP_GROUPS.map((g) => g.id)))}>Show all</button>
              <button type="button" onClick={() => setEnabled(new Set())}>Hide all</button>
            </div>
            <p className="mb-2 text-xs text-white/70">
              {active.length.toLocaleString("en-US")} of {blips.length.toLocaleString("en-US")} pins on. Zoom in to separate them. A dashed edge means the spot is approximate.
            </p>
            <div className="mb-3 rounded-lg border border-white/15 p-2.5">
              <p className="flex justify-between text-[13px] font-semibold"><span>Your finds</span><span>{foundCount} of {finds.length}</span></p>
              <div role="progressbar" aria-label="Finds ticked off" aria-valuemin={0} aria-valuemax={finds.length} aria-valuenow={foundCount} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-[#38f0b6]" style={{ width: `${(foundCount / finds.length) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-white/70">{foundCount ? "Saved on this device." : "Open a diamond pin and mark it as found."}</p>
              {foundCount > 0 && (
                <button type="button" aria-pressed={hideFound} onClick={() => setHideFound(!hideFound)} className="mt-1 text-xs font-semibold text-[#ff6bbd]">
                  {hideFound ? "Show found pins" : "Hide found pins"}
                </button>
              )}
            </div>
            <ul className="space-y-0.5">
              {BLIP_GROUPS.filter((group) => counts[group.id]).map((group) => {
                const on = enabled.has(group.id);
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(group.id)}
                      className={`flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left text-[13px] hover:bg-white/10 ${on ? "" : "opacity-45"}`}
                    >
                      <PinFace group={group} subcategory={group.subcategories[0]} size={24} />
                      <span className="grow">{group.label}</span>
                      <span className="text-xs text-white/60">{counts[group.id]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <button type="button" onClick={() => { setLegendOpen(true); if (phone) select(undefined); }} className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b1620]/90 px-3 py-2.5 text-sm font-semibold text-white">
            <Layers size={16} aria-hidden /> Legend
          </button>
        )}
      </div>

      <MapStyleSwitch value={mapStyle} onChange={setMapStyle} className="absolute bottom-10 left-3 z-30 md:bottom-9 md:left-1/2 md:-translate-x-1/2" />

      {/* Zoom */}
      <div className="absolute bottom-10 right-3 z-40 grid md:bottom-9 gap-1 rounded-xl border border-white/15 bg-[#0b1620]/90 p-1.5 text-white">
        <button type="button" aria-label="Zoom in" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/15 disabled:opacity-40" disabled={view.zoom >= MAP_MAX_ZOOM} onClick={() => zoomBy(1.4)}><Plus size={19} /></button>
        <button type="button" aria-label="Zoom out" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/15 disabled:opacity-40" disabled={view.zoom <= fit.zoom} onClick={() => zoomBy(0.7)}><Minus size={19} /></button>
        <button type="button" aria-label="Reset view" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/15" onClick={() => { setCamera(undefined); select(undefined); }}><RotateCcw size={17} /></button>
        <button type="button" aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-white/15" onClick={toggleFullscreen}>{fullscreen ? <Minimize size={17} /> : <Maximize size={17} />}</button>
      </div>

      <p className="pointer-events-auto absolute bottom-0 right-0 z-30 max-w-full rounded-tl-lg bg-[#0b1620]/80 px-2 py-1 text-right text-[11px] leading-tight text-white">
        {embedded ? <a href="https://www.taishgaming.com/map" className="font-semibold underline">Map by Taish Gaming</a> : "Map by Taish Gaming"}, based on Rockstar’s game map. Data: <a href="https://map.gtadb.org/" className="underline">GTADB</a> (<a href="https://creativecommons.org/licenses/by/4.0/" className="underline">CC BY 4.0</a>)
      </p>
    </div>
  );
}
