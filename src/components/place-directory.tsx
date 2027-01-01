import Link from "next/link";
import { chains, placeHref, placesByTown } from "@/lib/place-directory";

/** A list of real places from our map, by town. Every name opens its pin. */
export function PlaceDirectory({ id, title, intro, kinds }: { id: string; title: string; intro: string; kinds: readonly string[] }) {
  const towns = placesByTown(kinds);
  const total = towns.reduce((sum, { places }) => sum + places.length, 0);
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-white">{title}</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-white/75">{intro.replace("{total}", String(total))}</p>
      <div className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/5">
        {towns.map(({ town, places }, index) => (
          <details key={town} open={index === 0} className="group px-5">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 font-semibold text-white">
              {town}
              <span className="text-sm font-normal text-white/60">{places.length}</span>
            </summary>
            <ul className="grid gap-x-6 pb-4 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((place) => (
                <li key={place.id} className="border-t border-white/5 py-2 text-sm text-white/60">
                  <Link href={placeHref(place)} prefetch={false} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {place.name}
                  </Link>{" "}
                  {place.label}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Brands with more than one site, counted from our map. */
export function ChainTable({ id, title, intro, kinds, minimum }: { id: string; title: string; intro: string; kinds: readonly string[]; minimum: number }) {
  const rows = chains(kinds, minimum);
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-white">{title}</h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-white/75">{intro}</p>
      <div role="region" aria-label={title} tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-white">
            <tr><th className="p-3">Brand</th><th className="p-3">What it is</th><th className="p-3">Sites</th><th className="p-3">Where</th></tr>
          </thead>
          <tbody className="text-white/75">
            {rows.map((row) => (
              <tr key={row.name} className="border-t border-white/10">
                <th scope="row" className="p-3 font-medium">
                  <Link href={placeHref(row.first)} prefetch={false} className="text-white underline decoration-white/30 underline-offset-4">{row.name}</Link>
                </th>
                <td className="p-3">{row.label}</td>
                <td className="p-3">{row.count}</td>
                <td className="p-3">{row.towns.slice(0, 3).join("; ")}{row.towns.length > 3 ? ` and ${row.towns.length - 3} more` : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
