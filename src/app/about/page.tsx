import React from "react";
import { Metadata } from "next";
import { } from "lucide-react";
import Link from "next/link";
import { SiteShell } from "@/components/shells";

export const metadata: Metadata = {
  title: { absolute: "About Taish Gaming | About Taish Gaming" },
  description: "Taish Gaming separates Rockstar-confirmed GTA VI facts, trailer observations, attributed reporting and fan speculation in its independent database.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about",
    title: "About Taish Gaming | About Taish Gaming",
    description: "Taish Gaming separates Rockstar-confirmed GTA VI facts, trailer observations, attributed reporting and fan speculation in its independent database.",
    images: ["/img/taish-coastal-skyline.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Taish Gaming | About Taish Gaming",
    description: "Taish Gaming separates Rockstar-confirmed GTA VI facts, trailer observations, attributed reporting and fan speculation in its independent database.",
    images: ["/img/taish-coastal-skyline.jpg"],
  },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="container-site py-12 sm:py-16 space-y-12">
        {/* Hero */}
        <div className="max-w-3xl space-y-4">
          <h1 className="text-foreground">About Taish Gaming</h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Taish Gaming is a GTA 6 fan site run by one person, Shah Zaib, from Pakistan. It covers the cars, weapons, places, missions and Easter eggs in the game, using Rockstar’s own material, gameplay and reports we name. When something is not confirmed, the page says so.
          </p>
        </div>

        {/* Disclaimer Notice */}
        <div className="max-w-3xl border-l-2 border-border pl-5">
          <div className="text-sm leading-relaxed space-y-1">
            <p className="font-bold text-foreground">Not an official site</p>
            <p className="text-muted-foreground">
              Taish Gaming is an independent, unofficial fan site. We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with Rockstar Games, Take-Two Interactive Software, Inc., or any of their subsidiaries or affiliates. The official Rockstar Games website can be found at <a href="https://www.rockstargames.com" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-foreground">rockstargames.com</a>.
            </p>
          </div>
        </div>

        {/* What you will find here */}
        <div className="max-w-4xl space-y-4">
          <h2 className="text-foreground">What you will find here</h2>
          <ul className="grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground leading-relaxed">
            <li className="rounded-xl border border-border bg-card p-4">
              <Link href="/vehicles" className="font-bold text-foreground underline">Vehicles and weapons</Link>: ratings, prices and where to find each one, plus a side-by-side comparison.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <Link href="/gta-6-world" className="font-bold text-foreground underline">The world</Link>: wildlife, food, hotels, gangs, clothing and radio across Leonida.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <Link href="/map" className="font-bold text-foreground underline">The map</Link>: more than 3,000 named places on a map of Leonida that we drew ourselves, based on Rockstar’s game map.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <Link href="/news" className="font-bold text-foreground underline">News and guides</Link>: walkthroughs, settings, money and what changed in the latest update.
            </li>
          </ul>
        </div>

        {/* How we label information */}
        <div className="max-w-4xl space-y-4">
          <h2 className="text-foreground">How we label information</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Nothing on this site is labelled confirmed unless Rockstar officially confirmed it. Everywhere else, we use these tiers so you can judge each claim for yourself:
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
            <li><span className="font-bold text-foreground">Officially confirmed</span>: stated by Rockstar in a trailer, on its site, or in a press release.</li>
            <li><span className="font-bold text-foreground">Observed in official media</span>: visible in a trailer, screenshot, or official artwork, but not stated in words.</li>
            <li><span className="font-bold text-foreground">Credible report</span>: reported by established press or preview coverage, not by Rockstar directly.</li>
            <li><span className="font-bold text-foreground">Community identified</span>: identified by fans or the community from footage and screenshots.</li>
            <li><span className="font-bold text-foreground">Speculation</span>: a guess, clearly marked as one, never presented as fact.</li>
          </ul>
        </div>

        {/* Corrections + after launch */}
        <div className="max-w-4xl space-y-4">
          <h2 className="text-foreground">Corrections, and how we update</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Information about a live game changes fast, and we get things wrong sometimes. If you spot an error, tell us through the <Link href="/contact" className="font-bold text-foreground underline">contact page</Link> and we will fix it. Since the November 19, 2026 launch, we have been replacing pre-launch reporting with information from the released game. Each page names the sources it relies on.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            For the fine print, see our <Link href="/terms" className="font-bold text-foreground underline">Terms of Service</Link>, <Link href="/disclaimer" className="font-bold text-foreground underline">Disclaimer</Link>, and <Link href="/privacy" className="font-bold text-foreground underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
