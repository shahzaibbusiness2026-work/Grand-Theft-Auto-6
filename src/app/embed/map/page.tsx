import type { Metadata } from "next";
import { LeonidaBlipMap } from "@/components/leonida-blip-map";
import { getMapMarkers } from "@/lib/services/map";

/**
 * The map that other sites show with the code from /map. Deliberately bare:
 * no site header, no cookies, and noindex so copies never appear in search.
 */
export const metadata: Metadata = {
  title: "GTA 6 Interactive Map",
  robots: { index: false, follow: false },
};

export default async function EmbedMapPage({ searchParams }: { searchParams: Promise<{ place?: string | string[] }> }) {
  const { place } = await searchParams;
  return (
    <main className="h-dvh w-full overflow-hidden">
      <LeonidaBlipMap embedded markers={await getMapMarkers()} initialPlace={typeof place === "string" ? place : undefined} />
    </main>
  );
}
