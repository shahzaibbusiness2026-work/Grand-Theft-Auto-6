"use server";

import { cache } from "react";
import { revalidatePath, revalidateTag } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPublicClient } from "@/lib/supabase/public";
import { assertAdmin } from "@/lib/auth/assert-admin";
import { SITE_CONFIG } from "@/lib/constants";
import { HOME_HEADING, resolveHomepageHeading } from "@/lib/home-content";
import { INITIAL_ADMIN_SETTINGS, AdminSiteSettings } from "@/lib/admin-store";

export interface ComprehensiveSiteSettings extends AdminSiteSettings {
  siteTitle: string;
  siteTagline: string;
  siteDescription: string;
  targetReleaseDate: string;
  isReleaseDateConfirmed: boolean;
  countdownCaption: string;
  heroHeading: string;
  heroSubtitle: string;
  announcementBanner: string;
  contactEmail: string;
  twitterHandle: string;
  discordUrl: string;
  redditUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  pinterestUrl: string;
  /** Homepage section ids (hero, trailers, map, characters, news, community) with public visibility enabled. Read by the homepage. */
  homepageSectionToggles: string[];
  /** Tool ids with public access enabled (map_tool, comp_tool, track_tool). Read by the /map, compare and /tracker pages. */
  publicToolToggles: string[];
  /** Public GA4 measurement id. Private integration credentials are env-only. */
  ga4MeasurementId: string;
}

const DEFAULT_SETTINGS: ComprehensiveSiteSettings = {
  ...INITIAL_ADMIN_SETTINGS,
  siteTitle: SITE_CONFIG.name,
  siteTagline: "The Ultimate GTA 6 Companion Platform & Database",
  siteDescription: SITE_CONFIG.description,
  targetReleaseDate: SITE_CONFIG.targetReleaseDate,
  isReleaseDateConfirmed: SITE_CONFIG.isReleaseDateConfirmed,
  countdownCaption: SITE_CONFIG.countdownCaption,
  heroHeading: HOME_HEADING,
  heroSubtitle:
    "Explore Vice City & The State of Leonida with confirmed intelligence, vehicles, lore, and map coordinates.",
  announcementBanner:
    "Taish Gaming — The Ultimate Interactive Companion for Grand Theft Auto VI",
  // Social/contact placeholders are intentionally empty: no mailbox or
  // handle exists for the brand yet, and the UI must not link to lookalikes.
  contactEmail: "",
  twitterHandle: "",
  discordUrl: "",
  redditUrl: "",
  instagramUrl: "",
  facebookUrl: "",
  youtubeUrl: "",
  tiktokUrl: "",
  pinterestUrl: "",
  homepageSectionToggles: [
    "hero",
    "trailers",
    "map",
    "characters",
    "news",
    "community",
  ],
  publicToolToggles: ["map_tool", "comp_tool", "track_tool"],
  ga4MeasurementId: "",
};

/**
 * Fetch all site text & settings from Supabase (with fallback).
 * cache() dedupes repeat calls within one request (layout + page + footer).
 */
export const getSiteSettings = cache(
  async (): Promise<ComprehensiveSiteSettings> => {
    try {
      // Read by every page's layout; cached, and cleared on save.
      const supabase = createPublicClient("site-settings", 900);
      const { data, error } = await supabase.from("site_settings").select("key,value");

      if (!error && data && data.length > 0) {
        const settingsMap = data.reduce(
          (acc: Record<string, any>, row: any) => {
            // Never return credentials from this public settings reader,
            // including values left behind by older settings rows.
            if (["cloudflareToken", "discordWebhookUrl", "search_console_refresh_token", "google_refresh_token"].includes(row.key)) {
              return acc;
            }
            acc[row.key] = row.value;
            return acc;
          },
          {} as Record<string, any>,
        );

        return {
          ...DEFAULT_SETTINGS,
          ...settingsMap,
          heroHeading: resolveHomepageHeading(settingsMap.heroHeading),
        };
      }
    } catch {
      // Graceful fallback
    }

    return DEFAULT_SETTINGS;
  },
);

/** Admin read that never disguises a failed database request as defaults. */
export async function getAdminSiteSettings(): Promise<ComprehensiveSiteSettings> {
  await assertAdmin();
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("site_settings").select("key,value");
  if (error) throw new Error(`Could not load site settings: ${error.message}`);
  const settingsMap = (data || []).reduce((acc: Record<string, unknown>, row: { key: string; value: unknown }) => {
    if (["cloudflareToken", "discordWebhookUrl", "search_console_refresh_token", "google_refresh_token"].includes(row.key)) return acc;
    acc[row.key] = row.value;
    return acc;
  }, {});
  return { ...DEFAULT_SETTINGS, ...settingsMap, heroHeading: resolveHomepageHeading(settingsMap.heroHeading) } as ComprehensiveSiteSettings;
}

/**
 * Keys owned by specific services (or stored privately elsewhere). A settings
 * save must never write them: it would corrupt the owning feature or publish
 * private data through the anon-readable site_settings table.
 */
const RESERVED_SETTING_KEYS = new Set([
  "newsletter_subscribers",
  "admin_team_members",
  "media_assets_data",
  "admin_tasks",
  "admin_categories",
  "completion_tracker_config",
  "locations_data",
  "missions_data",
  "seo_settings_data",
  "cloudflareToken",
  "discordWebhookUrl",
  "search_console_refresh_token",
  "google_refresh_token",
]);

const MAX_SETTING_VALUE_CHARS = 100_000;

/**
 * Save entire site settings or specific keys in Supabase
 */
export async function saveSiteSettings(
  settings: Partial<ComprehensiveSiteSettings>,
) {
  try {
    await assertAdmin();
    const supabase = createAdminClient();

    const entries = Object.entries(settings);
    const reserved = entries
      .filter(([key]) => RESERVED_SETTING_KEYS.has(key))
      .map(([key]) => key);
    if (reserved.length > 0) {
      return {
        success: false as const,
        error: `These keys are managed by other features and cannot be saved here: ${reserved.join(", ")}.`,
      };
    }
    for (const [, value] of entries) {
      if (JSON.stringify(value ?? "")?.length > MAX_SETTING_VALUE_CHARS) {
        return {
          success: false as const,
          error: "One of the values is too large to save.",
        };
      }
    }

    if (!entries.length) return { success: true };
    // One Postgres statement is atomic: an error must not leave half of the
    // settings saved or produce a success toast for a rejected write.
    const updatedAt = new Date().toISOString();
    const { error } = await supabase.from("site_settings").upsert(
      entries.map(([key, value]) => ({ key, value, updated_at: updatedAt })),
      { onConflict: "key" },
    );
    if (error) throw new Error(error.message);

    revalidateTag("site-settings");
    revalidatePath("/");
    revalidatePath("/admin/settings");
    revalidatePath("/about");
    revalidatePath("/news");
    revalidatePath("/map");

    return { success: true };
  } catch (err) {
    console.error("Failed to save site settings:", err);
    return { success: false, error: String(err) };
  }
}
