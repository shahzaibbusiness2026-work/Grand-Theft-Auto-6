import Link from "next/link";
import { serializeJsonLd } from "@/lib/utils";

// Sources for the 15 Dec 2026 cast list ("gta 6 characters" 9,900/mo,
// "gta 6 characters name" 880/mo). Actors come from Rockstar's launch credits.
const VGC_CAST = "https://www.videogameschronicle.com/guide/gta-6-full-cast-confirmed-every-actor-in-grand-theft-auto-6/";
const OUTPUT_LAG = "https://outputlag.com/guides/gta-6-characters/";
const KEENGAMER_CAST = "https://www.keengamer.com/articles/news/rockstar-reveals-grand-theft-auto-vis-full-cast-with-dylan-rourke-as-jason/";

type CastRow = { name: string; role: string; meet: string; actor: string; href?: string };

const KEYS_AND_EARLY: CastRow[] = [
  { name: "Jason Duval", role: "Playable lead. Does jobs for drug runners in the Leonida Keys", meet: "Gone Fishing (Chapter 1)", actor: "Dylan Rourke", href: "/characters/jason" },
  { name: "Lucia Caminos", role: "Playable lead. Starts the game in prison", meet: "Prologue", actor: "Manni L. Perez", href: "/characters/lucia" },
  { name: "Brian Heder", role: "Jason’s landlord and boss, a veteran smuggler", meet: "End of Gone Fishing, at his marina (Chapter 1)", actor: "Stephen Root", href: "/characters/brian-heder" },
  { name: "Cal Hampton", role: "Jason’s friend and one of Brian’s associates", meet: "Gone Fishing (Chapter 1)", actor: "Bobby Moynihan", href: "/characters/cal" },
  { name: "Donnie", role: "Brian’s pilot, who drops packages", meet: "Gone Fishing (Chapter 1)", actor: "Brad Carter", href: "/characters/donnie" },
  { name: "Lori Heder", role: "Brian’s third wife, who runs the boat yard", meet: "Coming Home (Chapter 2)", actor: "Orlagh Cassidy", href: "/characters/lori-heder" },
  { name: "Kenton Rees", role: "Treasure hunter on Key Lento", meet: "Island Dreams", actor: "Machel Montano", href: "/characters/kenton-rees" },
  { name: "Andy", role: "Lucia’s friend, who kept her clothes", meet: "Coming Home (Chapter 2)", actor: "Mallory Wu" },
  { name: "Vicki", role: "Lucia’s neighbour at the motel", meet: "Girls’ Trip (Chapter 2)", actor: "Taryn Manning", href: "/characters/vicki" },
  { name: "Dunk", role: "Vicki’s friend", meet: "Girls’ Trip", actor: "Brad Fleischer" },
  { name: "Moses “Mo” Watkins", role: "Car booster who registers stolen cars", meet: "Moses", actor: "Aaron Morton", href: "/characters/mo-watkins" },
];

const VICE_CITY: CastRow[] = [
  { name: "Mia Caminos", role: "Lucia’s mother, who works in real estate", meet: "Mami Knows Best (Chapter 3)", actor: "Roselyn Sanchez", href: "/characters/mia-caminos" },
  { name: "Boobie Ike", role: "Owns the Jack of Hearts club, real estate and a studio", meet: "Welcome to Vice City (Chapter 3)", actor: "Mike Forbs", href: "/characters/boobie-ike" },
  { name: "Dre’Quan Priest", role: "Runs Only Raw Records from Boobie’s club", meet: "Welcome to Vice City (Chapter 3)", actor: "Naiqui Macabroad", href: "/characters/drequan-priest" },
  { name: "Real Dimez (Roxy and Bae-Luxe)", role: "Rap duo signed to Only Raw", meet: "Top Billing", actor: "Krissy Celess and Hood Brat", href: "/characters/real-dimez" },
  { name: "Raul Bautista", role: "Bank robber, Brian’s old cellmate and crew leader", meet: "Chapter 3", actor: "Manny Perez", href: "/characters/raul-bautista" },
  { name: "Karim", role: "Raul’s tech man for alarms and cameras", meet: "Credit Check (Chapter 3)", actor: "Rafi Silver", href: "/characters/rauls-crew" },
  { name: "Andrea", role: "Runs cons for Raul’s crew", meet: "Credit Check (Chapter 3)", actor: "Christine Spang", href: "/characters/rauls-crew" },
  { name: "Valentina", role: "Moves Raul’s money through shell companies", meet: "Credit Check (Chapter 3)", actor: "Josephine Phoenix", href: "/characters/rauls-crew" },
  { name: "DWNPLY", role: "Rival rapper", meet: "Top Billing", actor: "Denzel Curry", href: "/characters/dwnply" },
];

const LATE_STORY: CastRow[] = [
  { name: "Captain Aldo Méndez", role: "Serious Crime Task Force officer", meet: "Sunset (Chapter 4)", actor: "Chris McKinney", href: "/characters/aldo-mendez" },
  { name: "Kordell Grant", role: "Runs a bodybuilder gym crew", meet: "Making Gainz (Chapter 4)", actor: "Michael Jai White", href: "/characters/kordell-grant" },
  { name: "Andrés de León", role: "Businessman you guard", meet: "Party Hard (Chapter 4)", actor: "J. Eddie Martinez" },
  { name: "Giorgio Gallo", role: "Owns the penthouse you wake up in", meet: "Bird in the Hand (Chapter 5)", actor: "Sergio Castellitto", href: "/characters/giorgio-gallo" },
  { name: "Vinny Capsik", role: "Runs Gallo’s crew", meet: "Chapter 5", actor: "Roger Wayne" },
];

