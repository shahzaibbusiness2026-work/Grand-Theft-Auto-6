import Link from "next/link";

/* Affiliate "Recommended gear" box. Links are Amazon searches, not single
   products, so no price, rating or stock claim can go stale. Set
   NEXT_PUBLIC_AMAZON_TAG after Amazon Associates sign-up to add the tag and
   switch the disclosure and rel attributes. */
const TAG = process.env.NEXT_PUBLIC_AMAZON_TAG?.trim();

type Item = { name: string; why: string; search: string };

const TV: Item = { name: "4K HDR TV", why: "Needed to see HDR output. Check that the model has a low-latency game mode.", search: "4k hdr gaming tv" };
const MONITOR: Item = { name: "4K HDR monitor", why: "A desk-sized option. Check for an HDMI input and real HDR support.", search: "4k hdr monitor hdmi ps5" };
const HEADSET: Item = { name: "Gaming headset", why: "Helps you place nearby sounds and keeps late sessions quiet.", search: "ps5 gaming headset" };

const GEAR: Record<string, Item[]> = {
  "/guides/best-gta-6-settings-ps5-pro": [TV, MONITOR, HEADSET],
  "/guides/best-gta-6-settings-ps5": [TV, MONITOR, HEADSET],
  "/guides/best-gta-6-settings-xbox-series-x": [
    TV,
    { name: "Xbox wireless controller", why: "A spare for when the first one needs charging.", search: "xbox wireless controller" },
    { name: "Xbox headset", why: "Check that the listing says it works with Xbox Series X|S.", search: "xbox series x headset" },
  ],
  "/news/gta-6-file-size-210-gb-ps5-storage-guide": [
    { name: "PS5 M.2 SSD", why: "Adds internal space for PS5 games. Check Sony’s size, speed and heatsink requirements before buying.", search: "ps5 m.2 ssd with heatsink" },
    { name: "Xbox storage expansion card", why: "Lets Series X|S games run from added storage.", search: "xbox series x storage expansion card" },
  ],
};

function amazonUrl(search: string) {
  const params = new URLSearchParams({ k: search });
  if (TAG) params.set("tag", TAG);
  return `https://www.amazon.com/s?${params}`;
}

export function RecommendedGear({ path }: { path: string }) {
  if (!Object.hasOwn(GEAR, path)) return null;
  return (
    <aside aria-labelledby="recommended-gear" className="mt-8 rounded-xl border border-border bg-card p-5">
      <h2 id="recommended-gear" className="font-display text-xl font-extrabold text-foreground">
        Recommended gear
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        {TAG ? "As an Amazon Associate we earn from qualifying purchases. " : "We do not currently earn a commission from these links. "}
        <Link href="/disclaimer#affiliate-links" className="underline">About shopping links</Link>
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {GEAR[path].map((item) => (
          <li key={item.name} className="flex flex-col rounded-lg border border-border p-4">
            <h3 className="font-bold text-foreground">{item.name}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{item.why}</p>
            <a
              href={amazonUrl(item.search)}
              target="_blank"
              rel={TAG ? "sponsored nofollow noopener noreferrer" : "nofollow noopener noreferrer"}
              className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline"
            >
              See options on Amazon<span className="sr-only">: {item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
