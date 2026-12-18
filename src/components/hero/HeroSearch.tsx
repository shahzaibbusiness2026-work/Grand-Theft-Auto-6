"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { TOOL_SEARCH_ITEMS, type SearchItem } from "@/lib/search-types";
import { cn } from "@/lib/utils";

const MAX_RESULTS = 8;

/** Title starts with the query > a word in the title does > title contains it > subtitle/category. */
function score(item: SearchItem, q: string): number {
  const title = item.title.toLowerCase();
  if (title.startsWith(q)) return 4;
  if (title.split(/[\s'’-]+/).some((w) => w.startsWith(q))) return 3;
  if (title.includes(q)) return 2;
  if (item.subtitle.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)) return 1;
  return 0;
}

/**
 * Homepage search: the hero's main action. Uses the same /api/search-index
 * as the Ctrl+K palette, loaded the first time the box is focused.
 */
export function HeroSearch() {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const loading = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const load = useCallback(() => {
    if (items || loading.current) return;
    loading.current = true;
    fetch("/api/search-index")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setItems(Array.isArray(data?.items) && data.items.length ? data.items : TOOL_SEARCH_ITEMS))
      .catch(() => setItems(TOOL_SEARCH_ITEMS))
      .finally(() => {
        loading.current = false;
      });
  }, [items]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !items) return [];
    return items
      .map((item) => ({ item, s: score(item, q) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s || a.item.title.length - b.item.title.length)
      .slice(0, MAX_RESULTS)
      .map((r) => r.item);
  }, [items, query]);

  useEffect(() => setActive(0), [query]);

  // Close when clicking anywhere outside the box.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const go = (item: SearchItem) => {
    setOpen(false);
    router.push(item.href);
  };

  const showList = open && query.trim().length > 0;

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-2xl text-left">
      <form
        className="relative"
        role="search"
        aria-label="Search Taish Gaming"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[active]) go(results[active]);
        }}
      >
        <label htmlFor="hero-search" className="sr-only">
          Search vehicles, weapons, locations and guides
        </label>
        <Search
          className="pointer-events-none absolute left-5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-white/70"
          aria-hidden="true"
        />
        <input
          id="hero-search"
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && results[active] ? `${listId}-${active}` : undefined}
          placeholder="Search cars, weapons, places, guides…"
          value={query}
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            load();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(i - 1, 0));
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="hero-search-input h-14 w-full rounded-full border border-white/20 bg-black/55 pl-14 pr-6 text-base text-white shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl placeholder:text-white/55 focus:border-[#FF2E9A] focus:outline-none focus:ring-2 focus:ring-[#FF2E9A]/40 sm:h-16 sm:text-lg"
        />
      </form>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-[19rem] overflow-y-auto rounded-2xl border border-white/15 bg-[#0d1220] p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {!items ? (
            <li className="px-4 py-3 text-sm text-white/60">Loading…</li>
          ) : results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-white/60">
              Nothing found for “{query.trim()}”. Try a shorter name, like “Banshee”.
            </li>
          ) : (
            results.map((item, i) => (
              <li
                key={item.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(item);
                }}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2.5",
                  i === active ? "bg-white/10" : "",
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-white">{item.title}</span>
                  {item.subtitle && <span className="block truncate text-xs text-white/60">{item.subtitle}</span>}
                </span>
                <span className="shrink-0 rounded-full border border-[#FF2E9A]/40 bg-[#FF2E9A]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#FF8CC6]">
                  {item.category}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
