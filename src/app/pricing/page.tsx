import { SiteShell } from "@/components/shells";
import { PricingClient } from "./pricing-client";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";

export const metadata: Metadata = {
    openGraph: pageOpenGraph("/pricing"),
  title: "Membership — Everything Is Free",
  description:
    "Taish Gaming has no paid plans. Every map, database, comparison, tracker and tool is free to use — no subscriptions, no paywalls, no hidden costs.",
  alternates: { canonical: "/pricing" },
  robots: { index: false, follow: true },
  };

export default function PricingPage() {
  return (
    <SiteShell>
      <div className="container-site py-12">
        {/* Header Hero */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
<h1 className="text-foreground">Membership</h1>
          <p className="text-sm text-muted-foreground">
            There are no paid plans on Taish Gaming. Everything here is free.
          </p>
        </div>

        <PricingClient />
      </div>
    </SiteShell>
  );
}
