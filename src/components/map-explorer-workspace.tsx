"use client";

import {
  ArrowUp,
  Maximize,
  Minimize,
  Minus,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import {
  explorerPins, findExplorerPlace, keepMapVisible, mapFit, MAP_CANVAS, MAP_MAX_ZOOM, MAP_OVERVIEW,
  searchExplorerPlaces, zoomAt,
} from "@/lib/map-explorer";
import type { ExplorerMode, ExplorerPlace, MapCamera, MapPoint, MapSize } from "@/lib/map-explorer";
import { explorerLocationSymbol, normalizeMapType } from "@/lib/map-icons";
import { ROCKSTAR_LEONIDA_MAP_URL } from "@/lib/regions";
import { LeonidaVectorMap, type MapBaseStyle, type MapPin } from "./leonida-vector-map";
import { MapStyleSwitch } from "./map-style-switch";
import styles from "./map-explorer.module.css";

type Place = ExplorerPlace;
const center = ({ width, height }: MapSize) => ({ x: width / 2, y: height / 2 });
const midpoint = (a: MapPoint, b: MapPoint) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: MapPoint, b: MapPoint) => Math.hypot(a.x - b.x, a.y - b.y);

function PlaceImage({ place, frameSide, className = "" }: { place: Place; frameSide: number; className?: string }) {
  const position = (value: number) =>
    100 * Math.max(0, Math.min(MAP_CANVAS - frameSide, value - frameSide / 2)) /
    (MAP_CANVAS - frameSide);
  return (
    <span
      role="img"
      aria-label={place.preview?.imageAlt ?? `${place.name} on the Leonida community map`}
      className={`block aspect-square w-full rounded-lg bg-[#2C66A5] bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${MAP_OVERVIEW})`,
        backgroundSize: `${MAP_CANVAS / frameSide * 100}%`,
        backgroundPosition: `${position(place.x)}% ${position(place.y)}%`,
      }}
    />
  );
}

function PlacePreview({ place, frameSide }: { place: Place; frameSide: number }) {
  const { preview } = place;
  return (
    <div className="space-y-2 px-2 pb-3 pt-2 text-xs">
      <figure className="space-y-1">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <PlaceImage place={place} frameSide={frameSide} className="absolute inset-x-0 top-1/2 -translate-y-1/2" />
        </div>
        <figcaption className="text-muted-foreground">Community map crop</figcaption>
      </figure>
      {preview && <>
        <p>{preview.directions}</p>
        {preview.posterGrid && (
          <p><a className="font-semibold text-primary underline" href={ROCKSTAR_LEONIDA_MAP_URL}>Rockstar poster grid</a>{" "}{preview.posterGrid}</p>
        )}
        {(!preview.posterGrid || preview.guide.href !== ROCKSTAR_LEONIDA_MAP_URL) && (
          <a className="block font-semibold text-primary underline" href={preview.guide.href}>{preview.guide.label}</a>
        )}
      </>}
      {preview?.screenshots && (
        <a className="block font-semibold text-primary underline" href={preview.screenshots.href}>{preview.screenshots.label}</a>
      )}
    </div>
  );
}

function placeCamera(place: Place, size: MapSize, fallback: MapCamera) {
  const zoom = Math.max(fallback.zoom, 3);
  const { x, y } = center(size);
  return keepMapVisible({ x: x - place.x * zoom, y: y - place.y * zoom, zoom }, size);
}

