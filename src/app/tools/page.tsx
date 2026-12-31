import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Free GTA 6 Tools, Calculators & Trackers | Taish Gaming" },
  description:
    "Explore Taish Gaming's GTA 6 interactive tools, including the Leonida map, vehicle and weapon comparisons, completion tracker, calculators and planners.",
  alternates: { canonical: "/tools" },
  openGraph: { type: "website", url: "/tools",
    title: "Free GTA 6 Tools, Calculators & Trackers | Taish Gaming",
    description:
      "Explore Taish Gaming's GTA 6 interactive tools, including the Leonida map, vehicle and weapon comparisons, completion tracker, calculators and planners.",
    images: ["/img/taish-coastal-skyline.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free GTA 6 Tools, Calculators & Trackers | Taish Gaming",
    description:
      "Explore Taish Gaming's GTA 6 interactive tools, including the Leonida map, vehicle and weapon comparisons, completion tracker, calculators and planners.",
    images: ["/img/taish-coastal-skyline.jpg"],
  },
};

import { ALL_TOOLS } from "@/lib/tools-data";

const CATEGORIES = [
  "All Tools",
  "Maps & Exploration",
  "Databases & Compare",
  "Financial & Business",
  "Combat & Loadouts",
  "AI & Assistance",
  "Guides & Reference",
] as const;

export default function ToolsPage() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Taish Gaming Tools",
            description: "Interactive tools and calculators for Grand Theft Auto VI.",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Money & Goal Calculator", item: "https://www.taishgaming.com/tools/money-calculator" },
              { "@type": "ListItem", position: 2, name: "Money-Making Method Finder", item: "https://www.taishgaming.com/tools/money-maker" },
              { "@type": "ListItem", position: 3, name: "Tactical Loadout Builder", item: "https://www.taishgaming.com/tools/loadout-builder" },
              { "@type": "ListItem", position: 4, name: "Vehicle Upgrade Calculator", item: "https://www.taishgaming.com/tools/vehicle-upgrade-calculator" },
              { "@type": "ListItem", position: 5, name: "Map Distance Calculator", item: "https://www.taishgaming.com/tools/map-distance-calculator" },
              { "@type": "ListItem", position: 6, name: "Day/Night Time Converter", item: "https://www.taishgaming.com/tools/day-night-converter" },
              { "@type": "ListItem", position: 7, name: "Weapon DPS Calculator", item: "https://www.taishgaming.com/tools/weapon-dps-calculator" },
              { "@type": "ListItem", position: 8, name: "Heist Payout Splitter", item: "https://www.taishgaming.com/tools/heist-payout-splitter" },
              { "@type": "ListItem", position: 9, name: "Garage Planner", item: "https://www.taishgaming.com/tools/garage-planner" },
              { "@type": "ListItem", position: 10, name: "Which GTA 6 Character Are You?", item: "https://www.taishgaming.com/tools/character-quiz" },
              { "@type": "ListItem", position: 11, name: "Download Time Calculator", item: "https://www.taishgaming.com/tools/download-time-calculator" },
            ],
          }),
        }}
      />
      <div className="container-site py-8">
        {/* Header Hero */}
        <div className="mb-10">
          <div className="relative z-10 max-w-2xl space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-black uppercase leading-tight tracking-tight text-foreground">
              GTA 6 tools and calculators
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {ALL_TOOLS.length} free tools for GTA 6: an interactive map of Leonida, vehicle and weapon comparisons, money calculators and checklists. No account needed. Tools marked “Example numbers” let you plan with your own figures, because the game&apos;s exact values are not confirmed.
            </p>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="space-y-12">
          {CATEGORIES.filter((c) => c !== "All Tools").map((cat) => {
            const catTools = ALL_TOOLS.filter((t) => t.category === cat);
            return (
              <section key={cat} className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {cat}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {catTools.length} {catTools.length === 1 ? "tool" : "tools"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {catTools.map((t) => {
                    const IconComponent = t.icon;
                    return (
                      <Link
                        key={t.id}
                        href={t.href}
                        className="card-carbon p-6 flex flex-col justify-between border border-border hover:border-primary/60 transition-all duration-200 group bg-card hover:bg-card "
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="p-2.5 rounded-xl bg-muted text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                              <IconComponent className="h-5 w-5" />
                            </span>
                            {t.status === "simulator" && t.href !== "/map" && (
                              <span className="text-xs font-medium text-muted-foreground">Example numbers</span>
                            )}
                          </div>

                          <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                            {t.name}
                          </h3>

                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t.desc}
                          </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-sm font-semibold text-accent group-hover:text-foreground transition-colors">
                          <span>Open</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Suggest / Contact Bar */}
        <div className="card-carbon p-6 md:p-8 mt-16 border-border flex flex-col sm:flex-row items-center justify-between gap-6 bg-card/60">
          <div className="flex items-center gap-4">
            <span className="h-12 w-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
              <Wrench className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-foreground uppercase tracking-wider">
                Missing a tool?
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Tell us what would help you in GTA 6 and we will look at building it.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="btn-secondary text-sm px-5 py-2.5 min-h-[44px] font-semibold whitespace-nowrap"
          >
            Send an idea
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
