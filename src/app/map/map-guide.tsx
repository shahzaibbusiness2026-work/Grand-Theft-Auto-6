import Link from "next/link";

const REGIONS = [
  { name: "Vice City", href: "/regions/vice-city", where: "South-east coast. Find the airport first, then follow the bridges to Vice Beach." },
  { name: "Leonida Keys", href: "/regions/leonida-keys", where: "The island chain in the far south. Look for Southwind and Key Lento." },
  { name: "Grassrivers", href: "/regions/grassrivers", where: "Wetlands inland from the south-west coast, full of waterways and mangroves." },
  { name: "Port Gellhorn", href: "/regions/port-gellhorn", where: "West coast, just south of Draper Island. Chapter 2 is set here." },
  { name: "Ambrosia", href: "/regions/ambrosia", where: "Inland, near Route 35. The refinery is the easiest landmark." },
  { name: "Mount Kalaga", href: "/regions/mount-kalaga", where: "The national park in the north." },
];

/** Reading text under the full map: the page had 195 words (24 Dec 2026 audit). */
export function MapGuide() {
  return (
    <section aria-labelledby="map-guide" className="container-site max-w-4xl pb-12">
      <h2 id="map-guide" className="font-display text-2xl font-bold">Where each region is on the GTA 6 map</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-card text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3">Region</th>
              <th scope="col" className="px-4 py-3">How to find it</th>
            </tr>
          </thead>
          <tbody>
            {REGIONS.map((region) => (
              <tr key={region.name} className="border-t border-border">
                <th scope="row" className="px-4 py-3 align-top font-semibold">
                  <Link href={region.href} className="text-accent underline">{region.name}</Link>
                </th>
                <td className="px-4 py-3 text-muted-foreground">{region.where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold">Where does GTA 6 take place?</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        GTA 6 is set in Leonida, a fictional state based on Florida. Vice City is its main city, and the
        table above covers the other areas.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold">How to find gun stores, mod shops and safehouses</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Open the legend and leave on only the icons you need, such as Ammu-Nation or mod shops. Zoom in
        until nearby icons separate, then tap one for its name. If you know the name already, use{" "}
        <Link href="/map?view=search" className="text-accent underline">Search places</Link>. To look at the
        city’s streets on their own, open the{" "}
        <Link href="/map?view=vice-city" className="text-accent underline">Vice City map</Link>.
      </p>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Pins come from the GTADB community project, so check the in-game map before you set a waypoint for
        an active mission.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold">Where to download the official GTA 6 map</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Rockstar offers a free printable map of Leonida. Open its{" "}
        <a href="https://www.rockstargames.com/VI/media/artwork-wallpapers" className="text-accent underline" target="_blank" rel="noopener noreferrer">artwork and wallpapers page</a>{" "}
        and look for Leonida Map &amp; Cover Art Poster. It shows the towns, roads and islands, but not shops
        or collectibles.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold">How big is the GTA 6 map?</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Rockstar says Leonida is about twice the size of GTA 5’s map (
        <a href="https://www.videogameschronicle.com/news/grand-theft-auto-6s-map-is-three-times-bigger-than-red-dead-redemption-2/" className="text-accent underline" target="_blank" rel="noopener noreferrer">VGC</a>
        ). The GTADB mapping project measures about 82.7 km² of land, 1.66 times GTA 5 (
        <a href="https://faq.gtadb.org/" className="text-accent underline" target="_blank" rel="noopener noreferrer">GTADB</a>
        ). Our <Link href="/news/map-size-comparison-gtav-rdr2" className="text-accent underline">map size comparison</Link>{" "}
        sets it beside GTA 5 and Red Dead Redemption 2.
      </p>
    </section>
  );
}
