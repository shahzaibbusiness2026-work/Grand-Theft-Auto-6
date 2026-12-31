import { SiteShell } from "@/components/shells";
import { PlayerProgress } from "@/components/player-progress";
import { getSiteSettings } from "@/lib/services/settings";
import { FeatureDisabled } from "@/components/feature-disabled";
import { getReviewedProgressItems } from "@/lib/services/player-progress";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  openGraph: pageOpenGraph("/tracker"),
  title: "100% Completion Tracker & Checklist",
  description:
    "A preview of Taish Gaming's completion tracker. GTA VI requirements will be added when they can be checked; no game-completion rewards are currently asserted.",
  alternates: { canonical: "/tracker" },
};

export default async function TrackerPage() {
  const settings = await getSiteSettings();
  if (!(settings.publicToolToggles ?? []).includes("track_tool")) {
    return (
      <SiteShell>
        <FeatureDisabled title="Completion Tracker" />
      </SiteShell>
    );
  }
  // Admin-configured categories (site_settings.completion_tracker_config)
  // drive which checklist categories the public tracker shows.
  const items = await getReviewedProgressItems();

  return (
    <SiteShell>
      <div className="container-site py-8">
        {/* Header Hero */}
        <div className="mb-8">
<h1 className="text-foreground">Leonida completion tracker</h1>
          <p className="mt-3 text-sm text-muted-foreground max-w-2xl">
            Track your own progress against published, source-reviewed requirements.
            This checklist can be incomplete and is separate from the game’s official completion percentage.
          </p>
        </div>

        <PlayerProgress items={items} embeddedHeading />
      </div>
    </SiteShell>
  );
}
