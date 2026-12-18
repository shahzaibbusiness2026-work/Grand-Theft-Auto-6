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
import imageSizes from "@/lib/weapon-image-sizes.json";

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

const RATINGS = ["Damage", "Accuracy", "Handling", "Range"] as const;

// Small facts shown under the price, in this order, when a source has them.
const SPECS: [string, string][] = [
  ["Magazine size", "Magazine"],
  ["Ammo capacity", "Ammo capacity"],
  ["Fire mode", "Fire mode"],
  ["Caliber", "Caliber"],
  ["Ammo type", "Ammo"],
];

function claim(entry: EvidenceEntry, field: string): EvidenceClaim | undefined {
  return entry.claims.find((c) => c.field === field && c.value?.trim());
}

/** "$2,700 at Hamlet Traders" -> amount and the rest. */
function splitPrice(value: string): { amount: string; rest: string } {
  const m = value.match(/^(\$[\d,]+(?:\.\d+)?)\s*(.*)$/);
  return m ? { amount: m[1], rest: m[2] } : { amount: value, rest: "" };
}

export function WeaponDetail({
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
  const artwork = catalogArtwork("weapons", entry);
  const category = entry.category?.trim();
  const classLabel = category ? pluralCategory(category, "weapon") : "weapons";

  const price = claim(entry, "Price shown");
  const priceParts = price ? splitPrice(price.value) : null;
  const where =
    (claim(entry, "Purchase locations") && { label: "Where to buy", c: claim(entry, "Purchase locations")! }) ||
    (claim(entry, "Acquisition method") && { label: "How to get it", c: claim(entry, "Acquisition method")! }) ||
    (claim(entry, "Observed location") && { label: "Where to find it", c: claim(entry, "Observed location")! }) ||
    null;
  // If the gun has both a way to get it and a spot, show the spot as a second line.
  const spot =
    where && where.c.field !== "Observed location" ? claim(entry, "Observed location") : undefined;
  // The bracketed note ("recorded configuration") stays in the sources list.
  const specs = SPECS.map(([field, label]) => ({ label, value: claim(entry, field)?.value?.replace(/\s*\([^)]*\)\s*$/, "") })).filter(
    (s): s is { label: string; value: string } => Boolean(s.value),
  );

  const rows = ratingRows("weapons", entry, peers);
  const similar = similarEntries("weapons", entry, peers);
  const missing = missingKeyFacts("weapons", entry);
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
  const shownRatings = RATINGS.filter((field) => tableRows.some(({ e }) => ratingOf(e, field) !== null));

  return (
    <article className={`container-site ${display.variable} ${text.variable} ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(catalogSchema(entry, "weapons", SITE_CONFIG.url)),
        }}
      />
      <CatalogVisit kind="weapons" id={entry.id} />

      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/weapons">Weapons</Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/weapons?category=${encodeURIComponent(category)}`}>{category}</Link>
          </>
        )}
      </nav>

      <header className={styles.head}>
        <h1 className={styles.name}>{entry.name}</h1>
        {category && (
          <p className={styles.klass}>
            One of the{" "}
            <Link href={`/weapons?category=${encodeURIComponent(category)}`}>{classLabel}</Link> in GTA 6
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
            kind="weapons"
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

      {(priceParts || where || specs.length > 0) && (
        <section aria-label={`${entry.name} price and where to get it`} className={styles.facts}>
          <div>
            <p className={styles.factLabel}>Price</p>
            {priceParts ? (
              <>
                <p className={styles.price}>{priceParts.amount}</p>
                {priceParts.rest && <p className={styles.priceWhere}>{priceParts.rest}</p>}
              </>
            ) : (
              <p className={styles.priceWhere}>Not listed by a source yet</p>
            )}
          </div>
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
            Out of 10, as shown in the in-game weapon menu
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
                  <th scope="col">Weapon</th>
                  {shownRatings.map((f) => (
                    <th key={f} scope="col">
                      {f}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map(({ e, self }) => (
                  <tr key={e.slug} className={self ? styles.self : undefined}>
                    <td>{self ? e.name : <Link href={`/weapons/${e.slug}`}>{e.name}</Link>}</td>
                    {shownRatings.map((f) => {
                      const v = ratingOf(e, f);
                      const mine = ratingOf(entry, f);
                      const tone =
                        self || v === null || mine === null || v === mine
                          ? undefined
                          : v > mine
                            ? styles.better
                            : styles.worse;
                      return (
                        <td key={f} className={tone}>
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
            href={`/compare/weapons?ids=${compareIds.map(encodeURIComponent).join(",")}`}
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
          <p className={styles.sub}>No source has been checked for this weapon yet.</p>
        )}
      </details>
      <p className={styles.policy}>
        Every fact on this page comes from a named source. We never fill gaps with GTA V numbers.{" "}
        <Link href="/editorial-policy">How we check sources</Link>
      </p>

      <div className={styles.actions}>
        <FavoriteButton type="weapons" id={entry.id} />
        <Link rel="nofollow" href={`/compare/weapons?ids=${encodeURIComponent(entry.id)}`}>Compare with another weapon</Link>
        <Link href="/corrections">Report a mistake</Link>
      </div>

      {(prev || next) && (
        <nav aria-label="More weapons" className={styles.pager}>
          {prev ? (
            <Link href={`/weapons/${prev.slug}`}>
              <span>Previous</span>
              <strong>{prev.name}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/weapons/${next.slug}`}>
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
