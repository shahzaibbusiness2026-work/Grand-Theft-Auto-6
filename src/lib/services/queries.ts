"use server";

/**
 * queries.ts — Server-side query aggregator.
 * Provides wrapper functions that delegate to individual service modules,
 * plus cross-cutting queries like getDashboardStats.
 *
 * "use server" files cannot use re-export syntax (export { x } from 'y').
 * Instead we define wrapper async functions that call through.
 *
 * All exports are server-only. Never import from client components.
 */

import { createPublicClient } from "@/lib/supabase/public";
import type { Article, Character, Vehicle } from "@/lib/data";
import { AdminWeapon } from "@/lib/admin-store";
import { getPublicArticles as _getPublicArticles } from "./articles";
import { getPublicCharacters as _getPublicCharacters } from "./characters";
import { getPublicVehicles as _getPublicVehicles } from "./vehicles";
import { getPublicWeapons as _getPublicWeapons } from "./weapons";
import { getSiteSettings as _getSiteSettings } from "./settings";
import type { DatabaseArticleRow } from "./articles";
import type { ComprehensiveSiteSettings } from "./settings";
import { catalogEntryPath } from "@/lib/catalog-detail-availability";
import type { EvidenceEntry } from "@/lib/catalog-evidence";
import { getEvidenceCatalog } from "./evidence-catalog";
import { publicationImage } from "@/lib/editorial-quality";

/* ------------------------------------------------------------------ */
/* PUBLIC QUERY WRAPPERS (maintains backwards compat with all pages)   */
/* ------------------------------------------------------------------ */

/** Fetch published articles for public frontend */
export async function getPublicArticles(): Promise<Article[]> {
  return _getPublicArticles();
}

/** Fetch all characters for public frontend */
export async function getPublicCharacters(): Promise<Character[]> {
  return _getPublicCharacters();
}

/** Fetch published vehicles for public frontend */
export async function getPublicVehicles(): Promise<Vehicle[]> {
  return _getPublicVehicles();
}

/** Fetch published weapons for public frontend */
export async function getPublicWeapons(): Promise<AdminWeapon[]> {
  return _getPublicWeapons();
}

/** Fetch site settings from Supabase with fallback */
export async function getSiteSettings(): Promise<ComprehensiveSiteSettings> {
  return _getSiteSettings();
}

/* ------------------------------------------------------------------ */
import { getLocations, LocationRecord } from "./locations";
import { getMissions, MissionRecord } from "./missions";

/* ------------------------------------------------------------------ */
/* DASHBOARD STATS QUERY                                               */
/* ------------------------------------------------------------------ */
export interface DashboardVehicleItem {
  id: string;
  href: string;
  name: string;
  class?: string;
  topSpeed?: string;
  acceleration?: string;
  priceDisplay?: string;
  img?: string;
  manufacturer?: string;
}

export interface DashboardWeaponItem {
  id: string;
  href: string;
  name: string;
  category?: string;
  damage?: string;
  range?: string;
  acquisitionMethod?: string;
  priceDisplay?: string;
  rarity?: string;
  attachments?: string[];
}

export interface DashboardStats {
  dataAvailable?: boolean;
  totalVehicles: number;
  totalWeapons: number;
  totalCharacters: number;
  totalArticles: number;
  totalMapMarkers: number;
  totalLocations: number;
  totalMissions: number;
  latestArticles: Article[];
  featuredVehicles: DashboardVehicleItem[];
  featuredWeapons: DashboardWeaponItem[];
  featuredLocations: LocationRecord[];
  activeMission?: MissionRecord | null;
}

function dashboardClaim(entry: EvidenceEntry, field: string) {
  return entry.claims.find((claim) => claim.field === field)?.value || "";
}

