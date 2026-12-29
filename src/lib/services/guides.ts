"use server";

import mergedPages from "@/lib/merged-pages.json";
import { revalidatePath, revalidateTag } from "next/cache";
import { listUnavailable, versionedSummaries, type ContentVersion } from "./versioned-content";
import { queuePublishedIndexNow } from "./indexnow";
import { createAdminClient } from "@/lib/supabase/admin";
import { RETIRED_GUIDE_SLUGS } from "@/lib/retired-guides";
import { createPublicClient } from "@/lib/supabase/public";
import { assertAdmin } from "@/lib/auth/assert-admin";
import { logActivity } from "./activity";
import { correctPublishedGuide } from "@/lib/published-editorial-corrections";
import { publicImageSource } from "@/lib/public-image-source";
import {
  hasGuideBody,
  readingTime,
  editorialProblems,
} from "@/lib/editorial-quality";

export interface GuideRecord {
  content?: string;
  id: string;
  created_at?: string;
  updated_at?: string;
  slug?: string;
  title: string;
  description?: string;
  category: string;
  read_time?: string;
  views?: number;
  image?: string;
  featured?: boolean;
  popular?: boolean;
  tag?: string;
  status?: string;
}

function publicGuide(record: GuideRecord): GuideRecord {
  const guide = correctPublishedGuide(record);
  return guide.image ? { ...guide, image: publicImageSource(guide.image) } : guide;
}

const guideSummaries = versionedSummaries("guides", "guides", (rows: GuideRecord[]) =>
  rows
    .filter((g) => !g.slug || !RETIRED_GUIDE_SLUGS.has(g.slug))
    // Editorial corrections and the completeness check read the text, so they
    // run here, before it is dropped.
    .map(publicGuide)
    .filter(hasGuideBody)
    .map(({ content, ...g }): GuideRecord => ({ ...g, read_time: readingTime(content || "") })),
);

async function guideVersions(): Promise<ContentVersion[]> {
  const { data, error } = await createPublicClient("guides")
    .from("guides")
    .select("id,updated_at")
    .eq("status", "published")
    .order("views", { ascending: false })
    .order("id", { ascending: true });
  if (error || !data) throw new Error(`Could not list guides: ${error?.message ?? "no data"}`);
  return (data as { id: string; updated_at: string | null }[]).map((row) => [row.id, row.updated_at]);
}

/**
 * Published guides without their text, for listings and links.
 *
 * Throws when the database is unavailable, so a statically cached page keeps
 * its last good copy instead of saving an empty list. Dynamic callers should
 * catch.
 */
export async function getPublicGuideSummaries(): Promise<GuideRecord[]> {
  try {
    // Guides merged into another page redirect, so nothing should list them.
    return (await guideSummaries(await guideVersions())).filter((guide) => !Object.hasOwn(mergedPages, `/guides/${guide.slug}`));
  } catch (err) {
    return listUnavailable(err);
  }
}

export async function getPublicGuideBySlug(
  slug: string,
): Promise<GuideRecord | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("guides")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  // A failed read is not a missing guide: returning null here cached a 404 for
  // a live page. Throwing lets ISR keep the last good version.
  if (error) throw new Error("Guide data unavailable");
  return data ? publicGuide(data as GuideRecord) : null;
}

export async function getAdminGuides(): Promise<GuideRecord[]> {
  await assertAdmin();
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("guides").select("*").order("views", { ascending: false });
  if (error) throw new Error(`Could not load guides: ${error.message}`);
  return data as GuideRecord[];
}

export async function saveGuide(
  guide: Partial<GuideRecord> & { title: string },
) {
  try {
    await assertAdmin();
    const status = guide.status || "draft";
    if (status === "published" && editorialProblems(guide.content || "").length)
      return {
        success: false,
        error: editorialProblems(guide.content || "").join(" "),
      };
    if (status === "published" && !hasGuideBody(guide)) {
      return {
        success: false,
        error:
          "Add a complete guide body before publishing. A description alone is not a guide.",
      };
    }
    const supabase = createAdminClient();
    const id = guide.id || `guide-${Date.now()}`;
    const slug =
      guide.slug ||
      guide.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const payload = {
      ...guide,
      status,
      ...(guide.content ? { read_time: readingTime(guide.content) } : {}),
      id,
      slug,
      updated_at: new Date().toISOString(),
    };
    let savedSlug = slug;
    let { error } = await supabase
      .from("guides")
      .upsert(payload, { onConflict: "id" });
    if (error?.code === "23505" && !guide.id) {
      // New item whose generated slug is already taken — retry with a suffix.
      savedSlug = `${slug}-${Math.random().toString(36).slice(2, 6)}`;
      const retry = await supabase.from("guides").upsert(
        {
          ...payload,
          slug: savedSlug,
        },
        { onConflict: "id" },
      );
      error = retry.error;
    }
    if (error) throw error;

    await logActivity({
      action: guide.id ? "update" : "create",
      targetType: "guide",
      targetId: id,
      targetLabel: guide.title,
    });

    revalidateTag("guides");
    revalidatePath("/guides");
    revalidatePath("/guides/[slug]", "page");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/guides");
    if (status === "published") queuePublishedIndexNow("guides", savedSlug);
    return { success: true, id };
  } catch (err) {
    console.error("Failed to save guide:", err);
    return { success: false, error: String(err) };
  }
}

export async function deleteGuide(id: string) {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { error } = await supabase.from("guides").delete().eq("id", id);
    if (error) throw error;

    await logActivity({ action: "delete", targetType: "guide", targetId: id });

    revalidateTag("guides");
    revalidatePath("/guides");
    revalidatePath("/guides/[slug]", "page");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/guides");
    return { success: true };
  } catch (err) {
    console.error("Failed to delete guide:", err);
    return { success: false, error: String(err) };
  }
}
