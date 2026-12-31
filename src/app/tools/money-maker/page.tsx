import { pageOpenGraph } from "@/lib/page-metadata";
﻿import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import { MoneyMakerClient } from "./money-maker-client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { ToolStatusBanner } from "@/components/tool-status-banner";
export const metadata: Metadata = {
  openGraph: pageOpenGraph("/tools/money-maker"),
  // Illustrative arithmetic with no GTA VI data: kept for users, out of the index.
  robots: { index: false, follow: true },
  title: "Illustrative Money-Making Scenario Comparator",
  description:
    "Compare net hourly returns using your own payout, cost and duration assumptions. No verified GTA VI economy data is supplied.",

  alternates: { canonical: "/tools/money-maker" },
};

export default function MoneyMakerPage() {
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
                    name: "Money-Making Method Finder & Grinding Strategies \u2014 Taish Gaming",
                    item: "https://www.taishgaming.com/tools/money-maker",
                  },
                ],
              }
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
          <span className="text-foreground font-bold">
            Money-Making Method Finder
          </span>
        </nav>

        {/* Header Hero */}
        <div className="mb-8">
<h1 className="text-foreground">Money-making method finder</h1>
          <p className="mt-3 text-sm text-muted-foreground max-w-2xl">
            Compare two editable scenarios using payout, costs and total run
            time. The examples do not represent confirmed GTA VI activities. Build two earning scenarios side by side — payout, costs and total run time for each — and compare the results to see which one earns more per hour. The scenarios are fan-made examples with editable inputs; no verified GTA VI money-making method or payout ranking exists.
          </p>
        </div>

        <MoneyMakerClient />
      </div>
    </SiteShell>
  );
}
