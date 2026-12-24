import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/shells";
import { WILDLIFE_PAGES } from "@/lib/wildlife";
import type { EvidenceTier } from "@/lib/gta-world";
import { serializeJsonLd } from "@/lib/utils";
import { SafeImage } from "@/components/safe-image";

export const metadata: Metadata = {
  title: "GTA 6 Animals: Wildlife List & Locations",
  description:
    "GTA 6 has more than 170 animal species. See where to find alligators, crocodiles, deer, bears, flamingos and sea turtles, and how hunting works.",
  alternates: { canonical: "/wildlife" },
  openGraph: { type: "website", url: "/wildlife", images: [{ url: "/img/taish-coastal-skyline.jpg", alt: "Taish Gaming coastal skyline illustration" }] },
};

const GAME_INFORMER = "https://gameinformer.com/exclusive/2026/09/28/exclusive-grand-theft-auto-vi-includes-over-170-animal-species";
const KEENGAMER_HUNTING = "https://www.keengamer.com/articles/guides/gta-6-hunting-guide-all-61-hunting-animals-and-locations/";

const ANIMAL_LOCATIONS = [
  { animal: "American alligator", where: "Grassrivers and the Atlee River, in the water and in long grass", source: "All Things How", href: "https://allthings.how/?p=366656" },
  { animal: "American crocodile", where: "Salt-water coast in the tropical south", source: "Dexerto", href: "https://www.dexerto.com/wikis/gta-6/animals/hunting-animals/american-crocodile/" },
  { animal: "Deer, bears and foxes", where: "Mount Kalaga National Park", source: "KeenGamer", href: KEENGAMER_HUNTING },
  { animal: "Flamingos", where: "Wetlands, as in Trailer 1", source: "Rockstar Trailer 1", href: "https://www.rockstargames.com/VI/trailer-1" },
  { animal: "Sea turtles and reef fish", where: "Around the Leonida Keys", source: "Rockstar screenshots", href: "https://www.rockstargames.com/VI/media/screenshots" },
] as const;

const TIER_STYLES: Record<EvidenceTier, string> = {
  "Rockstar confirmed":
    "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  "Observed in official media":
    "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
  "Community identification":
    "border-amber-400/40 bg-amber-400/10 text-amber-300",
};

export default function WildlifeHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.taishgaming.com/" },
      { "@type": "ListItem", position: 2, name: "GTA 6 Wildlife", item: "https://www.taishgaming.com/wildlife" },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="bg-[#000713] text-white">
        <div className="container-site py-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/60"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">GTA 6 Wildlife</span>
          </nav>

          <header className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-300">
              GTA VI Wildlife
            </p>
            <h1 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">
              GTA 6 Animals and Wildlife
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              GTA 6 has more than 170 animal species, according to{" "}
              <a href={GAME_INFORMER} className="font-bold text-white underline">Game Informer</a>.
              Alligators live in the Grassrivers wetlands, crocodiles keep to the
              southern coast, and deer and bears are in Mount Kalaga.
            </p>
          </header>

          <section aria-labelledby="animal-locations" className="mt-8 max-w-4xl">
            <h2 id="animal-locations" className="text-xl font-bold">Where to find animals in GTA 6</h2>
            <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
              <table role="table" className="w-full text-left text-sm">
                <thead className="bg-white/5 text-white/70">
                  <tr>
                    <td role="columnheader" className="px-4 py-3 font-semibold">Animal</td>
                    <td role="columnheader" className="px-4 py-3 font-semibold">Where to look</td>
                  </tr>
                </thead>
                <tbody>
                  {ANIMAL_LOCATIONS.map((row) => (
                    <tr key={row.animal} className="border-t border-white/10">
                      <td role="rowheader" className="px-4 py-3 align-top font-semibold text-white">{row.animal}</td>
                      <td className="px-4 py-3 text-white/75">
                        {row.where} (
                        <a href={row.href} className="underline" rel="noopener noreferrer" target="_blank">{row.source}</a>)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="hunting" className="mt-8 max-w-3xl">
            <h2 id="hunting" className="text-xl font-bold">How hunting works</h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Hunting opens up through Bret Vogel. His requests then show as purple
              markers on your map, and a request for one animal only counts that
              animal. Keep the carcass clean, because it sells for more. Fishing in
              free roam is catch-and-release and pays nothing. For weapons and the
              crocodile request, read the{" "}
              <Link href="/news/vice-city-wildlife-ecosystem" className="font-bold text-white underline">
                alligator and crocodile guide
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="species" className="mt-8 max-w-3xl">
            <h2 id="species" className="text-xl font-bold">Which animals are in GTA 6?</h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Game Informer’s count includes more than 60 birds and more than 30 land
              mammals. Some animals are tracked as Rare, Discoverable or Legendary.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-white/75">
              <li><strong className="text-white">In the water:</strong> manatees, several shark species, whales, rays and jellyfish. Rockstar’s footage also shows dolphins, a sea turtle, reef fish and an eel near the Keys.</li>
              <li><strong className="text-white">Birds:</strong> American flamingos and brown pelicans are named.</li>
              <li><strong className="text-white">Invasive species:</strong> green iguanas, cane toads, feral cats and rhesus macaques.</li>
              <li><strong className="text-white">Pets:</strong> dogs walk with their owners, and Jason can pet one.</li>
            </ul>
          </section>

          <h2 className="mt-10 text-xl font-bold">Animals seen in Rockstar’s trailers</h2>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {WILDLIFE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/wildlife/${page.slug}`}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-white/25"
              >
                <SafeImage
                  src={page.hero}
                  alt={page.heroAlt}
                  width={1200}
                  height={675}
                  className="h-auto w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold leading-snug text-white group-hover:underline">
                      {page.name}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${TIER_STYLES[page.tier]}`}
                    >
                      {page.tier}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {page.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </SiteShell>
  );
}
