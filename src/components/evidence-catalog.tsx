"use client";
import { catalogEntryPath, indexReady } from "@/lib/catalog-detail-availability";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "@/components/player-tool-link";
import { trackPublicEvent } from "@/lib/public-events";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CatalogArtwork } from "@/components/catalog-artwork";
import { catalogArtwork } from "@/lib/catalog-artwork";
import { EvidenceComparison } from "@/components/evidence-comparison";
import {
  getStoredUserState,
  saveStoredUserState,
  toggleFavorite,
} from "@/lib/user-store";
import { selectionFromParams, selectionUrl } from "@/lib/catalog-selection";
import type { CatalogKind, EvidenceEntry } from "@/lib/catalog-evidence";
import { suggestedPairs } from "@/lib/comparison-scores";
import styles from "./catalog-ui.module.css";
import view from "./comparison.module.css";
import {
  CATALOG_PAGE_SIZE,
  CATALOG_TABS,
  COMPARE_PAGE_SIZE,
  catalogPageCount,
  catalogStateUrl,
  catalogTabFor,
  matchingCatalogEntries,
  readCatalogState,
  tabFilteredEntries,
  type PublicCatalogState,
} from "@/lib/catalog-url-state";

type FiltersProps = {
  entries: EvidenceEntry[];
  category: string;
  setCategory: (value: string) => void;
  saved: boolean;
  setSaved: (value: boolean) => void;
  recentOnly: boolean;
  setRecentOnly: (value: boolean) => void;
  savedCount: number;
  recentCount: number;
  clear: () => void;
};
function Filters(p: FiltersProps) {
  return (
    <div className={styles.filterContent}>
      <div className={styles.filterTop}>
        <p className={styles.filterHeading}>
          <SlidersHorizontal size={16} aria-hidden="true" />
          Filters
        </p>
        <button type="button" onClick={p.clear} className={styles.textButton}>
          Reset
        </button>
      </div>
      <span className={styles.filterLabel}>Category</span>
      <div className={styles.categoryList}>
        {[
          "",
          ...Array.from(new Set(p.entries.map((e) => e.category))).sort(),
        ].map((category) => (
          <button
            type="button"
            key={category}
            className={styles.categoryButton}
            aria-pressed={p.category === category}
            onClick={() => p.setCategory(category)}
          >
            <span>{category || "All categories"}</span>
            <span className={styles.categoryCount}>
              {
                p.entries.filter((e) => !category || e.category === category)
                  .length
              }
            </span>
          </button>
        ))}
      </div>
      <span className={styles.filterLabel}>Your collection</span>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={p.saved}
          onChange={(e) => p.setSaved(e.target.checked)}
        />
        Saved ({p.savedCount})
      </label>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={p.recentOnly}
          onChange={(e) => p.setRecentOnly(e.target.checked)}
        />
        Recently viewed ({p.recentCount})
      </label>
    </div>
  );
}

// Reads the URL search params client-side and syncs catalog state.
// useSearchParams suspends during static prerendering, so this component
// must live inside a Suspense boundary (see the usage in EvidenceCatalog).
// The boundary renders nothing while suspended, so the catalog itself still
// prerenders fully — only the URL sync waits for hydration.
function CatalogUrlSync({
  onSync,
}: {
  onSync: (params: URLSearchParams) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(new URLSearchParams(searchParams.toString()));
  }, [searchParams, onSync]);
  return null;
}