/**
 * Fetch aggregated stats + latest articles + live vehicles, weapons, locations for Dashboard.
 * Uses anon key (public read) — safe for SSR without auth.
 * All queries run in parallel via Promise.allSettled for performance.
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  const defaults: DashboardStats = {
    dataAvailable: false,
    totalVehicles: 0,
    totalWeapons: 0,
    totalCharacters: 0,
    totalArticles: 0,
    totalMapMarkers: 0,
    totalLocations: 0,
    totalMissions: 0,
    latestArticles: [],
    featuredVehicles: [],
    featuredWeapons: [],
    featuredLocations: [],
    activeMission: null,
  };

  try {
    const supabase = createPublicClient();

    // Run all count and data queries in parallel for performance
    const [
      vehiclesRes,
      weaponsRes,
      charsRes,
      articlesRes,
      markersRes,
      latestRes,
      locsRes,
      missRes,
    ] = await Promise.allSettled([
      getEvidenceCatalog("vehicles"),
      getEvidenceCatalog("weapons"),
      supabase.from("characters").select("id", { count: "exact", head: true }),
      supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("map_markers").select("id", { count: "exact", head: true }),
      supabase
        .from("articles")
        .select("title, slug, excerpt, published_at, cover_image, read_time, tag, category")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(3),
      getLocations(),
      getMissions(),
    ]);
    const vehicles = vehiclesRes.status === "fulfilled" ? vehiclesRes.value : [];
    const weapons = weaponsRes.status === "fulfilled" ? weaponsRes.value : [];

    const stats: DashboardStats = {
      dataAvailable: vehiclesRes.status === "fulfilled" && weaponsRes.status === "fulfilled"
        && [charsRes, articlesRes].every((result) => result.status === "fulfilled" && !result.value.error),
      totalVehicles: vehicles.length,
      totalWeapons: weapons.length,
      totalCharacters: charsRes.status === "fulfilled" ? (charsRes.value.count ?? 0) : 0,
      totalArticles: articlesRes.status === "fulfilled" ? (articlesRes.value.count ?? 0) : 0,
      totalMapMarkers: markersRes.status === "fulfilled" ? (markersRes.value.count ?? 0) : 0,
      totalLocations: locsRes.status === "fulfilled" ? locsRes.value.length : 0,
      totalMissions: missRes.status === "fulfilled" ? missRes.value.length : 0,
      latestArticles: defaults.latestArticles,
      featuredVehicles: vehicles.slice(0, 4).map((entry) => ({
        id: entry.id,
        href: catalogEntryPath("vehicles", entry),
        name: entry.name,
        class: entry.category,
        topSpeed: dashboardClaim(entry, "Top speed"),
        acceleration: dashboardClaim(entry, "Acceleration"),
        priceDisplay: dashboardClaim(entry, "Price shown"),
        img: entry.reviewedImage?.src,
        manufacturer: dashboardClaim(entry, "Manufacturer"),
      })),
      featuredWeapons: weapons.slice(0, 4).map((entry) => ({
        id: entry.id,
        href: catalogEntryPath("weapons", entry),
        name: entry.name,
        category: entry.category,
        damage: dashboardClaim(entry, "Damage"),
        range: dashboardClaim(entry, "Range"),
        acquisitionMethod: dashboardClaim(entry, "Acquisition method"),
        priceDisplay: dashboardClaim(entry, "Price shown"),
      })),
      featuredLocations: locsRes.status === "fulfilled" ? locsRes.value.slice(0, 4) : [],
      activeMission: missRes.status === "fulfilled" && missRes.value.length > 0 ? missRes.value[0] : null,
    };

    // Map latest articles to the Article type
    if (latestRes.status === "fulfilled" && !latestRes.value.error && latestRes.value.data?.length) {
      stats.latestArticles = (latestRes.value.data as DatabaseArticleRow[]).map((row) => ({
        title: row.title,
        excerpt: row.excerpt,
        date: row.published_at
          ? new Date(row.published_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "Recent",
        read: row.read_time || "4 min read",
        img: publicationImage(row.cover_image || "/img/taish-coastal-skyline.jpg", row.slug),
        tag: row.tag || row.category || "News",
        slug: row.slug,
        category: row.category,
      }));
    }

    return stats;
  } catch {
    // Return defaults on any error — dashboard never shows error state
    return defaults;
  }
}
