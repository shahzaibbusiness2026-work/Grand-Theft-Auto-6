import { NextResponse } from "next/server";
import { selectionFromParams } from "@/lib/catalog-selection";
import { getEvidenceCatalog } from "@/lib/services/evidence-catalog";

/** Full evidence for up to four picked items, for the comparison table. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kind = params.get("kind");
  if (kind !== "vehicles" && kind !== "weapons")
    return NextResponse.json({ error: "Unknown catalog." }, { status: 400 });
  const entries = await getEvidenceCatalog(kind);
  const ids = selectionFromParams(params, kind, entries);
  return NextResponse.json(
    { entries: entries.filter((entry) => ids.includes(entry.id)) },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } },
  );
}
