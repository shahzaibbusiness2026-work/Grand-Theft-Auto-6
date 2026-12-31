import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { SiteShell } from "@/components/shells";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";
import { ControlsClient } from "./controls-client";
import { CONTROL_SCREEN_SOURCE, ROCKSTAR_ACCESSIBILITY } from "@/lib/published-guide-revisions";

export const metadata: Metadata = {
  openGraph: pageOpenGraph("/controls"),
  title: "GTA 6 Controls: Full PS5 & Xbox Button Layout",
  description: "Every GTA 6 control for PS5 and Xbox: on foot, driving, flying helicopters and planes, shooting while driving, headlights, radio, melee and dodge.",
  alternates: { canonical: "/controls" },
};

export default function ControlsPage() {
  return (
    <SiteShell>
      <div className="bg-background text-foreground">
        <div className="container-site relative overflow-hidden py-10 sm:py-12">
          <div className="relative">
            <h1 className="font-display text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">
              GTA VI Controls
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300/90">
              Click the left stick to run on foot with the Default layout. Use Cross on PS5 or A on Xbox to jump or climb. The same button applies the handbrake in a car.
            </p>
            <p className="mt-3 max-w-3xl text-sm text-slate-600 dark:text-slate-300/90">
              Compare the game’s Default layout below, based on the{" "}
              <a href={CONTROL_SCREEN_SOURCE} className="font-bold underline">GTA Base guide drawn from the retail control menus</a>.
              Vehicle and melee shortcuts are checked against in-game screenshots in{" "}
              <a href="https://allthings.how/?p=362486" className="font-bold underline">All Things How&apos;s drive-by guide</a>,{" "}
              <a href="https://allthings.how/?p=362274" className="font-bold underline">its vehicle-menu guide</a>{" "}
              and{" "}
              <a href="https://allthings.how/how-to-punch-block-and-grapple-in-gta-6-ps5-melee-controls/" className="font-bold underline">its melee guide</a>.
              The headlight double-tap is from{" "}
              <a href="https://kotaku.com/here-are-some-super-useful-control-shortcuts-gta-6-doesnt-tell-you-about-2000759100" className="font-bold underline">Kotaku</a>.
            </p>

            <ControlsClient />

            <section className="mt-8">
              <h2 className="text-2xl font-bold">Change your control scheme</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                Pause and open <strong>Settings → Control Scheme</strong> to preview Default, Classic or Left-Handed. Rockstar also lists settings for stick deadzones, look and aim sensitivity and PS5 adaptive trigger effects.
                See <a href={ROCKSTAR_ACCESSIBILITY} className="font-bold underline">Rockstar&apos;s accessibility reference</a>.
              </p>
            </section>

            <p className="mt-8 text-sm text-muted-foreground">
              Pair this with the{" "}
              <Link href="/settings-guide" className="font-bold text-primary underline">
                settings guide
              </Link>{" "}
              for display, audio and controller options, and the{" "}
              <Link href="/weapons" className="font-bold text-primary underline">
                weapons database
              </Link>{" "}
              for source-backed weapon information.
            </p>

            <section className="mt-8 flex flex-col gap-4 rounded-2xl bg-primary p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Rocket className="mt-1 h-7 w-7 shrink-0 text-white" aria-hidden />
                <div>
                  <h2 className="font-bold text-2xl text-white">Stay Updated on GTA VI</h2>
                  <p className="text-[15px] text-white">
                    Get the latest guides, news and updates from TAISH GAMING.
                  </p>
                </div>
              </div>
              <Link
                href="/news"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white px-5 py-2.5 text-[15px] font-bold text-slate-900 shadow-lg transition hover:bg-white/90 dark:bg-white/15 dark:text-white dark:shadow-none dark:hover:bg-white/25 sm:self-auto"
              >
                Follow Us
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </section>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
