import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const VIEWS = [
  { href: "/map?view=vice-city", label: "Vice City" },
  { href: "/map?view=search", label: "Search places" },
  { href: "/map?view=community", label: "My pins" },
];

/**
 * Homepage map: a picture that opens /map. The live map used to load here, with
 * its 6,545 locations (1.36 MB of JSON), which made the section slow to appear.
 */
export function HomeMapPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <Link
        href="/map"
        className="group relative block aspect-[4/5] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:aspect-[16/9] lg:aspect-[21/9]"
      >
        <Image
          src="/maps/gtadb-official-day/preview.webp"
          alt="Map of Leonida with Vice City on the east coast"
          fill
          sizes="(min-width: 1280px) 1240px, 100vw"
          className="object-cover object-[50%_52%]"
        />
        <span className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-lg group-hover:underline sm:bottom-6 sm:left-6">
          Open the interactive map
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <nav aria-label="Map views" className="flex flex-wrap gap-2">
          {VIEWS.map((view) => (
            <Link
              key={view.href}
              href={view.href}
              className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-sm font-semibold hover:border-primary"
            >
              {view.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-muted-foreground">
          Map artwork © Rockstar Games. Tiles by{" "}
          <a className="underline" href="https://map.gtadb.org/" target="_blank" rel="noopener noreferrer">
            GTADB
          </a>
          ,{" "}
          <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
            CC BY 4.0
          </a>
          , cropped.
        </p>
      </div>
    </div>
  );
}
