import type { CSSProperties } from "react";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { EvidenceSourceLink } from "./evidence-source-link";
import { FavoriteButton } from "./favorite-button";
import { CatalogVisit } from "./catalog-visit";
import { CatalogArtwork } from "./catalog-artwork";
import { catalogArtwork } from "@/lib/catalog-artwork";
import { catalogSchema } from "@/lib/catalog-schema";
import { SITE_CONFIG } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/utils";
import type { EvidenceClaim, EvidenceEntry } from "@/lib/catalog-evidence";
import {
  formatRatingValue,
  missingKeyFacts,
  pluralCategory,
  ratingOf,
  ratingRows,
  similarEntries,
  standing,
} from "@/lib/catalog-summary";
import styles from "./catalog-detail.module.css";
import { SafeImage } from "./safe-image";
import imageSizes from "@/lib/vehicle-image-sizes.json";

// Same layout as the weapon page (weapon-detail.tsx), with vehicle facts.

const SIZES = imageSizes as unknown as Record<string, [number, number]>;

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-weapon-display",
  display: "swap",
});
const text = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-weapon-text",
  display: "swap",
});

// Menu ratings, with the short column headings used in the similar table.
const RATINGS: [string, string][] = [
  ["Speed rating", "Speed"],
  ["Acceleration rating", "Accel."],
  ["Asphalt handling rating", "Road"],
  ["Off-road handling rating", "Off-road"],
  ["Strength rating", "Strength"],
];

// The money figure that leads the facts block: the first one a source has.
const MONEY: [string, string][] = [
  ["Price shown", "Price"],
  ["Registration cost", "Registration cost"],
  ["Scanned sell value", "Sell value"],
];

// Small facts shown under "where", in this order, when a source has them.
const SPECS: [string, string][] = [
  ["Vehicle type", "Type"],
  ["Seating", "Seats"],
  ["Drivetrain", "Drivetrain"],
  ["Gears", "Gears"],
  ["Weight", "Weight"],
  ["Storage slots", "Storage slots"],
  ["Security", "Security"],
  ["Tracker", "Tracker"],
  ["Mod specialist", "Mod shop"],
];

function claim(entry: EvidenceEntry, field: string): EvidenceClaim | undefined {
  return entry.claims.find((c) => c.field === field && c.value?.trim());
}

/** "$29,450 in the recorded scan" -> amount and the rest. */
function splitPrice(value: string): { amount: string; rest: string } {
  const m = value.match(/^(\$[\d,]+(?:\.\d+)?)\s*(.*)$/);
  return m ? { amount: m[1], rest: m[2] } : { amount: value, rest: "" };
}

/** Drop a trailing bracketed note; the full value stays in the sources list. */
function short(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*$/, "");
}

