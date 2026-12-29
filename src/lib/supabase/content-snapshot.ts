/**
 * A saved copy of the published content, used only while the database refuses
 * requests (30 Dec 2026: Supabase returned 402 after the free plan's monthly
 * allowance ran out, and /news went live empty).
 *
 * It answers the simple reads this site makes, in the database API's format, so
 * no page needs to know. Exported with the public (anon) role, so it holds
 * nothing a visitor could not already read. It stops being used after EXPIRES:
 * by then it is out of date, and cached pages are the better fallback.
 */
const EXPIRES = Date.parse("2027-02-01T00:00:00Z");

type Row = Record<string, unknown>;

async function tableRows(table: string): Promise<Row[] | null> {
  if (table === "articles") return (await import("@/data/content-snapshot/articles.json")).default as Row[];
  if (table === "guides") return (await import("@/data/content-snapshot/guides.json")).default as Row[];
  const catalog = (await import("@/data/content-snapshot/catalog.json")).default as unknown as Record<string, Row[]>;
  return Object.hasOwn(catalog, table) ? catalog[table] : null;
}

const unquote = (value: string) => value.replace(/^"(.*)"$/, "$1");

/** One filter, or null for an operator this copy does not support. */
function matcher(column: string, expression: string): ((row: Row) => boolean) | null {
  const dot = expression.indexOf(".");
  const operator = expression.slice(0, dot);
  const value = expression.slice(dot + 1);
  if (operator === "eq") return (row) => String(row[column]) === value;
  if (operator === "in") {
    const wanted = new Set(value.slice(1, -1).split(",").map(unquote));
    return (row) => wanted.has(String(row[column]));
  }
  if (operator === "like") {
    const pattern = value.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/[%*]/g, ".*").replace(/_/g, ".");
    const like = new RegExp(`^${pattern}$`, "s");
    return (row) => like.test(String(row[column]));
  }
  return null;
}

function compare(a: unknown, b: unknown) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  const [x, y] = [String(a), String(b)];
  return x < y ? -1 : x > y ? 1 : 0;
}

function sorter(order: string) {
  const keys = order.split(",").map((part) => {
    const [column, ...flags] = part.split(".");
    const descending = flags.includes("desc");
    const nullsFirst = flags.includes("nullsfirst") || (descending && !flags.includes("nullslast"));
    return { column, descending, nullsFirst };
  });
  return (a: Row, b: Row) => {
    for (const { column, descending, nullsFirst } of keys) {
      const [x, y] = [a[column] ?? null, b[column] ?? null];
      if (x === null && y === null) continue;
      if (x === null) return nullsFirst ? -1 : 1;
      if (y === null) return nullsFirst ? 1 : -1;
      const result = compare(x, y);
      if (result) return descending ? -result : result;
    }
    return 0;
  };
}

/** The saved answer to a database read, or null when this copy cannot give one. */
export async function snapshotResponse(url: string, init?: RequestInit, now = Date.now()): Promise<Response | null> {
  const method = (init?.method ?? "GET").toUpperCase();
  if (now >= EXPIRES || (method !== "GET" && method !== "HEAD")) return null;
  const { pathname, searchParams } = new URL(url);
  const table = pathname.match(/\/rest\/v1\/(\w+)$/)?.[1];
  let rows = table ? await tableRows(table) : null;
  if (!rows) return null;

  for (const [key, value] of searchParams) {
    if (["select", "order", "limit", "offset"].includes(key)) continue;
    const matches = matcher(key, value);
    if (!matches) return null;
    rows = rows.filter(matches);
  }
  const total = rows.length;
  const order = searchParams.get("order");
  if (order) rows = [...rows].sort(sorter(order));
  const offset = Number(searchParams.get("offset") ?? 0);
  const limit = searchParams.get("limit");
  rows = rows.slice(offset, limit === null ? undefined : offset + Number(limit));
  const columns = (searchParams.get("select") ?? "*").split(",").map((column) => column.trim());
  if (!columns.includes("*")) {
    rows = rows.map((row) => Object.fromEntries(columns.map((column) => [column, row[column] ?? null])));
  }

  const headers = {
    "content-type": "application/json",
    "content-range": `${rows.length ? `${offset}-${offset + rows.length - 1}` : "*"}/${total}`,
  };
  if (method === "HEAD") return new Response(null, { headers });
  if (new Headers(init?.headers).get("accept")?.includes("vnd.pgrst.object")) {
    return rows.length === 1
      ? Response.json(rows[0], { headers })
      : Response.json({ code: "PGRST116", message: "No single row", details: `${rows.length} rows` }, { status: 406 });
  }
  return Response.json(rows, { headers });
}

/** Statuses meaning the database is unavailable, not that the request was wrong. */
export const databaseUnavailable = (status: number) => status === 402 || status >= 500;
