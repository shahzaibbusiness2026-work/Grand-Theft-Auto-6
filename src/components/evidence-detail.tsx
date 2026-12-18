import { EvidenceSourceLink } from "./evidence-source-link";
import { catalogSchema } from "@/lib/catalog-schema";
import { SITE_CONFIG } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/utils";
import Link from "next/link";
import { FavoriteButton } from "./favorite-button";
import { CatalogVisit } from "./catalog-visit";
import type { CatalogKind, EvidenceClaim, EvidenceEntry } from "@/lib/catalog-evidence";
import { isCatalogStat } from "@/lib/comparison-fields";
import { CatalogArtwork } from "./catalog-artwork";
import { catalogArtwork } from "@/lib/catalog-artwork";
import { catalogSummary, formatRatingValue, missingKeyFacts, pluralCategory, similarEntries } from "@/lib/catalog-summary";

function EvidenceFields({ claims }: { claims: EvidenceClaim[] }) {
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      {claims.map((claim) => (
        <div key={claim.field}>
          <dt className="font-bold">{claim.field}</dt>
          <dd>
            <p className="mt-1 text-lg tabular-nums">{claim.value}</p>
            <EvidenceSourceLink
              className="text-sm underline"
              href={claim.source}
              target="_blank"
              rel="noreferrer"
            >
              {claim.locator}
            </EvidenceSourceLink>
            <p className="text-sm text-muted-foreground">
              Reviewed {claim.reviewedAt.slice(0, 10)} · {claim.reviewer}
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function EvidenceDetail({
  entry,
  kind,
  prev,
  next,
  peers = [],
}: {
  entry: EvidenceEntry;
  kind: CatalogKind;
  /** Published entries of the same kind, used for category rankings. */
  peers?: EvidenceEntry[];
  prev?: { name: string; slug: string } | null;
  next?: { name: string; slug: string } | null;
}) {
  const artwork = catalogArtwork(kind, entry);
  const nameClaim = entry.claims.find((claim) => claim.field === "Official name");
  const seen = entry.claims.some((claim) => claim.field === "GTA VI appearance");
  const fields = entry.claims.filter((claim) =>
    !(claim.field === "GTA VI appearance" &&
      claim.source === nameClaim?.source &&
      claim.locator === nameClaim.locator &&
      claim.value === nameClaim.value),
  );
  const stats = fields.filter((claim) => isCatalogStat(kind, claim.field));
  const details = fields.filter((claim) => !isCatalogStat(kind, claim.field));
  const summary = catalogSummary(kind, entry, peers);
  const similar = similarEntries(kind, entry, peers);
  const missing = missingKeyFacts(kind, entry);
  const noun = kind === "vehicles" ? "vehicle" : "weapon";
  const similarLabel = entry.category ? pluralCategory(entry.category, noun) : `${noun}s`;
  const compareIds = [entry.id, ...similar.slice(0, 3).map((s) => s.entry.id)];
  return (
    <article className="container-site max-w-4xl py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(catalogSchema(entry, kind, SITE_CONFIG.url)),
        }}
      />
      <CatalogVisit kind={kind} id={entry.id} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm">
        <Link href="/" className="underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={"/" + kind} className="underline">
          {kind === "vehicles" ? "Vehicles" : "Weapons"}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{entry.name}</span>
      </nav>
      <Link className="underline" href={"/" + kind}>
        All {kind}
      </Link>
      <p className="text-sm text-muted-foreground">
        {nameClaim ? "Source-reviewed name" : "Editorial identification"} · {entry.category}
      </p>
      <h1 className="font-display text-4xl font-bold">{entry.name}</h1>
      {!artwork && (
        <figure className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative aspect-[21/9]">
            <CatalogArtwork kind={kind} entry={entry} priority sizes="(max-width: 768px) 100vw, 850px" />
          </div>
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            We only show images matched to this exact {kind === "vehicles" ? "vehicle" : "weapon"}, and we haven’t verified one for the {entry.name} yet. The details below are sourced. If you have a clear in-game capture, send it with the correction link at the bottom of this page.
          </figcaption>
        </figure>
      )}
      {artwork && (
        <figure className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="relative aspect-video">
            <CatalogArtwork
              kind={kind}
              entry={entry}
              priority
              sizes="(max-width: 768px) 100vw, 850px"
            />
          </div>
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            {artwork.caption}
            {artwork.sourceUrl && (
              <>
                {" "}
                <a
                  href={artwork.sourceUrl}
                  className="underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Image source
                </a>
                .
              </>
            )}
          </figcaption>
        </figure>
      )}
      <p>
        {seen
          ? "Sources below show which details have been documented in GTA VI. Shop prices, mission locations and menu ratings describe the context shown by each source."
          : "The exact GTA VI identification is still provisional. Any footage or reported sightings are listed with their limits below."}
      </p>
      <section aria-labelledby="summary-heading" className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 id="summary-heading" className="text-2xl font-bold">
          {entry.name} at a glance
        </h2>
        <p className="text-lg leading-relaxed">{summary.lead}</p>
        {summary.glance.length > 0 && (
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {summary.glance.map((row) => (
              <div key={row.label}>
                <dt className="text-sm font-bold text-muted-foreground">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {summary.ranks.length > 0 && (
          <div>
            <h3 className="font-bold">How it compares</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {summary.ranks.map((rank) => (
                <li key={rank}>{rank}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
      {missing.length > 0 && (
        <p className="rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
          Not verified yet: {missing.join(", ")}. We add these only once a source confirms them.{" "}
          <Link href="/corrections" className="underline">
            Send a source
          </Link>
          .
        </p>
      )}
      {stats.length > 0 && (
        <section className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="text-2xl font-bold">Documented in-game stats</h2>
          <p className="text-sm text-muted-foreground">
            {kind === "vehicles"
              ? "Vehicle-menu ratings use a 10-point scale. Measured top speeds are listed separately when verified."
              : "Weapon-menu ratings use a 10-point scale. Magazine and ammo counts describe the specific item or loadout shown."}
          </p>
          <EvidenceFields claims={stats} />
        </section>
      )}
      {similar.length > 0 && (
        <section aria-labelledby="similar-heading" className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 id="similar-heading" className="text-2xl font-bold">
            Similar {similarLabel}
          </h2>
          <p className="text-sm text-muted-foreground">
            The closest {similarLabel} by reviewed menu ratings.
          </p>
          <ul className="space-y-2">
            {similar.map(({ entry: peer, shared }) => (
              <li key={peer.slug}>
                <Link href={`/${kind}/${peer.slug}`} className="font-semibold underline">
                  {peer.name}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {" "}
                  · {shared.map((r) => `${r.label} ${formatRatingValue(r.theirs)} vs ${formatRatingValue(r.mine)}`).join(" · ")}
                </span>
              </li>
            ))}
          </ul>
          <Link
            className="inline-block underline"
            rel="nofollow"
            href={`/compare/${kind}?ids=${compareIds.map(encodeURIComponent).join(",")}`}
          >
            Compare {entry.name} with these side by side
          </Link>
        </section>
      )}
      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-2xl font-bold">Evidence and sources</h2>
        {details.length ? (
          <EvidenceFields claims={details} />
        ) : (
          <p>
            No field-specific source has been approved for this entry.
            Performance, price, unlock conditions, spawn locations and
            customization remain unverified.
          </p>
        )}
      </section>
      <p className="text-sm text-muted-foreground">
        Each review includes a source and identifies the detail it supports. See the{" "}
        <Link href="/editorial-policy" className="underline">
          editorial policy
        </Link>
        .
      </p>
      <p>
        We do not substitute GTA V statistics or class averages for missing GTA
        VI data. Official footage may establish an appearance without proving
        speed, damage or purchase price.
      </p>
      <div className="flex flex-wrap gap-5 items-center">
        <FavoriteButton type={kind} id={entry.id} />
        <Link
          className="underline"
          rel="nofollow"
          href={"/compare/" + kind + "?ids=" + encodeURIComponent(entry.id)}
        >
          Compare evidence
        </Link>
        <Link className="underline" href="/corrections">
          Submit a source or correction
        </Link>
      </div>
      <Link className="block underline" href="/editorial-policy">
        Read our evidence policy
      </Link>
      {(prev || next) && (
        <nav
          aria-label="More in this catalog"
          className="flex flex-wrap justify-between gap-4 border-t border-border pt-6"
        >
          {prev ? (
            <Link className="underline" href={`/${kind}/${prev.slug}`}>
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="underline" href={`/${kind}/${next.slug}`}>
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </article>
  );
}
