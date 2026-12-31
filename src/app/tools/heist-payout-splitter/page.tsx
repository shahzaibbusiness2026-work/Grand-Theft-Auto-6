import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import { HeistPayoutSplitterClient } from "./heist-payout-splitter-client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { ToolStatusBanner } from "@/components/tool-status-banner";
import { PUBLIC_TOOL_COPY } from "@/lib/public-tool-copy";
import { pageOpenGraph } from "@/lib/page-metadata";
const title = "GTA 6 Heist Split Calculator: Custom Inputs";
const description = PUBLIC_TOOL_COPY["/tools/heist-payout-splitter"];
export const metadata: Metadata = {
    openGraph: pageOpenGraph("/tools/heist-payout-splitter"),
  title,
  description,

  alternates: { canonical: "/tools/heist-payout-splitter" },
};

export default function HeistPayoutSplitterPage() {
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
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.taishgaming.com/" },
                  { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.taishgaming.com/tools" },
                  { "@type": "ListItem", position: 3, name: title, item: "https://www.taishgaming.com/tools/heist-payout-splitter" },
                ],
              }
            ],
          }),
        }}
      />
      <div className="container-site py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-bold">Heist Payout Splitter</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 max-w-2xl">
<h1 className="text-foreground">GTA 6 heist payout splitter</h1>
          <p className="mt-3 text-sm text-muted-foreground">{description} Start from a heist preset or enter your own total, add crew members and set the cut for each member — the cuts must add up to 100% before the split is calculated. Copy the result to share it with your crew. The totals and percentages are yours; no GTA VI heist payout or rule is confirmed here.</p>
        </div>

        <HeistPayoutSplitterClient />
      </div>
    </SiteShell>
  );
}
