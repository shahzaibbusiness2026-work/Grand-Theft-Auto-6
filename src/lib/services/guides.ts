"use server";

import { revalidatePath } from "next/cache";
import { queuePublishedIndexNow } from "./indexnow";
import { createAdminClient } from "@/lib/supabase/admin";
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

// Guides consolidated into other pages. next.config.mjs 301s each slug, so
// listings and the sitemap must not keep linking to them.
export const RETIRED_GUIDE_SLUGS = new Set([
  "gta-6-ps5-controls",
  "gta-6-xbox-controls",
]);

export async function getPublicGuides(): Promise<GuideRecord[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("guides")
      .select("*")
      .eq("status", "published")
      .order("views", { ascending: false });
    if (!error && data)
      return (data as GuideRecord[])
        .filter((g) => !g.slug || !RETIRED_GUIDE_SLUGS.has(g.slug))
        .map(publicGuide)
        .filter(hasGuideBody)
        .map((g) => ({ ...g, read_time: readingTime(g.content || "") }));
  } catch {
    // Graceful fallback to static guides
  }
  return [];
}

export async function getPublicGuideBySlug(
  slug: string,
): Promise<GuideRecord | null> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("guides")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (!error && data) {
      return publicGuide(data as GuideRecord);
    }
  } catch {
    // Guide detail falls back to a 404 below
  }
  return null;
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
