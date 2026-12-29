import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Lists of news and guides need titles and dates, but building one reads every
 * page's full text (about 1.6 MB of news, 2 MB of guides). Doing that every few
 * minutes used up the database's monthly data allowance in December 2026, and
 * it then refused every request.
 *
 * So: read a small list of ids and update times often, and download the text
 * only when that list differs from the last one. The database stamps updated_at
 * on every edit, so any change, including one made outside the admin, is seen.
 */
export type ContentVersion = [id: string, updatedAt: string | null];

const BATCH = 10;

async function fetchBatch<T>(table: "articles" | "guides", ids: string[], attempt = 0): Promise<T[]> {
  const { data, error } = await createPublicClient()
    .from(table)
    .select("*")
    .in("id", ids)
    .eq("status", "published");
  if (!error && data) return data as T[];
  if (attempt < 1) return fetchBatch(table, ids, attempt + 1);
  throw new Error(`Could not load ${table}: ${error?.message ?? "no data"}`);
}

/** Full rows for the given versions, in the same order. */
async function fetchRows<T extends { id: string }>(table: "articles" | "guides", versions: ContentVersion[]) {
  const ids = versions.map(([id]) => id);
  const batches: string[][] = [];
  for (let start = 0; start < ids.length; start += BATCH) batches.push(ids.slice(start, start + BATCH));
  const rows = (await Promise.all(batches.map((batch) => fetchBatch<T>(table, batch)))).flat();
  const byId = new Map(rows.map((row) => [row.id, row]));
  return ids.map((id) => byId.get(id)).filter((row): row is T => !!row);
}

/**
 * Summaries that are rebuilt when the content, or the deployed code that
 * corrects it, changes. `tag` lets the admin clear them straight after a save.
 */
export function versionedSummaries<T extends { id: string }, S>(
  table: "articles" | "guides",
  tag: string,
  summarize: (rows: T[]) => S[],
) {
  return unstable_cache(
    async (versions: ContentVersion[]) => summarize(await fetchRows<T>(table, versions)),
    [`${table}-summaries`, process.env.VERCEL_GIT_COMMIT_SHA ?? "local"],
    { revalidate: 86400, tags: [tag] },
  );
}

/**
 * What a public list does when the database cannot be read. At runtime it
 * throws, so a cached page keeps its last good copy instead of saving an empty
 * one. A production build throws too: failing leaves the current site up, while
 * passing would replace it with empty pages. Other builds have no data to use.
 */
export function listUnavailable(error: unknown): [] {
  console.error(error instanceof Error ? error.message : "Published content unavailable");
  if (process.env.NEXT_PHASE === "phase-production-build" && process.env.VERCEL_ENV !== "production") return [];
  throw error;
}
