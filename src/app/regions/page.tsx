import { SiteShell } from "@/components/shells";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { REGION_PAGES, ROCKSTAR_LEONIDA_MAP_URL, ROCKSTAR_LEONIDA_PLACES_URL } from "@/lib/regions";

export const metadata: Metadata = {
  alternates: { canonical: "/regions" },
  openGraph: { type: "website", url: "/regions", images: [{ url: "/img/taish-location-guide.jpg", alt: "Taish Gaming location guide illustration" }] },
  title: "GTA 6 Leonida: All Six Regions & Map",
  description:
    "Explore Rockstar's six named GTA VI regions, from Vice City to Mount Kalaga, with official descriptions separated from unconfirmed map details.",
};

export default function RegionsHubPage() {
  return (
    <SiteShell>
      <main className="on-dark min-h-screen bg-[#000713] text-white">
        <section className="container-site px-4 pt-12 pb-8">
          <h1>GTA 6 Regions</h1>
          <p className="mt-3 max-w-3xl text-white/70">
            Rockstar highlights six Leonida destinations, from Vice City to
            Mount Kalaga, in <a href={ROCKSTAR_LEONIDA_PLACES_URL} className="underline text-white">Only in Leonida</a>.
            Rockstar also offers an <a href={ROCKSTAR_LEONIDA_MAP_URL} className="underline text-white">official printable Leonida map</a>.
            Region boundaries on our interactive map follow the county names on Rockstar’s map.
          </p>
          <p className="mt-3 max-w-3xl text-white/70">
            Vice City is the big city on the coast. The Leonida Keys are the
            islands where Jason&apos;s story begins, and Grassrivers is the
            swamp. Port Gellhorn is a run-down coast of cheap motels, Ambrosia
            grew up around the Allied Crystal sugar refinery, and Mount Kalaga
            is the wild backcountry. Open a region for Rockstar&apos;s own
            description and the places and people shown there.
          </p>
          <p className="mt-4 text-sm text-white/70">
            See all six on the{" "}
            <Link href="/map" className="underline text-white">
              GTA 6 map
            </Link>
            .
          </p>
        </section>
        <section className="container-site px-4 pb-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGION_PAGES.map((region) => (
              <Link
                key={region.slug}
                href={`/regions/${region.slug}`}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-white/30"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={region.hero}
                    alt={region.heroAlt}
                    fill
                    className="object-cover transition duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h2>{region.name}</h2>
                  <p className="mt-1 text-sm text-white/60">
                    {region.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/50">
            The region guides summarize Rockstar’s location profiles and
            link to the evidence for individual landmarks and claims.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