export function EvidenceCatalog({
  kind,
  entries,
  compare = false,
  initialState = { q: "", category: "", tab: "", sort: "name", page: 1 },
  initialSelection = [],
  initialDetails = [],
}: {
  kind: CatalogKind;
  entries: EvidenceEntry[];
  compare?: boolean;
  initialState?: PublicCatalogState;
  initialSelection?: string[];
  /** Full evidence for the items already picked, when `entries` are summaries. */
  initialDetails?: EvidenceEntry[];
}) {
  const [state, setState] = useState(initialState);
  const { q: query, category, tab, sort } = state;
  const activeTab = catalogTabFor(kind, tab);
  const [saved, setSaved] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selected, setSelected] = useState(initialSelection);
  const [recent, setRecent] = useState<string[]>([]);
  const [recentOnly, setRecentOnly] = useState(false);
  const [details, setDetails] = useState<Record<string, EvidenceEntry>>(() =>
    Object.fromEntries(initialDetails.map((entry) => [entry.id, entry])),
  );
  const [detailsFailed, setDetailsFailed] = useState(false);
  const [detailsAttempt, setDetailsAttempt] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const picker = useRef<HTMLDialogElement>(null);
  const label = kind === "vehicles" ? "vehicle" : "weapon";
  const cardStat = kind === "vehicles" ? "Speed rating" : "Damage";
  const pageSize = compare ? COMPARE_PAGE_SIZE : CATALOG_PAGE_SIZE;
  const writeState = (patch: Partial<PublicCatalogState>, push = true) => {
    trackPublicEvent("catalog_filter_used", {
      kind,
      filter:
        Object.keys(patch)
          .filter((key) => key !== "q")
          .join(",") || "search",
    });
    const next = { ...state, ...patch };
    setState(next);
    const url = catalogStateUrl(new URL(window.location.href), next);
    if (url.href !== window.location.href)
      window.history[push ? "pushState" : "replaceState"](
        window.history.state,
        "",
        url,
      );
  };
  const firstPage = { page: 1, from: undefined };
  const setQuery = (q: string) => writeState({ ...firstPage, q }, false);
  const setCategory = (category: string) => writeState({ ...firstPage, category });
  const setSort = (sort: string) => writeState({ ...firstPage, sort });
  // Switching tabs clears the category filter; tapping the active tab goes back to All.
  const setTab = (nextTab: string) =>
    writeState({ ...firstPage, tab: nextTab === tab ? "" : nextTab, category: "" });
  const syncFromParams = useCallback(
    (params: URLSearchParams) => {
      const next = readCatalogState(params, entries, pageSize, kind);
      setState((previous) => ({
        ...next,
        q: next.q === previous.q.trim() ? previous.q : next.q,
        sort: previous.sort === "recent" && next.sort === "name" ? previous.sort : next.sort,
      }));
      setSelected(selectionFromParams(params, kind, entries));
    },
    [entries, kind, pageSize],
  );
  useEffect(() => {
    const update = () => {
      const state = getStoredUserState();
      setFavorites(state.favorites[kind]);
      setRecent(state.recentCatalogIds[kind]);
    };
    update();
    window.addEventListener("gta6_user_state_change", update);
    return () => {
      window.removeEventListener("gta6_user_state_change", update);
    };
  }, [kind]);
  useEffect(() => {
    if (!pickerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [pickerOpen]);
  const openPicker = () => {
    picker.current?.showModal();
    setPickerOpen(true);
  };
  const closePicker = () => picker.current?.close();
  const visit = (id: string) => {
    const next = [id, ...recent.filter((x) => x !== id)].slice(0, 8);
    setRecent(next);
    const state = getStoredUserState();
    saveStoredUserState({
      ...state,
      recentCatalogIds: { ...state.recentCatalogIds, [kind]: next },
    });
  };
  const select = (ids: string[]) => {
    setSelected(ids);
    window.history.replaceState(
      window.history.state,
      "",
      selectionUrl(new URL(window.location.href), ids),
    );
  };
  const toggle = (id: string) =>
    select(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id].slice(0, 4),
    );
  const clear = () => {
    writeState({ ...firstPage, q: "", category: "", tab: "", sort: "name" });
    setSaved(false);
    setRecentOnly(false);
  };
  const recentRank = (id: string) =>
    recent.includes(id) ? recent.indexOf(id) : Number.MAX_SAFE_INTEGER;
  const shown = matchingCatalogEntries(entries, state, kind)
    .filter(
      (e) =>
        (!saved || favorites.includes(e.id)) &&
        (!recentOnly || recent.includes(e.id)),
    );
  if (sort === "recent") shown.sort((a, b) => recentRank(a.id) - recentRank(b.id));
  const pathname = usePathname();
  const totalPages = catalogPageCount(shown.length, pageSize);
  const currentPage = Math.min(state.page, totalPages);
  const firstVisiblePage = compare ? 1 : Math.min(state.from ?? currentPage, currentPage);
  const cards = shown.slice((firstVisiblePage - 1) * pageSize, currentPage * pageSize);
  const pageHref = (page: number) => {
    const url = catalogStateUrl(new URL(pathname, "https://www.taishgaming.com"), {
      ...state,
      page,
      from: undefined,
    });
    if (selected.length) url.searchParams.set("ids", selected.join(","));
    return url.pathname + url.search;
  };
  const comparison = selected
    .map((id) => entries.find((e) => e.id === id))
    .filter((e): e is EvidenceEntry => !!e);
  // Summaries have no evidence, so the comparison table waits for full entries.
  const compared = comparison.flatMap((e) => (e.summary ? details[e.id] ?? [] : e));
  const missingDetails = compare
    ? comparison.filter((e) => e.summary && !details[e.id]).map((e) => e.id).join(",")
    : "";
  useEffect(() => {
    if (!missingDetails) return;
    const controller = new AbortController();
    setDetailsFailed(false);
    fetch(`/api/catalog-entries?kind=${kind}&ids=${encodeURIComponent(missingDetails)}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<{ entries: EvidenceEntry[] }>;
      })
      .then(({ entries: loaded }) => {
        if (!loaded.length) throw new Error("No entries returned");
        setDetails((previous) => ({
          ...previous,
          ...Object.fromEntries(loaded.map((entry) => [entry.id, entry])),
        }));
      })
      .catch(() => {
        if (!controller.signal.aborted) setDetailsFailed(true);
      });
    return () => controller.abort();
  }, [missingDetails, kind, detailsAttempt]);
  const activeFilters = Number(!!category) + Number(saved) + Number(recentOnly);
  const filters: FiltersProps = {
    entries,
    category,
    setCategory,
    saved,
    setSaved,
    recentOnly,
    setRecentOnly,
    clear,
    savedCount: favorites.filter((id) => entries.some((e) => e.id === id))
      .length,
    recentCount: recent.filter((id) => entries.some((e) => e.id === id)).length,
  };
  const browser = (
    <div className={styles.catalogLayout}>
      <aside
        className={styles.filters}
        aria-label="Catalog filters"
        tabIndex={0}
      >
        <Filters {...filters} />
      </aside>
      <div className="min-w-0">
        <nav aria-label={`${kind} categories`} className={styles.tabList}>
          {CATALOG_TABS[kind].map((tabDef) => {
            const active = (tab || "all") === tabDef.key;
            return (
              <button
                type="button"
                key={tabDef.key}
                className={styles.tabButton}
                aria-pressed={active}
                onClick={() => setTab(tabDef.key === "all" ? "" : tabDef.key)}
              >
                <span>{tabDef.label}</span>
                <span className={styles.categoryCount}>
                  {tabFilteredEntries(entries, kind, tabDef.key).length}
                </span>
              </button>
            );
          })}
        </nav>
        <div className={styles.toolbar}>
          <label className={styles.search}>
            <span className="sr-only">Search {kind}</span>
            <Search size={17} aria-hidden="true" />
            <input
              className={styles.input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              maxLength={120}
              placeholder={`Search ${kind} or categories…`}
            />
          </label>
          {activeTab?.stat ? (
            <span className={styles.sortNote}>
              Sorted by {activeTab.stat === "Speed rating" ? "speed" : "damage"}, highest first
            </span>
          ) : (
            <label className={styles.sortLabel}>
              Sort by
              <select
                className={styles.select}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="name">With photos first</option>
                <option value="az">Name A–Z</option>
                <option value="reverse">Name Z–A</option>
                <option value="recent">Recently viewed first</option>
              </select>
            </label>
          )}
        </div>
        <details className={styles.mobileFilter}>
          <summary>
            <span>Filters{activeFilters ? ` (${activeFilters})` : ""}</span>
            <SlidersHorizontal size={16} aria-hidden="true" />
          </summary>
          <Filters {...filters} />
        </details>
        <div className={styles.results}>
          <p role="status">
            <strong>{shown.length}</strong> {kind}
            {activeTab && activeTab.key !== "all"
              ? ` / ${activeTab.label}`
              : category
                ? ` / ${category}`
                : " in the catalog"}
          </p>
          <span>{selected.length}/4 selected</span>
        </div>
        <div className={styles.grid}>
          {cards.map((e) => {
            const picked = selected.includes(e.id);
            const favorite = favorites.includes(e.id);
            const hasDetail = indexReady(e);
            return (
              <article
                key={e.id}
                className={styles.card}
                data-selected={picked}
              >
                {(compare ? (
                    <button
                      type="button"
                      onClick={() => toggle(e.id)}
                      aria-pressed={picked}
                      aria-label={`${picked ? "Remove" : "Add"} ${e.name} ${picked ? "from" : "to"} comparison`}
                      disabled={!picked && selected.length >= 4}
                      className={`${styles.cardImage} ${styles.cardPick} ${styles.cardPickImage}`}
                    >
                      <CatalogArtwork
                        kind={kind}
                        entry={e}
                        showLabel={false}
                        sizes="(max-width:359px) 100vw, (max-width:767px) 50vw, 30vw"
                      />
                    </button>
                  ) : hasDetail ? (
                    <Link
                      href={`/${kind}/${e.slug}`}
                      onClick={() => visit(e.id)}
                      className={styles.cardImage}
                      aria-label={`View ${e.name}`}
                    >
                      <CatalogArtwork
                        kind={kind}
                        entry={e}
                        showLabel={false}
                        sizes="(max-width:359px) 100vw, (max-width:767px) 50vw, 30vw"
                      />
                    </Link>
                  ) : (
                    <div className={styles.cardImage}>
                      <CatalogArtwork kind={kind} entry={e} showLabel={false} sizes="(max-width:767px) 50vw, 30vw" />
                    </div>
                  ))}
                <div className={styles.cardBody}>
                  <p className={styles.cardCategory}>{e.category}</p>
                  <h2 className={styles.cardTitle}>
                    {compare ? (
                      <button
                        type="button"
                        onClick={() => toggle(e.id)}
                        aria-pressed={picked}
                        aria-label={`${picked ? "Remove" : "Add"} ${e.name} ${picked ? "from" : "to"} comparison`}
                        disabled={!picked && selected.length >= 4}
                        className={styles.cardPick}
                      >
                        {e.name}
                      </button>
                    ) : hasDetail ? (
                      <Link
                        href={`/${kind}/${e.slug}`}
                        onClick={() => visit(e.id)}
                      >
                        {e.name}
                      </Link>
                    ) : e.name}
                  </h2>
                  {typeof e.summary?.stats[cardStat] === "number" && (
                    <p className={styles.cardStat}>
                      {kind === "vehicles" ? "Speed" : "Damage"} <strong>{e.summary.stats[cardStat].toFixed(1)}</strong> / 10
                    </p>
                  )}
                  {!compare && !hasDetail && e.claims.length > 0 && (
                    <details className="text-sm">
                      <summary className="cursor-pointer text-primary underline">Evidence for {e.name}</summary>
                      <dl className="mt-2 space-y-2">
                        {e.claims.map((claim) => (
                          <div key={`${claim.id}:${claim.field}:${claim.source}:${claim.locator}`}>
                            <dt className="font-semibold">{claim.field}</dt>
                            <dd>{claim.value}{" "}<a href={claim.source} className="underline">Source</a></dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  )}
                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      className={styles.compareButton}
                      aria-pressed={picked}
                      aria-label={`${picked ? "Remove" : "Compare"} ${e.name}`}
                      disabled={!picked && selected.length >= 4}
                      onClick={() => toggle(e.id)}
                    >
                      {picked ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Plus size={14} aria-hidden="true" />
                      )}
                      {picked ? "Selected" : "Compare"}
                    </button>
                    <button
                      type="button"
                      className={styles.favorite}
                      aria-pressed={favorite}
                      aria-label={`${favorite ? "Unsave" : "Save"} ${e.name}`}
                      onClick={() => {
                        toggleFavorite(kind, e.id);
                        setFavorites(getStoredUserState().favorites[kind]);
                      }}
                    >
                      <Heart
                        size={16}
                        fill={favorite ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {!shown.length && (
          <div className={styles.empty}>
            <Search size={28} aria-hidden="true" />
            <h3>No {kind} found</h3>
            <p>Try another name or reset your filters.</p>
            <button className={styles.secondary} type="button" onClick={clear}>
              Reset filters
            </button>
          </div>
        )}
        {currentPage < totalPages && (
          <div className={styles.loadMore}>
            <button
              className={styles.secondary}
              type="button"
              onClick={() => writeState({
                page: currentPage + 1,
                from: compare ? undefined : firstVisiblePage,
              })}
            >
              Show more · {cards.length} of {shown.length} shown
              <ChevronDown size={15} aria-hidden="true" />
            </button>
          </div>
        )}
        {!compare && totalPages > 1 && (
          <nav className={styles.pagination} aria-label={`${label} pages`}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={pageHref(n)}
                scroll={false}
                onClick={(event) => {
                  if ((!saved && !recentOnly && sort !== "recent") || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
                  event.preventDefault();
                  writeState({ page: n, from: undefined });
                }}
                aria-label={`Page ${n}`}
                aria-current={n === currentPage ? "page" : undefined}
                className={`${styles.secondary} ${n === currentPage ? styles.pageCurrent : ""}`}
              >
                {n}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
  return (
    <div
      className={styles.root}
      id={compare ? "comparison-workspace" : "catalog-browser"}
      style={{ scrollMarginTop: 90 }}
    >
      <Suspense fallback={null}>
        <CatalogUrlSync onSync={syncFromParams} />
      </Suspense>
      {compare ? (
        <>
          <section className={view.stage} aria-label="Your picks">
            <div className={view.wrap}>
              <div
                className={view.columns}
                data-empty={!comparison.length}
                style={{ "--picks": Math.max(2, comparison.length) } as React.CSSProperties}
              >
                {comparison.map((entry) => (
                  <article className={view.pick} key={entry.id}>
                    <div className={view.photo} data-kind={kind}>
                      <CatalogArtwork
                        kind={kind}
                        entry={entry}
                        showLabel={false}
                        backdrop={false}
                        priority={!!catalogArtwork(kind, entry)}
                        sizes="(max-width:767px) 50vw, 540px"
                      />
                    </div>
                    <button
                      className={view.remove}
                      type="button"
                      onClick={() => toggle(entry.id)}
                      aria-label={`Remove ${entry.name} from comparison`}
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                    <h2>
                      <Link href={catalogEntryPath(kind, entry)}>{entry.name}</Link>
                    </h2>
                    <p>{entry.category}</p>
                  </article>
                ))}
                {Array.from({ length: Math.max(0, 2 - comparison.length) }, (_, i) => (
                  <button key={i} type="button" className={view.slot} onClick={openPicker}>
                    <Plus size={26} aria-hidden="true" />
                    {comparison.length + i === 0 ? `Choose a ${label}` : `Choose another`}
                  </button>
                ))}
              </div>
              {comparison.length > 0 && (
                <div className={view.stageTools}>
                  {comparison.length > 1 && comparison.length < 4 && (
                    <button type="button" className={view.add} onClick={openPicker}>
                      <Plus size={18} aria-hidden="true" />
                      Add another {label}
                    </button>
                  )}
                  <button type="button" className={view.clear} onClick={() => select([])}>
                    Start over
                  </button>
                </div>
              )}
            </div>
          </section>
          {missingDetails && (
            <p className={view.wait} role="status">
              {detailsFailed ? (
                <>
                  The details for your latest pick did not load.
                  <button type="button" onClick={() => setDetailsAttempt((n) => n + 1)}>Try again</button>
                </>
              ) : (
                "Loading details…"
              )}
            </p>
          )}
          {compared.length > 0 && <EvidenceComparison kind={kind} entries={compared} />}
          {!comparison.length && (
            <section className={`${view.block} ${view.results}`} aria-labelledby="pairs-heading">
              <h2 id="pairs-heading" className={view.heading}>Or start with one of these</h2>
              <div className={view.pairs}>
                {suggestedPairs(kind, entries, (e) => !!catalogArtwork(kind, e)).map((pair) => (
                  <button key={pair[0].id} type="button" onClick={() => { select(pair.map((e) => e.id)); window.scrollTo({ top: 0 }); }}>
                    <span className={view.pairPhotos} data-kind={kind}>
                      {pair.map((e) => (
                        <span key={e.id}>
                          <CatalogArtwork kind={kind} entry={e} showLabel={false} backdrop={false} sizes="(max-width:767px) 50vw, 270px" />
                        </span>
                      ))}
                    </span>
                    <span className={view.pairName}>{pair[0].name} or {pair[1].name}</span>
                    <span className={view.pairClass}>{pair[0].category}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
          <dialog
            className={styles.dialog}
            ref={picker}
            aria-labelledby="picker-heading"
            onClose={() => setPickerOpen(false)}
          >
            <div className={styles.dialogHeader}>
              <h2 id="picker-heading">Choose {kind}</h2>
              <button
                type="button"
                className={styles.iconButton}
                onClick={closePicker}
                aria-label="Close selection"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.dialogBody}>{browser}</div>
            <div className={styles.dialogFooter}>
              <span role="status">
                {selected.length}/4 selected
                {selected.length === 4 ? " · Remove a pick to replace it" : ""}
              </span>
              <button
                type="button"
                className={styles.primary}
                onClick={closePicker}
              >
                View comparison
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </dialog>
        </>
      ) : (
        <>
          {browser}
          <p className={styles.sourceNote}>
            Every {label} here is backed by a source showing it in GTA 6. Read <Link href="/editorial-policy">how we check</Link>.
          </p>
          {comparison.length > 0 && (
            <section className={styles.tray} aria-label="Comparison shortlist">
              <div>
                <strong>
                  {comparison.length}/4 {kind} selected
                </strong>
                <div className={styles.trayNames}>
                  {comparison.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => toggle(e.id)}
                      aria-label={`Remove ${e.name} from shortlist`}
                    >
                      {e.name} ×
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.trayActions}>
                <button
                  className={styles.textButton}
                  type="button"
                  onClick={() => select([])}
                >
                  Clear
                </button>
                <Link
                  className={styles.primary}
                  rel="nofollow"
                  href={`/compare/${kind}?ids=${encodeURIComponent(selected.join(","))}`}
                >
                  Compare picks
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