const FAQ = [
  ["Who are the main characters in GTA 6?", "Jason Duval and Lucia Caminos. Both are playable, and you can switch between them freely after the Chapter 2 mission Breakfast Run."],
  ["Who voices Jason and Lucia in GTA 6?", "Dylan Rourke plays Jason Duval and Manni L. Perez plays Lucia Caminos, according to Rockstar’s launch credits."],
  ["How many characters are in GTA 6?", "Rockstar’s main cast credits list 57 named characters. Counting every credited role, the game has more than 200."],
  ["Who voices Raul Bautista?", "Manny Perez plays Raul Bautista, the bank robber who leads the heist crew from Chapter 3."],
] as const;

function CastTable({ rows, caption }: { rows: CastRow[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-card text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3">Character</th>
            <th scope="col" className="px-4 py-3">Who they are</th>
            <th scope="col" className="px-4 py-3">Where you meet them</th>
            <th scope="col" className="px-4 py-3">Played by</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border">
              <th scope="row" className="px-4 py-3 font-bold">
                {row.href ? <Link href={row.href} className="text-primary underline">{row.name}</Link> : row.name}
              </th>
              <td className="px-4 py-3">{row.role}</td>
              <td className="px-4 py-3">{row.meet}</td>
              <td className="px-4 py-3">{row.actor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Server-rendered cast list under the interactive profiles. */
export function CastGuide() {
  return (
    <section aria-labelledby="cast-list-heading" className="container-site max-w-5xl space-y-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }),
        }}
      />
      <h2 id="cast-list-heading" className="font-display text-3xl font-bold">GTA 6 characters list</h2>
      <p className="max-w-3xl leading-relaxed">
        <strong>GTA 6 has two playable characters, Jason Duval and Lucia Caminos</strong>, and a large supporting cast across the Leonida Keys and Vice City. The actors come from Rockstar’s launch credits, as listed by{" "}
        <a href={VGC_CAST} className="text-primary underline">VGC</a>. The mission where you first meet each character comes from{" "}
        <a href={OUTPUT_LAG} className="text-primary underline">Output Lag’s character guide</a>. The tables below avoid story spoilers up to Chapter 3.
      </p>

      <h3 className="font-display text-2xl font-bold">The Keys crew and Lucia’s circle</h3>
      <p className="max-w-3xl text-muted-foreground">Chapter 1 is mostly Jason’s work for Brian in the Keys. Lucia’s friends join the story when she gets out of prison in Chapter 2.</p>
      <CastTable rows={KEYS_AND_EARLY} caption="GTA 6 characters in the Leonida Keys and Chapters 1 and 2" />

      <h3 className="font-display text-2xl font-bold">Vice City: Boobie Ike, Only Raw and Raul’s crew</h3>
      <p className="max-w-3xl text-muted-foreground">From Chapter 3 the story moves to Vice City, where the music business and Raul’s heist crew take over.</p>
      <CastTable rows={VICE_CITY} caption="GTA 6 characters in Vice City from Chapter 3" />

      <details className="rounded-xl border border-border bg-card p-4">
        <summary className="cursor-pointer font-bold">Spoilers: Chapter 4 and 5 characters and cameos</summary>
        <div className="mt-4 space-y-4">
          <CastTable rows={LATE_STORY} caption="GTA 6 characters from Chapters 4 and 5" />
          <p className="text-sm text-muted-foreground">
            Lucia’s son also has a <Link href="/characters/tommy" className="text-primary underline">profile</Link>. Two characters from earlier games make cameos: Jimmy De Santa from GTA 5 in Chapter 4, and Niko Bellic from GTA 4 in Chapter 5 (
            <a href={OUTPUT_LAG} className="text-primary underline">Output Lag</a>). Read more in our{" "}
            <Link href="/news/gta-6-niko-bellic-cameo" className="text-primary underline">Niko Bellic cameo article</Link>.
          </p>
        </div>
      </details>

      <p className="max-w-3xl text-sm text-muted-foreground">
        The full credits run to more than 200 roles, including the radio hosts. See{" "}
        <a href={KEENGAMER_CAST} className="text-primary underline">KeenGamer’s complete cast table</a> for every credited part, and our{" "}
        <Link href="/news/gta-6-radio-stations-podcasts-revealed" className="text-primary underline">radio stations guide</Link> for the DJs.
      </p>

      <h2 className="font-display text-2xl font-bold">GTA 6 characters FAQ</h2>
      <div className="space-y-4">
        {FAQ.map(([question, answer]) => (
          <div key={question}>
            <h3 className="font-bold">{question}</h3>
            <p className="text-muted-foreground">{answer}</p>
          </div>
        ))}
      </div>
      <p className="max-w-3xl">
        Want the story set-up without spoilers? Read{" "}
        <Link href="/guides/all-main-characters-explained" className="text-primary underline">GTA 6 story and characters explained</Link>, or take the{" "}
        <Link href="/tools/character-quiz" className="text-primary underline">which GTA 6 character are you quiz</Link>.
      </p>
    </section>
  );
}
