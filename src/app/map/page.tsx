import { Metadata } from "next";
import { SiteShell } from "@/components/shells";
import { MapClient } from "./map-client";
import { getSiteSettings } from "@/lib/services/settings";
import { FeatureDisabled } from "@/components/feature-disabled";
import { getMapMarkers } from "@/lib/services/map";
import { MapGuide } from "./map-guide";
import { MAP_OVERVIEW, mapView } from "@/lib/map-explorer";

const title = "GTA 6 Map: Interactive Leonida Map with 2,000+ Locations";
const description =
  "Interactive GTA 6 map of Leonida with 2,000+ named locations: gun stores, mod shops, safehouses, banks and more. Zoom into Vice City and share any spot.";

export const metadata: Metadata = {
  // Absolute title: the title (56 chars; leads with "GTA 6 Map", Bing's
  // top query, which landed on the homepage in the 23 Dec 2026 audit) must render without the
  // " | Taish Gaming" suffix, which would push it to 73 chars and truncate.
  // og/twitter titles keep the same string.
  title: { absolute: title },
  description,
  alternates: { canonical: "/map" },
  openGraph: { type: "website",
    url: "/map",
    title,
    description,
    images: [
      {
        url: MAP_OVERVIEW,
        alt: "GTA 6 map of Leonida drawn by Taish Gaming",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [MAP_OVERVIEW],
  },
};

type MapPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function MapPage({ searchParams }: MapPageProps) {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  if (!(settings.publicToolToggles ?? []).includes("map_tool")) {
    return (
      <SiteShell>
        <FeatureDisabled title="Interactive Map" />
      </SiteShell>
    );
  }
  const view = mapView(params);
  const initialPlace = [params.item, params.place].find((value) => typeof value === "string") as string | undefined;
  return (
    <SiteShell>
      <link
        rel="preload"
        as="image"
        href={MAP_OVERVIEW}
        fetchPriority="high"
      />
      <MapClient view={view} initialPlace={initialPlace} markers={await getMapMarkers()} />
      {view === "full" && <MapGuide />}
    </SiteShell>
  );
}
