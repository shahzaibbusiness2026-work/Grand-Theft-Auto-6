import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/shells";
import { absoluteUrl, pageOpenGraph } from "@/lib/page-metadata";
import { serializeJsonLd } from "@/lib/utils";
import { STORY_CHAPTERS, STORY_MISSIONS } from "@/lib/story-missions";

export const metadata: Metadata = {
  title: "GTA 6 Missions List: All 93 in Order",
  description:
    "All 93 GTA 6 story missions in order, by chapter, with no plot details. See how many missions each chapter has and open the walkthroughs.",
  alternates: { canonical: "/missions" },
  openGraph: pageOpenGraph("/missions"),
};

const SOURCES = [
  ["All Things How", "https://allthings.how/gta-6-chapter-1-missions-list/"],
  ["KeenGamer", "https://www.keengamer.com/articles/guides/gta-6-walkthrough-all-chapters-and-story-missions-in-order/"],
  ["GameBoost", "https://gameboost.com/blog/gta-6-mission-list"],
  ["TalkEsport", "https://www.talkesport.com/gta-6/all-gta-6-chapters-missions-list/"],
] as const;
const BEEBOM = "https://beebom.com/gta-6-chapter-1-walkthrough/";

export default function MissionsPage() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Missions", item: absoluteUrl("/missions") },
            ],
          }),
        }}
      />
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span aria-hidden="true">›</span>
          <span className="text-foreground">Missions</span>
        </nav>

        <h1 className="mt-6 font-display text-4xl font-black leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          GTA 6 Missions List: All Story Missions in Order
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          GTA 6 has <strong>{STORY_MISSIONS.length} story missions in {STORY_CHAPTERS.length} chapters</strong>.
          They’re listed below by name only, with no plot details. Three names that give away the story are hidden.
        </p>

        <nav aria-label="Chapters" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STORY_CHAPTERS.map((chapter) => (
            <a key={chapter.number} href={`#chapter-${chapter.number}`}
              className="rounded-xl border border-border bg-card px-4 py-3 text-sm hover:border-accent">
              <span className="block font-bold">Chapter {chapter.number}</span>
              <span className="text-muted-foreground">{chapter.missions.length} missions</span>
            </a>
          ))}
        </nav>

        {STORY_CHAPTERS.map((chapter) => (
          <section key={chapter.number} id={`chapter-${chapter.number}`} className="mt-10 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold">Chapter {chapter.number}: {chapter.title}</h2>
            {chapter.number === 1 && (
              <p className="mt-2 leading-relaxed">
                Finish your optional jobs before you start Tourist Trap. It’s the chapter’s point of no return
                (<a className="underline" href={BEEBOM}>Beebom</a>), and you lose the cash you’re carrying.
              </p>
            )}
            <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {STORY_MISSIONS.filter((mission) => mission.chapter === chapter.number).map((mission) => (
                <li key={mission.number} className="flex gap-3 border-b border-border py-2.5">
                  <span className="w-6 shrink-0 text-right tabular-nums text-muted-foreground">{mission.number}</span>
                  {mission.href ? (
                    <Link href={mission.href} className="font-semibold text-accent underline">{mission.label} walkthrough</Link>
                  ) : (
                    <span className={mission.hidden ? "italic text-muted-foreground" : undefined}>{mission.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="mt-12 space-y-6 leading-relaxed">
          <h2 className="font-display text-2xl font-bold">GTA 6 missions FAQ</h2>
          <div>
            <h3 className="font-bold">Why do some lists say 91 missions?</h3>
            <p className="mt-1">They leave out two Chapter 2 missions, Thrillbillies and Twist Wrist, Smash, Grab. The game’s own Story Recap counts 93.</p>
          </div>
          <div>
            <h3 className="font-bold">Where can I see my finished missions?</h3>
            <p className="mt-1">Pause the game, open Progress, then choose Story Recap. Each chapter has its own tab.</p>
          </div>
          <div>
            <h3 className="font-bold">Do you have to play them in this order?</h3>
            <p className="mt-1">You play the chapters in order. Inside a chapter, some missions open at the same time, so your order can differ a little.</p>
          </div>
        </section>

        <p className="mt-10 text-sm text-muted-foreground">
          Checked 26 December 2026 against{" "}
          {SOURCES.map(([name, href], index) => (
            <span key={href}>{index > 0 && (index === SOURCES.length - 1 ? " and " : ", ")}<a className="underline" href={href}>{name}</a></span>
          ))}
          . This list comes from published guides, not our own playthrough. Spotted a mistake?{" "}
          <Link className="underline" href="/corrections">Tell us</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
