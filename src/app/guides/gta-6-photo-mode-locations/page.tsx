import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/shells";
import { absoluteUrl, articleJsonLd } from "@/lib/page-metadata";
import { serializeJsonLd } from "@/lib/utils";

const path = "/guides/gta-6-photo-mode-locations";
const title = "GTA 6 Photo Mode: Controls & Photo Spots";
const description =
  "Open Photo Studio on PS5 and Xbox, find your saved screenshots, and frame three documented spots in Vice City, the Leonida Keys and Port Gellhorn.";
const reviewDate = "2026-11-29";
const image = "/img/world-evidence/gta-6-vice-city-beach-sunny-weather-trailer-1.webp";
const imageAlt = "Beachgoers, umbrellas and a lifeguard tower along the Vice City shoreline";
const trailer = "https://www.rockstargames.com/VI/trailer-1";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title,
    description,
    url: path,
    images: [{ url: image, alt: imageAlt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const locations = [
  {
    name: "Ocean Beach, Vice City",
    access: "Vice Beach street approach",
    directions: "Look for Podium Sports in Ocean Beach, then take the road east toward the sand. The sidewalk is a useful starting point before you move onto the beach.",
    shot: "Turn on the grid and line up the horizon. Lower the camera to put the shoreline in the foreground.",
    source: "PC Gamer’s retail Ocean Beach walkthrough",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-truffade-thrax-andrew-node-no-flusher/",
    region: "Vice City guide",
    regionHref: "/regions/vice-city",
  },
  {
    name: "Sherwin Boatworks, Southwind",
    access: "Early free-roam approach in the Leonida Keys",
    directions: "Follow Sunbelt Highway into Southwind. Look for the turnoff shared by Sherwin Boatworks and Chicki’s Tiki Bar. Start at the waterfront edge of the lot near the docks.",
    shot: "Frame the dock at an angle so it leads the eye toward the water. A boat or plane can be a subject if one is there when you arrive.",
    source: "PC Gamer’s retail Southwind route",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-first-plane-and-helicopter/",
    region: "Leonida Keys guide",
    regionHref: "/regions/leonida-keys",
  },
  {
    name: "Starlet Motel, Port Gellhorn",
    access: "Chapter 2 landmark, exterior shot",
    directions: "The story brings you to the Starlet Motel in Port Gellhorn. Look for the tall motel sign beside the building and set up outside.",
    shot: "Try a vertical frame with the sign above the roofline. If the neon is lit, reduce Highlights until the lettering is readable.",
    source: "PC Gamer’s retail Chapter 2 directions",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-missing-persons-locations/",
    region: "Port Gellhorn guide with the motel image",
    regionHref: "/regions/port-gellhorn",
  },
];

export default function PhotoModeGuide() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd({
            headline: title,
            description,
            url: absoluteUrl(path),
            image,
            dateModified: reviewDate,
            articleSection: "Guides",
          })),
        }}
      />
      <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 md:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Link href="/" className="underline">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/guides" className="underline">Guides</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Photo Mode</span>
        </nav>
        <header className="mt-6">
          <h1 className="font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            <Link href="/team" className="underline">Taish Gaming Editorial Team</Link>
            {" · Reviewed "}<time dateTime={reviewDate}>November 29, 2026</time>
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            GTA 6 calls its photo mode <strong>Photo Studio</strong>. Pause Story Mode and choose
            Photo Studio, or press <strong>Square on PS5</strong> or <strong>X on Xbox</strong> while paused.
            For a first shot, try the Ocean Beach shoreline, the docks at Southwind or the Starlet Motel sign.
          </p>
        </header>
        <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <a href="#photo-studio" className="underline">Photo Studio controls</a>
          <a href="#saved-photos" className="underline">Where photos are saved</a>
          <a href="#photo-locations" className="underline">Photo locations</a>
        </nav>
        <figure className="mt-6">
          <Image
            src={image}
            alt={imageAlt}
            width={1280}
            height={720}
            sizes="(max-width: 896px) 100vw, 832px"
            className="h-auto w-full rounded-xl border border-border"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            A Vice City beach in <a className="underline" href={trailer}>Rockstar Games’ Trailer 1</a> (00:23).
          </figcaption>
        </figure>

        <div className="article-body mt-6">
          <section aria-labelledby="photo-studio">
            <h2 id="photo-studio" className="scroll-mt-24">How to use Photo Studio</h2>
            <ol>
              <li>Press <strong>Options</strong> on PS5 or <strong>Menu</strong> on Xbox. Choose <strong>Photo Studio</strong> in the pause menu.</li>
              <li>Use the left stick to move the camera and the right stick to angle it. On PS5, <strong>L2/R2</strong> control zoom and <strong>L1/R1</strong> switch tabs. On Xbox, use the prompts for <strong>Zoom</strong> and <strong>Switch Tabs</strong>.</li>
              <li>Choose <strong>Hide UI</strong> to inspect the whole frame, then follow the <strong>Save Photo</strong> prompt. The PS5 menu shows <strong>Triangle</strong> to hide the controls and <strong>Cross</strong> to save.</li>
            </ol>
            <p>
              In <strong>Camera</strong>, set your aspect ratio and use Focus Distance to choose which subject
              stays sharp with Depth of Field on. <strong>Effects</strong> adjusts exposure and highlights,{" "}
              <strong>Lighting</strong> adds lights to the scene, <strong>Vehicle</strong> controls your
              vehicle’s lights, and <strong>Overlays</strong> adds filters or a vignette. These options are
              shown in <a href="https://howtovideogame.com/gta-6-photo-mode/">How To Video Game’s PS5 recording</a>.
              For the Xbox shortcut and examples of the lighting tools, see{" "}
              <a href="https://www.techradar.com/gaming/gta-6-players-hail-the-games-photo-mode-as-a-cinematography-simulator-pro-lighting-tools-help-capture-its-graphically-beautiful-world">TechRadar’s Photo Studio coverage</a>.
            </p>
          </section>

          <section aria-labelledby="saved-photos">
            <h2 id="saved-photos" className="scroll-mt-24">Where Photo Studio saves pictures</h2>
            <p>
              Look in <strong>Media Gallery</strong> on PS5 or in the <strong>Captures</strong> app on Xbox.
              If you used the in-game phone’s <strong>Camera</strong> app for a selfie, look in the phone’s{" "}
              <strong>Gallery</strong>. See{" "}
              <a href="https://gta.guide/gta-6/guides/photo-mode-where-photos-saved">GTA Guide’s save-location walkthrough</a>.
            </p>
            <p>
              If a shot fails to save, choose <strong>Hide UI</strong> and take a console screenshot. On PS5,
              press <strong>Create</strong> and choose <strong>Take Screenshot</strong>. On an Xbox Wireless
              Controller with the default capture mapping, tap <strong>Share</strong>. See{" "}
              <a href="https://www.playstation.com/en-ca/support/games/capture-ps5-gameplay-screenshots/">PlayStation’s capture instructions</a>
              {" and "}<a href="https://news.xbox.com/en-us/2022/03/09/march-2022-xbox-update/">Xbox’s Share button instructions</a>.
            </p>
          </section>

          <section aria-labelledby="photo-locations">
            <h2 id="photo-locations" className="scroll-mt-24">Three places to take GTA 6 photos</h2>
            <p>
              Use the landmarks to set a waypoint on your in-game map. The access notes come from retail
              walkthroughs. The framing suggestions are ideas you can try with the light in your session.
            </p>
            {locations.map((location) => (
              <div key={location.name} className="mt-4 rounded-xl border border-border bg-card px-5 pb-4 pt-1">
                <h3>{location.name}</h3>
                <p><strong>Access.</strong> {location.access}. {location.directions}</p>
                <p><strong>Shot idea.</strong> {location.shot}</p>
                <p><a href={location.url}>{location.source}</a>{" · "}<Link href={location.regionHref}>{location.region}</Link></p>
              </div>
            ))}
            <p>
              See the <Link href="/guides/vice-city-map-guide">Leonida map guide</Link> for more help finding a region
              or the <Link href="/controls">PS5 and Xbox controls reference</Link> for regular gameplay buttons.
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
