import Link from "next/link";
import { CommunityMapWorkspace } from "@/components/community-map-workspace";
import { MapExplorerWorkspace } from "@/components/map-explorer-workspace";
import { applyCommunityOverrides } from "@/lib/community-map";
import { explorerPlaces, type ExplorerMode } from "@/lib/map-explorer";
import type { AdminMapMarker } from "@/lib/admin-store";
import { ROCKSTAR_LEONIDA_MAP_URL } from "@/lib/regions";
import { viceCityExplorerPlaces } from "@/lib/vice-city-map";
export function MapClient({ view, initialPlace, markers = [], embedded = false }: {
  view: ExplorerMode | "planner";
  initialPlace?: string;
  markers?: AdminMapMarker[];
  embedded?: boolean;
}) {
  const current = applyCommunityOverrides(markers);
  const positioned = current.filter((item) => item.position);
  const named = positioned.filter((item) => !item.name.startsWith("Unnamed "));
  const viceCity = view === "vice-city";
  const places = view === "planner" ? [] : explorerPlaces(current);
  return (
    <div>
      <header className="container-site pt-4 sm:pt-6 pb-4 space-y-3">
        <nav
          aria-label="Breadcrumb"
          className="hidden sm:block text-sm text-muted-foreground"
        >
          <Link href="/" className="underline">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <span>GTA 6 map</span>
        </nav>
        <h1 className="font-display text-2xl sm:text-4xl font-black">
          GTA 6 Interactive Map: Leonida & Vice City
        </h1>
        {viceCity ? (
          <p className="max-w-3xl text-sm text-muted-foreground">
            Zoom into Vice City’s streets, beaches and landmarks in a flat 2D view. The street layout and pin positions use the community reconstruction. <a href={ROCKSTAR_LEONIDA_MAP_URL} className="font-semibold text-primary underline">Get Rockstar’s official printable map</a>.
          </p>
        ) : view === "explore" ? (
          <p className="max-w-3xl text-sm text-muted-foreground">
            Explore Leonida’s community-mapped roads, towns and islands. <a href={ROCKSTAR_LEONIDA_MAP_URL} className="font-semibold text-primary underline">Get Rockstar’s official printable map</a>.
          </p>
        ) : (
          <p className="max-w-3xl text-sm text-muted-foreground">
            Browse {named.length.toLocaleString("en-US")} named community locations and manage your planning pins. Community positions are estimates.
          </p>
        )}
        {!embedded && <nav aria-label="Leonida map sources" className="flex flex-wrap gap-2">
          <Link href="/map" scroll={false} aria-current={view === "explore" ? "page" : undefined}
            className="rounded-lg border border-border px-3 py-2 text-sm font-semibold aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">Leonida map</Link>
          <Link href="/map?view=vice-city" scroll={false} aria-current={viceCity ? "page" : undefined}
            className="rounded-lg border border-border px-3 py-2 text-sm font-semibold aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">Vice City</Link>
          <Link href="/map?view=community" scroll={false} aria-current={view === "planner" ? "page" : undefined}
            className="rounded-lg border border-border px-3 py-2 text-sm font-semibold aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">Map planner</Link>
        </nav>}
      </header>
      <section
        className="container-site pb-8"
        aria-label="Interactive Leonida map"
      >
        {view !== "planner" ? (
          <MapExplorerWorkspace key={`${view}:${initialPlace ?? ""}`} mode={view} initialPlace={initialPlace}
            places={viceCity ? viceCityExplorerPlaces(places) : places} />
        ) : <CommunityMapWorkspace markers={markers} />}
      </section>
      
      
    </div>
  );
}
