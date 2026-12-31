import { PUBLIC_TOOL_COPY } from "@/lib/public-tool-copy";
import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import { WeaponDpsCalculatorClient } from "./weapon-dps-calculator-client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { ToolStatusBanner } from "@/components/tool-status-banner";
import { pageOpenGraph } from "@/lib/page-metadata";
export const metadata: Metadata = {
  openGraph: pageOpenGraph("/tools/weapon-dps-calculator"),
  title: "GTA 6 Weapon DPS Calculator",
  description: PUBLIC_TOOL_COPY["/tools/weapon-dps-calculator"],

  alternates: { canonical: "/tools/weapon-dps-calculator" },
};

export default function WeaponDpsCalculatorPage() {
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
                    name: "GTA 6 Weapon DPS Calculator \u2014 Damage, Fire Rate & Attachments",
                    item: "https://www.taishgaming.com/tools/weapon-dps-calculator",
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
            Weapon DPS Calculator
          </span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 max-w-2xl">
<h1 className="text-foreground">GTA 6 weapon DPS calculator</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Type in a weapon’s damage, pellets, fire rate and magazine size to see its damage per second. Tick attachments to see what they would change.
          </p>
        </div>

        <WeaponDpsCalculatorClient />
      </div>
    </SiteShell>
  );
}
