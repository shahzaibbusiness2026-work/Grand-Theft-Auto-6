"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Link2 } from "lucide-react";
import Link from "@/components/player-tool-link";
import type { CatalogKind, EvidenceEntry } from "@/lib/catalog-evidence";
import { comparisonCsv, comparisonGroups } from "@/lib/comparison-fields";
import { comparisonRows, comparisonVerdict, type FactRow } from "@/lib/comparison-scores";
import { formatRatingValue } from "@/lib/catalog-summary";
import { catalogEntryPath } from "@/lib/catalog-detail-availability";
import { selectionUrl } from "@/lib/catalog-selection";
import styles from "./comparison.module.css";

const amount = (value: string) => value.match(/^(\$[\d,]+(?:\.\d+)?)\s*(.*)$/);

function Unknown() {
  return (
    <span className={styles.none}>
      <span aria-hidden="true">–</span>
      <span className="sr-only">Not confirmed yet</span>
    </span>
  );
}

function Facts({ title, rows, entries }: { title: string; rows: FactRow[]; entries: EvidenceEntry[] }) {
  if (!rows.length) return null;
  return (
    <section className={styles.block}>
      <h2 className={styles.heading}>{title}</h2>
      <dl className={styles.facts}>
        {rows.map((row) => (
          <div key={row.field} className={styles.fact} data-long={row.long}>
            <dt>{row.label}</dt>
            {row.values.map((value, i) => {
              const price = value ? amount(value) : null;
              return (
                <dd key={entries[i].id}>
                  <span className={styles.factName}>{entries[i].name}</span>
                  {price ? (
                    <>
                      <strong className={styles.amount}>{price[1]}</strong> {price[2]}
                    </>
                  ) : (
                    value ?? <Unknown />
                  )}
                </dd>
              );
            })}
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EvidenceComparison({ kind, entries }: { kind: CatalogKind; entries: EvidenceEntry[] }) {
  const [message, setMessage] = useState("");
  const [shareLink, setShareLink] = useState("");
  const selectionKey = entries.map((entry) => entry.id).join(",");
  useEffect(() => {
    setShareLink("");
    setMessage("");
  }, [selectionKey]);
  const { scores, get, specs, unconfirmed } = useMemo(() => comparisonRows(kind, entries), [kind, entries]);
  // The names follow the reader only once the photos have scrolled away.
  const top = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!top.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      // Everything below the header counts as "in view", so a fast flick past it still registers.
      { rootMargin: "-65px 0px 99999px 0px" },
    );
    observer.observe(top.current);
    return () => observer.disconnect();
  }, []);
  const verdict = comparisonVerdict(entries, scores);
  const pair = entries.length === 2;

  const share = async () => {
    const url = selectionUrl(new URL(window.location.href), entries.map((e) => e.id));
    url.hash = "";
    try {
      await navigator.clipboard.writeText(url.href);
      setMessage("Link copied.");
    } catch {
      setShareLink(url.href);
      setMessage("Copy the link below.");
    }
  };
  // A real download link supports keyboard activation and Save link as.
  const downloadHref =
    "data:text/csv;charset=utf-8,%EF%BB%BF" +
    encodeURIComponent(comparisonCsv(entries, comparisonGroups(kind, entries).flatMap((g) => g.fields)));

  return (
    <div className={styles.results} style={{ "--picks": entries.length } as React.CSSProperties}>
      <div ref={top} className={styles.marker} />
      <div className={styles.names} data-on={scrolled} aria-hidden="true">
        <div className={styles.columns}>
          {entries.map((e) => <span key={e.id}>{e.name}</span>)}
        </div>
      </div>

      {scores.length > 0 && (
        <section className={styles.block} aria-labelledby="scores-heading">
          <h2 id="scores-heading" className={styles.heading}>Scores out of 10</h2>
          {verdict.length > 0 && <p className={styles.verdict}>{verdict.join(" ")}</p>}
          <table className={pair ? `${styles.scores} ${styles.pair}` : styles.scores}>
            <thead className="sr-only">
              <tr>
                <th scope="col">Score</th>
                {entries.map((e) => <th scope="col" key={e.id}>{e.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {scores.map((row) => (
                <tr key={row.field}>
                  <th scope="row">{row.label}</th>
                  {row.scores.map((score, i) => (
                    <td key={entries[i].id} data-lead={row.leader === i}>
                      {score === null ? (
                        <Unknown />
                      ) : (
                        <span className={styles.number}>{formatRatingValue(score)}</span>
                      )}
                      <span className={styles.track} aria-hidden="true">
                        <span style={{ width: `${(score ?? 0) * 10}%` }} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <Facts title="Price and where to get it" rows={get} entries={entries} />
      <Facts title="Specifications" rows={specs} entries={entries} />

      <section className={styles.block} aria-label="Sources and sharing">
        <div className={styles.tools}>
          <button type="button" onClick={share}>
            <Link2 size={17} aria-hidden="true" /> Copy link
          </button>
          <a href={downloadHref} download={`taish-${kind}-comparison.csv`}>
            <Download size={17} aria-hidden="true" /> Download as spreadsheet
          </a>
          <span role="status">{message}</span>
        </div>
        {shareLink && (
          <input
            className={styles.shareLink}
            aria-label="Comparison link"
            readOnly
            value={shareLink}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
        {unconfirmed.length > 0 && (
          <details className={styles.more}>
            <summary>{unconfirmed.length} details not confirmed yet</summary>
            <p>
              A dash above means that one detail is not confirmed. No source we trust gives these for {pair ? "either pick" : "your picks"}, so we leave them out:{" "}
              {unconfirmed.join(", ").toLowerCase()}.
            </p>
          </details>
        )}
        <details className={styles.more}>
          <summary>Where these details come from</summary>
          {entries.map((e) => (
            <div key={e.id} className={styles.sources}>
              <h3><Link href={catalogEntryPath(kind, e)}>{e.name}</Link></h3>
              <ul>
                {e.claims.map((c) => (
                  <li key={`${c.field}:${c.source}:${c.locator}`}>
                    <strong>{c.field}:</strong> {c.locator}{" "}
                    <a href={c.source} target="_blank" rel="noreferrer">Source</a>
                    <span> Checked {c.reviewedAt.slice(0, 10)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p>
            Read how we check facts in our <Link href="/editorial-policy">editorial policy</Link>.
          </p>
        </details>
      </section>
    </div>
  );
}
