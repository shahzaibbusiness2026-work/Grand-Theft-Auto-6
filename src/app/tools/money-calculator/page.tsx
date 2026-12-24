import { pageOpenGraph } from "@/lib/page-metadata";
﻿import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import { MoneyCalculatorClient } from "./money-calculator-client";
import { DollarSign, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { ToolStatusBanner } from "@/components/tool-status-banner";
export const metadata: Metadata = {
  openGraph: pageOpenGraph("/tools/money-calculator"),
  title: "GTA 6 Money Calculator: How Long to Save",
  description:
    "Use the GTA 6 money calculator to plan a savings goal: enter what you earn and see how many jobs or hours you still need to reach it.",

  alternates: { canonical: "/tools/money-calculator" },
};

export default function MoneyCalculatorPage() {
  return (
    <SiteShell>
      <ToolStatusBanner status="simulator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.taishgaming.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Tools",
                    item: "https://www.taishgaming.com/tools",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "GTA 6 Money Calculator \u2014 Hours, Missions & Estimated Goal Date",
                    item: "https://www.taishgaming.com/tools/money-calculator",
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Are these payout values guaranteed?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "No. Every preset is an illustrative savings target. Income, prices and playing time are your assumptions, not verified GTA VI payouts or purchase prices. A zero earning rate cannot reach a higher goal.",
                    },
                  },
                ],
              },
            ],
          }),
        }}
      />
      <div className="container-site py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">
            Tools
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-bold">Money Calculator</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-3">
            <DollarSign className="h-3 w-3" /> Financial Planning Utility
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
            GTA 6 <span className="text-primary">Money Calculator</span>
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Enter your current cash and what you want to save for. Use your recent
            payouts to estimate how many jobs or hours you have left. The worked
            example below shows how to account for money you earn during the story.
          </p>
        </div>

        <MoneyCalculatorClient />

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card-surface p-6 rounded-3xl border border-border space-y-3">
            <h2 className="font-display text-base font-bold text-foreground">
              Worked example with the $1,500 Safe Word reward
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Opening the practice safe during <em>Safe Word</em> pays $1,500,
              as documented in{" "}
              <a href="https://www.videogameschronicle.com/guide/gta-6-safe-word-mission-walkthrough-how-to-steal-the-practice-safe/" className="underline">
                VGC&apos;s mission walkthrough
              </a>{" "}and{" "}
              <a href="https://www.powerpyx.com/gta-6-safe-word-steal-the-practice-safe-walkthrough/" className="underline">
                PowerPyx&apos;s reward list
              </a>.
              Count that cash in your bankroll once you collect it.
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              <li>
                If that reward is your entire bankroll and you set a personal
                $5,000 goal, you have <strong className="text-foreground">$3,500 left to save</strong>.
              </li>
              <li>
                If your other jobs average $1,000 in net earnings, round up to{" "}
                <strong className="text-foreground">four jobs</strong>.
              </li>
              <li>
                If you track earnings by time and average $2,000 per hour, the
                same gap takes <strong className="text-foreground">1 hour and 45 minutes</strong>.
                The calculator displays that as 1.8 hours.
              </li>
            </ul>
          </div>
          <div className="card-surface p-6 rounded-3xl border border-border space-y-3">
            <h2 className="font-display text-base font-bold text-foreground">
              Assumptions &amp; limits
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              <li>
                Use your average take-home payout after expenses. The $1,000
                per job and $2,000 per hour above are example inputs.
              </li>
              <li>
                It assumes you play every day at the hours you set. A day off
                pushes the goal date back by a day.
              </li>
              <li>
                Add story rewards to your bankroll as you receive them. See the{" "}
                <Link href="/guides/make-money-fast" className="underline">GTA 6 money guide</Link>{" "}
                for earning methods available in your chapter.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