export function VehicleDetail({
  entry,
  peers = [],
  prev,
  next,
}: {
  entry: EvidenceEntry;
  peers?: EvidenceEntry[];
  prev?: { name: string; slug: string } | null;
  next?: { name: string; slug: string } | null;
}) {
  const artwork = catalogArtwork("vehicles", entry);
  const category = entry.category?.trim();
  const classLabel = category ? pluralCategory(category, "vehicle") : "vehicles";

  const moneyFields = MONEY.map(([field, label]) => ({ label, c: claim(entry, field) })).filter(
    (m): m is { label: string; c: EvidenceClaim } => Boolean(m.c),
  );
  const money = moneyFields[0];
  const moneyParts = money ? splitPrice(short(money.c.value)) : null;

  const where =
    (claim(entry, "Acquisition method") && { label: "How to get it", c: claim(entry, "Acquisition method")! }) ||
    (claim(entry, "Observed location") && { label: "Where to find it", c: claim(entry, "Observed location")! }) ||
    (claim(entry, "Spawn location") && { label: "Where it spawns", c: claim(entry, "Spawn location")! }) ||
    null;
  // If there is both a way to get it and a spot, show the spot as a second line.
  const spot =
    where && where.c.field === "Acquisition method"
      ? claim(entry, "Observed location") || claim(entry, "Spawn location")
      : undefined;

  const specs = [
    // Any further money figures sit with the specs.
    ...moneyFields.slice(1).map((m) => ({ label: m.label, value: splitPrice(short(m.c.value)).amount })),
    ...SPECS.map(([field, label]) => ({ label, value: claim(entry, field)?.value })),
  ]
    .map((s) => ({ label: s.label, value: s.value ? short(s.value) : undefined }))
    .filter((s): s is { label: string; value: string } => Boolean(s.value));

  const rows = ratingRows("vehicles", entry, peers);
  const similar = similarEntries("vehicles", entry, peers);
  const missing = missingKeyFacts("vehicles", entry);
  const compareIds = [entry.id, ...similar.slice(0, 3).map((s) => s.entry.id)];

  // Sources: every reviewed claim except the bare name/appearance duplicates.
  const nameClaim = claim(entry, "Official name");
  const sources = entry.claims.filter(
    (c) =>
      !(
        c.field === "GTA VI appearance" &&
        nameClaim &&
        c.source === nameClaim.source &&
        c.value === nameClaim.value
      ),
  );

  const tableRows = similar.length
    ? [{ e: entry, self: true }, ...similar.map((s) => ({ e: s.entry, self: false }))]
    : [];
  const shownRatings = RATINGS.filter(([field]) => tableRows.some(({ e }) => ratingOf(e, field) !== null));

  return (
    <article
      className={`container-site ${display.variable} ${text.variable} ${styles.page}`}
      style={{ "--stat-label": "9.5rem" } as CSSProperties}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(catalogSchema(entry, "vehicles", SITE_CONFIG.url)),
        }}
      />
      <CatalogVisit kind="vehicles" id={entry.id} />

      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/vehicles">Vehicles</Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/vehicles?category=${encodeURIComponent(category)}`}>{category}</Link>
          </>
        )}
      </nav>

      <header className={styles.head}>
        <h1 className={styles.name}>{entry.name}</h1>
        {category && (
          <p className={styles.klass}>
            One of the{" "}
            <Link href={`/vehicles?category=${encodeURIComponent(category)}`}>{classLabel}</Link> in GTA 6
          </p>
        )}
      </header>

      {artwork && SIZES[artwork.src] ? (
        // Known size: show the capture at its own shape, no bars, no crop.
        <figure className={styles.shot}>
          <SafeImage
            src={artwork.src}
            alt={artwork.alt}
            width={SIZES[artwork.src][0]}
            height={SIZES[artwork.src][1]}
            priority
            sizes="(max-width: 1024px) 100vw, 1000px"
          />
        </figure>
      ) : (
        <figure className={styles.well}>
          <CatalogArtwork
            kind="vehicles"
            entry={entry}
            priority
            backdrop={false}
            showLabel={false}
            sizes="(max-width: 1024px) 100vw, 1000px"
          />
        </figure>
      )}
      {artwork ? (
        artwork.sourceUrl && (
          <p className={styles.wellCaption}>
            {artwork.caption}{" "}
            <a href={artwork.sourceUrl} target="_blank" rel="noopener noreferrer">
              Image source
            </a>
          </p>
        )
      ) : (
        <p className={styles.wellCaption}>
          No in-game image of the {entry.name} has been checked yet.{" "}
          <Link href="/corrections">Send a screenshot</Link>
        </p>
      )}

      {(moneyParts || where || specs.length > 0) && (
        <section
          aria-label={`${entry.name} price and where to get it`}
          className={moneyParts ? styles.facts : `${styles.facts} ${styles.factsWide}`}
        >
          {money && moneyParts && (
            <div>
              <p className={styles.factLabel}>{money.label}</p>
              <p className={styles.price}>{moneyParts.amount}</p>
              {moneyParts.rest && <p className={styles.priceWhere}>{moneyParts.rest}</p>}
            </div>
          )}
          <div>
            {where && (
              <>
                <p className={styles.factLabel}>{where.label}</p>
                <p className={styles.where}>{where.c.value}</p>
              </>
            )}
            {spot && <p className={styles.where}>{spot.value}</p>}
            {specs.length > 0 && (
              <dl className={styles.specs}>
                {specs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {rows.length > 0 && (
        <section aria-labelledby="ratings-heading" className={styles.section}>
          <h2 id="ratings-heading" className={styles.h2}>
            Ratings
          </h2>
          <p className={styles.sub}>
            Out of 10, as shown in the in-game vehicle menu
            {category ? `, ranked against other ${classLabel}` : ""}.
          </p>
          <div className={styles.stats}>
            {rows.map((row) => (
              <div key={row.field} className={styles.stat}>
                <span className={styles.statLabel}>{row.label}</span>
                <span className={styles.statValue}>{formatRatingValue(row.value)}</span>
                <span className={styles.track} aria-hidden="true">
                  <span
                    className={styles.fill}
                    style={
                      {
                        width: `${Math.min(row.value, 10) * 10}%`,
                        "--tick": `calc(100% / ${Math.max(row.value, 0.1)})`,
                      } as CSSProperties
                    }
                  />
                </span>
                <span className={styles.standing}>{standing(row)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {tableRows.length > 1 && shownRatings.length > 0 && (
        <section aria-labelledby="similar-heading" className={styles.section}>
          <h2 id="similar-heading" className={styles.h2}>
            Similar {classLabel}
          </h2>
          <p className={styles.sub}>The closest matches on menu ratings. Green is better than the {entry.name}.</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Vehicle</th>
                  {shownRatings.map(([field, heading]) => (
                    <th key={field} scope="col">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map(({ e, self }) => (
                  <tr key={e.slug} className={self ? styles.self : undefined}>
                    <td>{self ? e.name : <Link href={`/vehicles/${e.slug}`}>{e.name}</Link>}</td>
                    {shownRatings.map(([field]) => {
                      const v = ratingOf(e, field);
                      const mine = ratingOf(entry, field);
                      const tone =
                        self || v === null || mine === null || v === mine
                          ? undefined
                          : v > mine
                            ? styles.better
                            : styles.worse;
                      return (
                        <td key={field} className={tone}>
                          {v === null ? "–" : formatRatingValue(v)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link
            className={styles.button}
            rel="nofollow"
            href={`/compare/vehicles?ids=${compareIds.map(encodeURIComponent).join(",")}`}
          >
            Compare these side by side
          </Link>
        </section>
      )}

      {missing.length > 0 && (
        <p className={styles.note}>
          Not verified yet: {missing.join(", ")}. We add these only once a source confirms them.{" "}
          <Link href="/corrections">Send a source</Link>
        </p>
      )}

      <details className={styles.sources}>
        <summary>Sources for this page ({sources.length})</summary>
        {sources.length ? (
          <ul className={styles.sourceList}>
            {sources.map((c, i) => (
              <li key={`${c.field}-${i}`}>
                <span className={styles.sourceField}>{c.field}</span>
                <span>
                  {c.value}
                  <br />
                  <EvidenceSourceLink href={c.source} target="_blank" rel="noreferrer">
                    {c.locator}
                  </EvidenceSourceLink>
                  <br />
                  <span className={styles.reviewed}>Checked {c.reviewedAt.slice(0, 10)}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.sub}>No source has been checked for this vehicle yet.</p>
        )}
      </details>
      <p className={styles.policy}>
        Every fact on this page comes from a named source. We never fill gaps with GTA V numbers.{" "}
        <Link href="/editorial-policy">How we check sources</Link>
      </p>

      <div className={styles.actions}>
        <FavoriteButton type="vehicles" id={entry.id} />
        <Link rel="nofollow" href={`/compare/vehicles?ids=${encodeURIComponent(entry.id)}`}>
          Compare with another vehicle
        </Link>
        <Link href="/corrections">Report a mistake</Link>
      </div>

      {(prev || next) && (
        <nav aria-label="More vehicles" className={styles.pager}>
          {prev ? (
            <Link href={`/vehicles/${prev.slug}`}>
              <span>Previous</span>
              <strong>{prev.name}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/vehicles/${next.slug}`}>
              <span>Next</span>
              <strong>{next.name}</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </article>
  );
}
