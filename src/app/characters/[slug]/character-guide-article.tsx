import Link from "next/link";
import { CHARACTER_GUIDES, GUIDE_LINKS } from "@/lib/character-guides";
import { serializeJsonLd } from "@/lib/utils";

/**
 * Server-rendered guide text under the profile tabs, so every profile has
 * indexable copy. The first section is shown in the Overview tab, so it
 * starts from the second.
 */
export function CharacterGuideArticle({ slug }: { slug: string }) {
  const guide = CHARACTER_GUIDES[slug];
  if (!guide) return null;
  const links = GUIDE_LINKS[slug] ?? [];
  return (
    <article className="bg-[#f7f5ff] pb-14 text-slate-800 dark:bg-[#07071a] dark:text-slate-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: guide.faq.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }),
        }}
      />
      <div className="container-site max-w-3xl space-y-8">
        {guide.spoiler && (
          <p role="note" className="rounded-xl border border-amber-400/60 bg-amber-50 p-4 text-sm font-semibold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            Spoiler warning: this profile covers events from {guide.chapter} of GTA 6’s story.
          </p>
        )}
        {guide.sections.slice(1).map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {guide.name} missions
          </h2>
          <p>You first meet {guide.name} in <strong>{guide.firstMet}</strong> ({guide.chapter}). Missions they appear in include:</p>
          <ul className="list-disc space-y-1 pl-6">
            {guide.missions.map((mission) => <li key={mission}>{mission}</li>)}
          </ul>
        </section>

        {guide.actor && (
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Who voices {guide.name} in GTA 6?
            </h2>
            <p>{guide.name} {/ and /.test(guide.name) || guide.name.includes(",") ? "are" : "is"} played by <strong>{guide.actor}</strong>, according to Rockstar’s launch credits.</p>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{guide.name} FAQ</h2>
          {guide.faq.map(([question, answer]) => (
            <div key={question}>
              <h3 className="font-bold text-slate-900 dark:text-white">{question}</h3>
              <p className="text-slate-600 dark:text-slate-400">{answer}</p>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Read next</h2>
          <ul className="list-disc space-y-1 pl-6">
            {guide.related.map((rel) => (
              <li key={rel.slug}>
                <Link href={`/characters/${rel.slug}`} className="font-semibold text-[#d0157a] underline dark:text-[#ff6bbd]">{rel.name}</Link> ({rel.label})
              </li>
            ))}
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="font-semibold text-[#d0157a] underline dark:text-[#ff6bbd]">{link.label}</Link>
              </li>
            ))}
            <li><Link href="/characters" className="font-semibold text-[#d0157a] underline dark:text-[#ff6bbd]">All GTA 6 characters</Link></li>
          </ul>
        </section>

        <section className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <h2 className="font-bold text-slate-900 dark:text-white">Sources</h2>
          <ul className="list-disc space-y-1 pl-6">
            {guide.sources.map((source) => (
              <li key={source.href}><a href={source.href} className="underline" target="_blank" rel="noreferrer">{source.label}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
