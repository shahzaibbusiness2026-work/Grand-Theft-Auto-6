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
      <main className="min-h-screen bg-[#000713] text-white">
        <section className="container-site px-4 pt-12 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#34D399]">
            Leonida
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
            GTA 6 Regions
          </h1>
          <p className="mt-3 max-w-3xl text-white/70">
            Rockstar highlights six Leonida destinations, from Vice City to
            Mount Kalaga, in <a href={ROCKSTAR_LEONIDA_PLACES_URL} className="underline text-white">Only in Leonida</a>.
            Rockstar also offers an <a href={ROCKSTAR_LEONIDA_MAP_URL} className="underline text-white">official printable Leonida map</a>.
            Our fan-map positions and detailed boundaries remain provisional.
          </p>
          <p className="mt-3 max-w-3xl text-white/70">
            The six regions are Vice City — Rockstar&apos;s sun and fun capital
            of America; the Leonida Keys, a tropical archipelago where
            Jason&apos;s story begins; Grassrivers, the untamable jewel of
            Leonida&apos;s crown; Port Gellhorn, the forgotten coast of cheap
            motels and shut-down attractions; Ambrosia, the industrial heart
            built around the Allied Crystal sugar refinery; and Mount Kalaga,
            the state&apos;s wild backwoods. Each region page quotes
            Rockstar&apos;s own description and lists the places, people and
            details the trailers and official material actually confirm.
          </p>
          <p className="mt-4 text-sm text-white/70">
            Explore the{" "}
            <Link href="/map" className="underline text-white">
              GTA 6 map
            </Link>{" "}
            with provisional pins and device-local notes. Pin placement is
            separate from Rockstar&apos;s confirmed destination names.
            {" "}Our <Link href="/guides/vice-city-map-guide" className="underline text-white">Leonida map guide</Link> explains
            how the named destinations relate to the available official evidence.
          </p>
        </section>
        <section className="container-site px-4 pb-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGION_PAGES.map((region) => (
              <Link
                key={region.slug}
                href={`/regions/${region.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-white/30"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={region.hero}
                    alt={region.heroAlt}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#34D399]">
                    Rockstar confirmed
                  </p>
                  <h2 className="mt-1 text-xl font-bold">{region.name}</h2>
                  <p className="mt-1 text-sm text-white/60">
                    {region.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/50">
            Region descriptions are Rockstar’s own words from the official
            “Only in Leonida” page. Everything else on each region page is
            labelled by its evidence tier.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
