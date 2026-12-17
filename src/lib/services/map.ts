"use server";

import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";

import { AdminMapMarker } from "@/lib/admin-store";
import { assertAdmin } from "@/lib/auth/assert-admin";
import { parseCanvasPosition } from "@/lib/map-position";
import { logActivity } from "./activity";

export interface DatabaseMapMarkerRow {
  id: string;
  name: string;
  category: string;
  layer: string;
  visible: boolean;
  icon: string;
  coord_x: number;
  coord_y: number;
  description: string;
  verification: string;
  source?: string | null;
  linked_record?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

function rowToMarker(row: DatabaseMapMarkerRow): AdminMapMarker {
  const position = parseCanvasPosition(row.coord_y, row.coord_x);
  return {
    id: row.id,
    name: row.name,
    category: (row.category as AdminMapMarker["category"]) || "Location",
    layer: (row.layer as AdminMapMarker["layer"]) || "Official",
    visible: row.visible ?? true,
    icon: (row.icon as AdminMapMarker["icon"]) || "pin",
    coordinates: {
      x: position?.left ?? 50,
      y: position?.top ?? 50,
    },
    description: row.description || "",
    verification:
      (row.verification as AdminMapMarker["verification"]) || "unverified",
    source: row.source || undefined,
    linkedRecord: row.linked_record || undefined,
    createdAt: row.created_at || undefined,
  };
}

/**
 * Fetch public map markers. An unavailable database returns no markers; it
 * must never make demo markers look like saved site content.
 */
// Up to five sequential Supabase reads ran on every /map request (about 2 s
// TTFB in the 17 Dec 2026 audit). Cache the merged result; saveMapMarker and
// deleteMapMarker clear it through the "map-markers" tag. A failed read
// throws inside the cache, so an outage is never cached as an empty map.
async function loadMapMarkers(): Promise<AdminMapMarker[]> {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("map_markers")
      .select("*")
      .eq("visible", true)
      .order("created_at", { ascending: true });

    if (!error && data) {
      const publicRows = (data as DatabaseMapMarkerRow[]).filter(
        (row) => !row.id.startsWith("gtadb-") && parseCanvasPosition(row.coord_y, row.coord_x),
      );
      // Only public community-source IDs can have overrides. Hidden overrides
      // expose an ID and visibility flag, never unpublished names or notes.
      const admin = createAdminClient();
      const overrides: AdminMapMarker[] = [];
      for (let start = 0; start < 4000; start += 1000) {
        const result = await admin
          .from("map_markers")
          .select("*")
          .like("id", "gtadb-%")
          .range(start, start + 999)
          .abortSignal(AbortSignal.timeout(6000));
        if (result.error)
          throw new Error("Community map overrides are unavailable.");
        const batch = result.data as DatabaseMapMarkerRow[];
        overrides.push(
          ...batch
            .filter((row) => !row.visible || parseCanvasPosition(row.coord_y, row.coord_x))
            .map((row) =>
            rowToMarker(
              row.visible
                ? row
                : {
                    ...row,
                    name: "",
                    coord_x: 0,
                    coord_y: 0,
                    description: "",
                    source: null,
                    linked_record: null,
                  },
            ),
          ),
        );
        if (batch.length < 1000) break;
      }
      return [...publicRows.map(rowToMarker), ...overrides];
    }
    throw new Error(`getMapMarkers: database error ${error?.message ?? ""}`.trim());
}

const cachedMapMarkers = unstable_cache(loadMapMarkers, ["public-map-markers"], {
  revalidate: 600,
  tags: ["map-markers"],
});

export async function getMapMarkers(): Promise<AdminMapMarker[]> {
  try {
    return await cachedMapMarkers();
  } catch (err) {
    console.error(err instanceof Error ? err.message : "getMapMarkers failed");
    // Public map degrades to an empty dataset when the database is unavailable.
    return [];
  }
}

/** Admin reads fail loudly so database errors cannot masquerade as an empty map. */
export async function getAdminMapMarkers(): Promise<AdminMapMarker[]> {
  await assertAdmin();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("map_markers")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load map markers: ${error.message}`);
  return (data as DatabaseMapMarkerRow[]).map(rowToMarker);
}

/**
 * Save or update a map marker in Supabase
 */
export async function saveMapMarker(
  marker: Partial<AdminMapMarker> & { name: string; id?: string },
) {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const id = marker.id || `mark-${Date.now()}`;
    if (!/^[a-zA-Z0-9_-]{1,160}$/.test(id))
      throw new Error("Invalid map marker ID.");
    if (!marker.name.trim() || marker.name.length > 160)
      throw new Error("Enter a marker name of at most 160 characters.");
    if (
      marker.coordinates &&
      ![marker.coordinates.x, marker.coordinates.y].every(
        (value) =>
          typeof value === "number" &&
          Number.isFinite(value) &&
          value >= 0 &&
          value <= 100,
      )
    )
      throw new Error("Map coordinates must be between 0 and 100.");
    if (
      (marker.description?.length || 0) > 3000 ||
      (marker.source?.length || 0) > 2000
    )
      throw new Error("Map description or source is too long.");

    const payload: Partial<DatabaseMapMarkerRow> = {
      id,
      name: marker.name,
      category: marker.category || "Location",
      layer: marker.layer || "Official",
      visible: marker.visible ?? true,
      icon: marker.icon || "pin",
      coord_x: marker.coordinates?.x ?? 50,
      coord_y: marker.coordinates?.y ?? 50,
      description: marker.description || "",
      verification: marker.verification || "unverified",
      source: marker.source || null,
      linked_record: marker.linkedRecord || null,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("map_markers")
      .upsert(payload, { onConflict: "id" });
    if (error) throw error;

    await logActivity({
      action: marker.id ? "update" : "create",
      targetType: "map_marker",
      targetId: id,
      targetLabel: marker.name,
    });

    revalidateTag("map-markers");
    revalidatePath("/map");
    revalidatePath("/map-explorer");
    revalidatePath("/admin/map");
    revalidatePath("/");

    return { success: true, id };
  } catch (err) {
    console.error("Failed to save map marker:", err);
    return { success: false, error: String(err) };
  }
}

/**
 * Delete a map marker from Supabase
 */
export async function deleteMapMarker(id: string) {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("map_markers")
      .delete()
      .eq("id", id)
      .select("id");
    if (error) throw error;
    if (!data?.length)
      throw new Error("Map marker was not found; no record was deleted.");

    await logActivity({
      action: "delete",
      targetType: "map_marker",
      targetId: id,
    });

    revalidateTag("map-markers");
    revalidatePath("/map");
    revalidatePath("/map-explorer");
    revalidatePath("/admin/map");
    revalidatePath("/");

    return { success: true };
  } catch (err) {
    console.error("Failed to delete map marker:", err);
    return { success: false, error: String(err) };
  }
}