export function MapExplorerWorkspace({ initialPlace, places, mode = "explore" }: {
  initialPlace?: string;
  places: Place[];
  mode?: ExplorerMode;
}) {
  const viceCity = mode === "vice-city";
  const mapName = viceCity ? "Vice City street map" : "Leonida community map";
  const frameSide = viceCity ? 90 : 130;
  const [place, setPlace] = useState(() => initialPlace ? findExplorerPlace(places, initialPlace) : undefined);
  const [query, setQuery] = useState(() => initialPlace && !place ? initialPlace.replaceAll("-", " ") : "");
  const [size, setSize] = useState<MapSize>({ width: 0, height: 0 });
  const [camera, setCamera] = useState<MapCamera>();
  const [expanded, setExpanded] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [mapStyle, setMapStyle] = useState<MapBaseStyle>("satellite");
  const resultsList = useRef<HTMLDivElement>(null);
  const measuredSize = useRef(size);
  const pointers = useRef(new Map<number, MapPoint>());
  const fit = mapFit(size, mode);
  const view = camera ?? (place ? placeCamera(place, size, fit) : fit);
  const results = useMemo(() => searchExplorerPlaces(places, query), [places, query]);
  const featured = useMemo(() => places.filter(({ id }) => !id.startsWith("gtadb-")), [places]);
  const visibleResults = place ? [place, ...results.filter(({ id }) => id !== place.id)] : results;
  const pins = explorerPins(query.trim() || view.zoom > fit.zoom * (viceCity ? 1.45 : 2)
    ? results : featured, view, size, place);
  // Symbol above the point, and its name below when it shows one.
  const covered = pins.map(({ id, name, x, y }): MapPin => {
    const labelled = place?.id === id || (viceCity && !id.startsWith("gtadb-"));
    return { id, name, x, y, box: labelled ? [-54, -46, 54, 34] : [-22, -46, 22, 2] };
  });

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const next = { width: element.clientWidth, height: element.clientHeight };
      const last = measuredSize.current;
      measuredSize.current = next;
      setSize(next);
      setCamera((previous) => {
        if (!previous || previous.zoom <= mapFit(last, mode).zoom) return undefined;
        const adjusted = {
          ...previous,
          x: previous.x + (next.width - last.width) / 2,
          y: previous.y + (next.height - last.height) / 2,
        };
        const minimum = mapFit(next, mode).zoom;
        return keepMapVisible(zoomAt(adjusted, adjusted.zoom, center(next), minimum), next);
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey && document.activeElement !== element) return;
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const multiplier = event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? size.height : 1;
      const delta = Math.max(-160, Math.min(160, event.deltaY * multiplier));
      setCamera((previous) => {
        const current = previous ?? view;
        return keepMapVisible(zoomAt(current, current.zoom * Math.exp(-delta * 0.004), point, fit.zoom), size);
      });
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [fit.zoom, size, view]);

  useEffect(() => {
    const fullscreenChanged = () => setNativeFullscreen(document.fullscreenElement === shell.current);
    document.addEventListener("fullscreenchange", fullscreenChanged);
    return () => document.removeEventListener("fullscreenchange", fullscreenChanged);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  function selectPlace(next?: Place, centerPlace = true) {
    setPlace(next);
    setCamera(next ? (centerPlace ? placeCamera(next, size, fit) : view) : undefined);
    if (next && resultsList.current) resultsList.current.scrollTop = 0;
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("place", next.id);
    else url.searchParams.delete("place");
    window.history.replaceState(null, "", url);
    if (next && centerPlace && window.matchMedia("(max-width: 1023px)").matches) {
      canvas.current?.scrollIntoView({ block: "start" });
    }
  }

  function zoomBy(factor: number) {
    setCamera((previous) => {
      const current = previous ?? view;
      return keepMapVisible(zoomAt(current, current.zoom * factor, center(size), fit.zoom), size);
    });
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointers.current.set(event.pointerId, { x: event.clientX - rect.left, y: event.clientY - rect.top });
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({ preventScroll: true });
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const other = Array.from(pointers.current.entries()).find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, point);
    const from = other ? midpoint(previous, other) : previous;
    const to = other ? midpoint(point, other) : point;
    const ratio = other ? distance(point, other) / Math.max(1, distance(previous, other)) : 1;
    setCamera((last) => {
      const current = last ?? view;
      const next = zoomAt(current, current.zoom * ratio, from, fit.zoom);
      return keepMapVisible({ ...next, x: next.x + to.x - from.x, y: next.y + to.y - from.y }, size);
    });
  }

  function endPointer(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "+" || event.key === "=" || event.key === "-") {
      event.preventDefault();
      zoomBy(event.key === "-" ? 0.75 : 1.33);
    } else if (event.key === "0") {
      event.preventDefault();
      selectPlace();
    } else {
      const offsets: Record<string, MapPoint> = {
        ArrowUp: { x: 0, y: 65 }, ArrowDown: { x: 0, y: -65 },
        ArrowLeft: { x: 65, y: 0 }, ArrowRight: { x: -65, y: 0 },
      };
      const offset = offsets[event.key];
      if (!offset) return;
      event.preventDefault();
      setCamera((previous) => {
        const current = previous ?? view;
        return keepMapVisible({ ...current, x: current.x + offset.x, y: current.y + offset.y }, size);
      });
    }
  }

  async function toggleFullscreen() {
    if (expanded) setExpanded(false);
    else if (nativeFullscreen) await document.exitFullscreen();
    else if (shell.current?.requestFullscreen) {
      try { await shell.current.requestFullscreen(); }
      catch { setExpanded(true); }
    } else setExpanded(true);
  }

  const fullscreen = expanded || nativeFullscreen;
  return (
    <div
      ref={shell}
      className={`flex flex-col overflow-auto border border-border bg-background lg:flex-row ${expanded ? "fixed inset-0 z-[100]" : fullscreen ? "h-full w-full" : "rounded-xl"}`}
    >
      <div className={`relative min-w-0 grow overflow-hidden bg-[#2c66a5] ${fullscreen ? "min-h-[58dvh] lg:min-h-0" : "h-[50dvh] min-h-[360px] lg:h-[72dvh] lg:min-h-[560px]"}`}>
        <div
          ref={canvas}
          tabIndex={0}
          role="region"
          aria-label={`${mapName}. Use arrows to pan, plus and minus to zoom, or zero to reset.`}
          className="absolute inset-0 scroll-mt-20 touch-none cursor-grab overflow-hidden focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-white active:cursor-grabbing"
          onKeyDown={handleKey}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onLostPointerCapture={endPointer}
          onDoubleClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
            setCamera(keepMapVisible(zoomAt(view, view.zoom * 1.65, point, fit.zoom), size));
          }}
        >
          {size.width > 0 ? (
            <div
              className="pointer-events-none absolute left-0 top-0 origin-top-left"
              style={{ width: MAP_CANVAS, height: MAP_CANVAS, transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.zoom})` }}
            >
              <LeonidaVectorMap zoom={view.zoom} pan={view} viewport={size} base={mapStyle} pins={covered} />
              {pins.map((pin) => {
                const symbol = explorerLocationSymbol(pin.name, pin.types);
                const Icon = symbol.icon;
                const selected = place?.id === pin.id;
                return (
                  <button key={pin.id} type="button"
                    className={`pointer-events-auto absolute grid h-11 w-11 cursor-pointer place-items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${selected ? "z-20" : "z-10"}`}
                    data-map-pin={pin.id}
                    data-symbol={symbol.id}
                    title={`${pin.name} · ${symbol.label}`}
                    aria-label={`Show ${pin.name} on map`}
                    aria-pressed={selected}
                    style={{ left: pin.x, top: pin.y, transform: `translate(-50%, -100%) scale(${1 / view.zoom})`, transformOrigin: "bottom center" }}
                    onPointerDown={(event) => event.stopPropagation()}
                    onDoubleClick={(event) => event.stopPropagation()}
                    onClick={() => selectPlace(pin, false)}
                  >
                    <span className={`${styles.symbol} ${styles.pin}`} data-tone={symbol.tone}>
                      <Icon size={21} strokeWidth={2.25} aria-hidden />
                    </span>
                    {(selected || (viceCity && !pin.id.startsWith("gtadb-"))) && (
                      <span aria-hidden className={`pointer-events-none absolute left-1/2 top-11 w-max max-w-[106px] -translate-x-1/2 rounded-md bg-[#102531]/95 px-1.5 py-0.5 text-center text-[11px] font-semibold leading-tight text-white ${selected ? "" : "hidden lg:block"}`}>
                        {pin.name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- same picture the map opens with
            <img src={MAP_OVERVIEW} alt="Map of Leonida, the state in GTA 6, drawn by Taish Gaming" fetchPriority="high"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain p-3" />
          )}
        </div>
        {viceCity && (
          <span aria-label="North is up" className="pointer-events-none absolute left-3 top-3 grid h-10 w-10 place-content-center justify-items-center rounded-lg bg-[#10282e] text-[10px] font-bold leading-none text-white">
            <ArrowUp size={15} aria-hidden /> N
          </span>
        )}
        <div className="absolute right-3 top-3 flex gap-1 rounded-xl border border-white/20 bg-[#10282e] p-1.5 text-white lg:grid">
          <button type="button" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/15 disabled:opacity-40" aria-label="Zoom in" onClick={() => zoomBy(1.33)} disabled={view.zoom >= MAP_MAX_ZOOM}><Plus size={20} /></button>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/15 disabled:opacity-40" aria-label="Zoom out" onClick={() => zoomBy(0.75)} disabled={view.zoom <= fit.zoom}><Minus size={20} /></button>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/15" aria-label="Reset map view" onClick={() => selectPlace()}><RotateCcw size={18} /></button>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-white/15" aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</button>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end gap-2 text-xs font-medium text-white">
          <MapStyleSwitch value={mapStyle} onChange={setMapStyle} />
          {place && <p className="rounded-md bg-[#10282e] px-2 py-1 text-[#b7e4e3]">{place.name}</p>}
        </div>
      </div>
      <aside aria-label={`Search the ${mapName}`} className={`flex w-full shrink-0 flex-col border-t border-border p-4 lg:w-[20rem] lg:border-l lg:border-t-0 ${fullscreen ? "max-h-[42dvh] lg:max-h-none" : "max-h-[440px] lg:max-h-[72dvh]"}`}>
        <label className="mb-2 text-sm font-semibold" htmlFor="leonida-map-search">Find a place</label>
        <div className="relative">
          <Search aria-hidden size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input id="leonida-map-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter" && query.trim() && results[0]) selectPlace(results[0]); }}
            className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3 text-base" placeholder={viceCity ? "Search Vice City" : "Search Leonida"} />
        </div>
        <p className="py-2 text-xs text-muted-foreground">
          Pins use community estimates. Thumbnails show the surrounding map area.
        </p>
        <div ref={resultsList} className="min-h-[5rem] overflow-y-auto overscroll-contain">
          {results.length === 0 && <p className="py-3 text-sm">No matching places. Try a nearby town or landmark.</p>}
          <ul>
            {visibleResults.slice(0, 48).map((item) => {
              const symbol = explorerLocationSymbol(item.name, item.types);
              const unconfirmed = item.types.some((type) => normalizeMapType(type) === "unconfirmed");
              const Icon = symbol.icon;
              return (
                <li key={item.id} className="border-b border-border last:border-b-0">
                  <button type="button" aria-label={item.name} aria-pressed={place?.id === item.id}
                    aria-describedby={`map-detail-${item.id}`}
                    className="flex min-h-[64px] w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm font-medium hover:bg-muted aria-pressed:bg-muted"
                    onClick={() => selectPlace(item)}
                  >
                    <span className="w-12 shrink-0"><PlaceImage place={item} frameSide={frameSide} /></span>
                    <span className="grow">
                      {item.name}
                      <small id={`map-detail-${item.id}`} className="block text-muted-foreground">
                        {item.preview?.pinLabel || item.area || symbol.label}
                        {unconfirmed && <span className="block">Unverified community listing</span>}
                      </small>
                    </span>
                    <span className={`${styles.symbol} ${styles.resultSymbol}`} data-tone={symbol.tone} title={symbol.label}>
                      <Icon size={16} strokeWidth={2.25} aria-hidden />
                    </span>
                  </button>
                  {place?.id === item.id && <PlacePreview place={item} frameSide={frameSide} />}
                </li>
              );
            })}
          </ul>
        </div>
        <p role="status" className="sr-only">{place ? `Showing ${place.name}` : `${results.length} map places`}</p>
      </aside>
    </div>
  );
}
