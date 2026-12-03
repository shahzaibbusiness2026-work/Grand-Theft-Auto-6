import { asConcept } from "@/lib/world-evidence";
import { ConceptNotice } from "@/components/concept-notice";
import { SiteShell } from "@/components/shells";
import { pageOpenGraph } from "@/lib/page-metadata";
// ISR: cache this public content page for 1 hour. Content changes
// infrequently via the CMS; per-request SSR was causing multi-second loads.
export const revalidate = 3600;

import { ThemeImage } from "@/components/theme-image";
import { MissionsClient } from "./missions-client";
import { Flag } from "lucide-react";
import type { Metadata } from "next";
import { canonicalMissions, type CanonicalMission } from "@/lib/canonical-data";
import { getMissions, type MissionRecord } from "@/lib/services/missions";

export const metadata: Metadata = {
  alternates: { canonical: "/missions" },
  openGraph: pageOpenGraph("/missions"),
  title: "GTA 6 Fan Mission Concepts & Planning",
  description:
    "Fictional mission-planning examples. Names, objectives, rewards, difficulty and unlocks are not verified GTA VI walkthrough data.",
  robots: { index: false, follow: true },
};

type DbMission = MissionRecord & {
  slug?: string;
  mission_type?: string;
  difficulty?: string;
  duration?: string;
  district?: string;
  cash_reward_display?: string;
  other_rewards?: string[];
  requirements?: string[];
  confidence?: string;
};

/** Map a DB mission row onto the CanonicalMission shape the client renders. */
function dbToCanonical(
  m: DbMission,
  match?: CanonicalMission,
): CanonicalMission {
  const objectives = (m.objectives || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  // A community-researched source can never support an "Observed in Official
  // Media" or "Credible Report" badge: force the honest "Community Identified"
  // tier (RUMORED) whenever the resolved source is community research.
  const resolvedConfidence = (m.confidence as CanonicalMission["confidence"]) || match?.confidence || "RUMORED";
  const resolvedSource = match?.source || "Unknown";
  const confidence =
    resolvedSource === "Community research" &&
    (resolvedConfidence === "CONFIRMED" || resolvedConfidence === "REPORTED")
      ? "RUMORED"
      : resolvedConfidence;
  return {
    id: m.id,
    slug: m.slug || match?.slug || m.id,
    title: m.name,
    type: (m.mission_type as CanonicalMission["type"]) || match?.type || "Main Story",
    character: (m.protagonist as CanonicalMission["character"]) || match?.character || "Both",
    difficulty: (m.difficulty as CanonicalMission["difficulty"]) || match?.difficulty || "Medium",
    duration: m.duration || match?.duration || "Unknown",
    district: m.district || match?.district || "Unknown",
    cashReward: match?.cashReward ?? null,
    cashRewardDisplay:
      m.cash_reward_display || match?.cashRewardDisplay || "TBD",
    otherRewards: m.other_rewards || match?.otherRewards || [],
    requirements: m.requirements || match?.requirements || [],
    objectives: objectives.length > 0 ? objectives : match?.objectives || [],
    choices: match?.choices || [],
    outcomes: match?.outcomes || [],
    unlocks: match?.unlocks || [],
    relatedMissions: match?.relatedMissions || [],
    confidence,
    source: resolvedSource,
    description: m.description || match?.description || "",
    guideTips: match?.guideTips || [],
    img: match?.img || "",
  };
}

export default async function MissionsPage() {
  // Live Supabase data first; canonical static entries fill anything not yet in the DB.
  let missions: CanonicalMission[] = canonicalMissions;
  try {
    // Timeout after 5s - don't let Supabase hang the page
    const timeout = new Promise<null>((_, reject) =>
      setTimeout(() => reject(new Error("timeout")), 5000),
    );
    const dbMissions = (await Promise.race([getMissions(), timeout])) as
      DbMission[] | null;
    if (dbMissions && dbMissions.length > 0) {
      const dbIds = new Set(dbMissions.map((m) => m.id.toLowerCase()));
      const dbNames = new Set(dbMissions.map((m) => m.name.toLowerCase()));
      const dbMapped = dbMissions.map((m) =>
        dbToCanonical(
          m,
          canonicalMissions.find(
            (c) =>
              c.id.toLowerCase() === m.id.toLowerCase() ||
              c.title.toLowerCase() === m.name.toLowerCase(),
          ),
        ),
      );
      const remaining = canonicalMissions.filter(
        (c) =>
          !dbIds.has(c.id.toLowerCase()) && !dbNames.has(c.title.toLowerCase()),
      );
      missions = [...dbMapped, ...remaining];
    }
  } catch {
    // Supabase unreachable — canonical data still renders
  }

  return (
    <SiteShell>
      <div className="container-site pt-6">
        <ConceptNotice subject="mission scenarios" />
      </div>
      {/* HERO */}
      <section className="container-site pt-6">
        <div className="card-surface relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <ThemeImage
            dark="/img/taish-coastal-skyline.jpg"
            light="/img/boat.jpg"
            alt="Leonida Missions"
            className="absolute right-0 top-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="relative px-6 py-12 sm:px-10 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-accent mb-3">
              <Flag className="h-3 w-3" /> Fan Concepts — Not Confirmed Missions
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-black uppercase leading-tight tracking-tight text-white">
              LEONIDA <span className="text-primary">MISSION CONCEPTS</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Fictional mission-planning examples — names, objectives,
              rewards and unlocks are not verified GTA VI missions. Browse
              the concepts and compare ideas; the real mission list arrives
              at launch.
            </p>
          </div>
        </div>

        {/* Global Live Stats Counter */}
        <div className="card-surface -mt-6 relative mx-4 sm:mx-6 grid grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border sm:grid-cols-3 rounded-2xl shadow-xl border border-border">
          {[
            [String(missions.length), "Fan Concepts Listed"],
            ["Lucia & Jason", "Dual Protagonists"],
            ["Pre-Release", "Expected List"],
          ].map(([v, l]) => (
            <div
              key={l}
              className="flex flex-col items-center gap-1 px-4 py-5 text-center"
            >
              <span className="font-display text-xl sm:text-2xl font-black text-accent">
                {v}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {l}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE MISSIONS FINDER */}
      <section className="container-site py-7">
        <MissionsClient initialMissions={missions.map(asConcept)} />
      </section>
    </SiteShell>
  );
}
