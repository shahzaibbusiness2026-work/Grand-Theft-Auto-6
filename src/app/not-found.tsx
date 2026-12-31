import Link from "next/link";
import {
  Home,
  Map as MapIcon,
  Car,
  Newspaper,
} from "lucide-react";
import { SiteShell } from "@/components/shells";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeImage } from "@/components/theme-image";

const links = [
  { icon: Home, title: "Home", desc: "Start again from the front page", href: "/" },
  { icon: MapIcon, title: "Map", desc: "Named places across Leonida", href: "/map" },
  { icon: Car, title: "Vehicles", desc: "Speeds, prices and locations", href: "/vehicles" },
  { icon: Newspaper, title: "News", desc: "What changed in the game", href: "/news" },
];

export default function NotFound() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden" aria-labelledby="not-found-title">
        <ThemeImage
          dark="/img/hero-dark.jpg"
          light="/img/hero-light.jpg"
          alt="GTA 6 Vice City artwork"
          role="presentation"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="container-site relative flex flex-col items-center pt-20 text-center">
          <h1 id="not-found-title" className="text-white">We can&apos;t find that page</h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85">
            The link may be old, or the page has moved. Search for it, or start from one of these.
          </p>

          <form action="/news" method="GET" className="mt-8 flex w-full max-w-lg gap-2" role="search" aria-label="Search the site">
            <label htmlFor="search-404" className="sr-only">
              Search the site
            </label>
            <Input
              id="search-404"
              name="q"
              placeholder="Car, gun, place or guide"
              className="h-12"
            />
            <Button size="lg" type="submit" className="shrink-0">
              Search
            </Button>
          </form>

          <div className="mt-12 grid w-full grid-cols-1 gap-4 pb-4 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((l) => (
              <Link
                key={l.title}
                href={l.href}
                className="card-surface flex flex-col items-center gap-3 px-4 py-7 text-center transition-colors hover:border-accent/60"
              >
                <span className="icon-tile h-12 w-12 rounded-full border border-accent/50 bg-accent/10 text-accent">
                  <l.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-bold">{l.title}</span>
                <span className="text-[13px] text-muted-foreground">{l.desc}</span>
              </Link>
            ))}
          </div>

          <div className="card-surface mb-16 mt-8 flex w-full flex-col items-center justify-between gap-5 p-6 md:flex-row">
            <div className="flex items-center gap-4">
              <div className="text-left">
                <h3>Still can&apos;t find it?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us which link was broken and we will fix it.
                </p>
              </div>
            </div>
            <Link href="/contact">
              <Button variant="outline" className="shrink-0">
                Write to us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
