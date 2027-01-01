import { CHARACTER_GUIDES } from "./character-guides";
import { characterProfiles } from "./character-profile";

/** Articles rebuilt on 1 Jan 2027: pre-launch text removed, answers checked against the finished game. */
const reviewedAt = "2027-01-01T15:30:00.000Z";

const info = (slug: string, label: string) =>
  characterProfiles[slug]?.info.find((row) => row.label === label)?.value ?? "";

// Story order. Tommy's page spoils the plot, so he is left out of this list.
const castRows = Object.keys(CHARACTER_GUIDES)
  .filter((slug) => slug !== "tommy")
  .map((slug) => `| [${info(slug, "Full Name")}](/characters/${slug}) | ${info(slug, "Voice Actor")} | ${slug === "jason" || slug === "lucia" ? "From the start" : info(slug, "Chapter")} | ${info(slug, "Location")} |`)
  .join("\n");

export const charactersGuideRevision = {
  originalTitle: "GTA 6 Characters Explained: Jason, Lucia and Everyone Revealed",
  marker: "Do not assume their relationship is mechanically identical to GTA V",
  reviewedAt,
  untilReplaced: true,
  title: "GTA 6 Characters: Who They Are, Who Plays Them and When You Meet Them",
  description: "Every main GTA 6 character with their actor, the chapter you meet them in and where to find them. Spoilers kept out.",
  content: `GTA 6 has two playable characters, **Jason Duval** and **Lucia Caminos**. Dylan Rourke plays Jason and Manni L. Perez plays Lucia. Around them is a cast of smugglers, rappers, bank robbers and one very bad cop. The table shows who plays each one and when you first meet them. It leaves out what happens to them.

## GTA 6 cast and where you meet them

| Character | Actor | Chapter | Where |
| --- | --- | --- | --- |
${castRows}

Open a name for that character’s missions. Some of those pages carry story spoilers and say so at the top.

## Who is who in the Leonida Keys

Jason starts the game doing jobs for [Brian Heder](/characters/brian-heder), a smuggler with a boat yard in Key Lento. Brian is also his landlord. [Cal Hampton](/characters/cal) is Jason’s best friend and spends his day listening to Coast Guard radio. [Donnie](/characters/donnie) flies Brian’s seaplane. Mandy, one of Brian’s tenants, turns up in the mission Pipework. Lexie Shoaibi plays her and [confirmed the role herself](https://www.dexerto.com/gta/gta-6s-mandy-actress-responds-to-the-internet-going-crazy-over-her-character-3430710/).

## Who is who in Port Gellhorn

Chapter 2 moves to the Starlet Motel. [Vicki](/characters/vicki) lives next door, and her friend Dunk Porter buys stolen goods from you once you have met him in Girls’ Trip. Brad Fleischer plays Dunk. He [told LADbible](https://www.ladbible.com/entertainment/gaming/gta-6-dunk-actor-brad-fleischer-rockstar-ndas-139899-20261214) that he filmed the part over about five years and nobody ever officially said which game it was for. [Moses Watkins](/characters/mo-watkins) is the one to know for cars: he teaches you to steal and register them.

## Who is who in Vice City

[Boobie Ike](/characters/boobie-ike) owns the Jack of Hearts club. [Dre’Quan Priest](/characters/drequan-priest) runs the label Only Raw Records from there, with the duo [Real Dimez](/characters/real-dimez) as his act. Their missions are a different strand from the robberies, which belong to [Raul Bautista](/characters/raul-bautista) and [his crew](/characters/rauls-crew).

## Why Jason says so little

It is on purpose. Rockstar’s Rupert Humphries [told Destructoid](https://www.destructoid.com/gta-6-jason-nonchalant-1970s-heist-movie-inspiration/) the writers had Steve McQueen in *The Getaway* in mind, and that they studied former Army Rangers, who tend to speak only when they need to.

## Common questions

### Can you play as anyone besides Jason and Lucia?

No. They are the two playable leads. Here is [how to switch between them](/news/how-to-switch-characters-in-gta-6).

### Do you have to keep the romance going?

No. It is optional. Dates and jobs done together bring them closer, and ignoring your partner’s messages does the opposite.

*Sources: [VGC’s cast list from Rockstar’s credits](https://www.videogameschronicle.com/guide/gta-6-full-cast-confirmed-every-actor-in-grand-theft-auto-6/), [Output Lag’s character guide](https://outputlag.com/guides/gta-6-characters/), [Clutchbase’s character guide](https://clutchbase.app/gta6/guides/gta-6-characters) and [Rockstar’s character pages](https://www.rockstargames.com/VI/only-in-leonida).*`,
};

export const trailersRevision = {
  originalTitles: ["Trailer 2 Breakdown: 9 Hidden Details Analyzed"],
  marker: "This isn't another scene-by-scene breakdown",
  reviewedAt,
  title: "Every GTA 6 Trailer: Dates, Songs and What Made It Into the Game",
  seoTitle: "All GTA 6 Trailers: Dates, Songs and Details",
  description: "Every GTA 6 trailer in order, with its date, length and song, and where to find the things they showed in the finished game.",
  content: `Rockstar released three GTA 6 trailers and one long gameplay video before launch. The songs people ask about are Tom Petty’s “Love Is a Long Road” in Trailer 1, the Pointer Sisters’ “Hot Together” in Trailer 2 and Justice’s “Flower in a Hurricane” in the launch trailer.

## All GTA 6 trailers in order

| Video | Date | Length | Song |
| --- | --- | --- | --- |
| [Trailer 1](https://www.youtube.com/watch?v=QdBZY2fkU-0) | 4 December 2023 | 1:31 | “Love Is a Long Road”, Tom Petty |
| [Trailer 2](https://www.youtube.com/watch?v=FKUW7_I4QwA) | 6 May 2025 | 2:47 | “Hot Together”, The Pointer Sisters |
| An Extended Look | 27 August 2026 | 26:48 | Gameplay with no single song |
| [Launch Trailer](https://www.youtube.com/watch?v=rz1B4B2yBZY) | 15 October 2026 | 1:29 | “Flower in a Hurricane”, Justice with Tame Impala, SZA and King Gizzard & The Lizard Wizard |

Trailer 1 came out hours early, because a copy leaked the night before its planned 5 December premiere. Trailer 2 arrived with no warning, four days after the game was delayed to May 2026. The Extended Look was shown on Netflix first and reached YouTube the same day.

## Trailer places you can visit in the game

| What you saw | Where it is |
| --- | --- |
| The liquor store robbery that ends Trailer 1 | Uncle Jack’s Liquor in Port Gellhorn. The chain has two more stores in Vice City. |
| The club in Trailers 1 and 2 | Jack of Hearts in Crosstown, Vice City. Boobie Ike owns it. |
| The roof Jason is fixing in Trailer 2 | His first home in Key Lento, which he rents from Brian |
| Brian’s boat yard sign in Trailer 2 | Brian’s Boat Works & Marina in the Leonida Keys |
| The nightclub sign, NINE1NINE | Downtown Vice City |
| The rooftop meeting in the Extended Look | Effluvia, a rooftop bar |

## What changed by launch

- **The date.** Trailer 1 said 2025. The game came out on 19 November 2026.
- **The phone.** It looked like a prop in the trailers. In the game you use it all the time: the [WAiNK scanner](/guides/gta-6-key-lento-standout-vehicles) logs cars, tattoos and hidden spots.
- **The adverts.** Phil’s Ammu-Nation advert from Trailer 2 is for a real shop. All the gun stores are on [our map](/map).
- **First person.** No trailer showed it, and [the game has no official first-person mode](/news/gta-6-first-person-mode).

For the story scenes in the last one, read the [launch trailer breakdown](/news/gta-6-launch-trailer-breakdown). To put names to faces, see the [character list](/guides/all-main-characters-explained).

*Dates, lengths and songs: [MeowDB’s trailer list](https://meowdb.com/gta6/trailers), [Beebom on Trailer 2](https://beebom.com/gta-6-trailer-2-release-date) and [God is a Geek on the launch trailer](https://godisageek.com/2026/10/gta-6-launch-trailer-justice-ps5/).*`,
};

const HEISTS: { heading: RegExp; title: string; chapter: string; pays: string; what: string }[] = [
  { heading: /Heist Planning —/, title: "Heist Planning: the prep list with no marker", chapter: "3", pays: "–", what: "Raul’s checklist for the bank job" },
  { heading: /The Cartel Heist —/, title: "The Cartel Heist, phase by phase", chapter: "3", pays: "Depends on how clean the run is", what: "Sinfrontera National Bank" },
  { heading: /Child's Play —/, title: "Child’s Play: rescue Rafa", chapter: "4", pays: "$30,000", what: "Unlocks Power Play" },
  { heading: /Power Play —/, title: "Power Play: photograph the plans, rob the truck", chapter: "4", pays: "$40,000", what: "Opens the airport prep jobs" },
  { heading: /Close Surveillance —/, title: "Close Surveillance: the drone tail", chapter: "4", pays: "Nothing", what: "Airport prep, as Jason" },
  { heading: /Delivery Method —/, title: "Delivery Method: the TSS office", chapter: "4", pays: "Nothing", what: "Airport prep, as Jason" },
  { heading: /Team Building —/, title: "Team Building: Lucia’s cage fight", chapter: "4", pays: "Nothing", what: "Airport prep, as Lucia" },
  { heading: /VCIA Takedown —/, title: "VCIA Takedown: the airport heist", chapter: "4", pays: "$250,000", what: "Vice City International Airport" },
  { heading: /five hideouts no gang runs/, title: "Five robberies outside the story", chapter: "Any", pays: "Varies", what: "Hideouts run by independent crews" },
  { heading: /all 35 crimes/, title: "What gets you wanted: 35 crimes", chapter: "Any", pays: "–", what: "Worth reading before any robbery" },
];

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

const tidy = (text: string) => text
  .replace(/^No verified gameplay frame[^\n]*$/gm, "")
  .replace(/ ?No verified gameplay frame[^.\n]*\.(?: ?No image borrowed[^.\n]*\.)?/g, "")
  .replace(/ ?No image borrowed for this update\./g, "")
  .replace(/, covered above, which is why it lives in this guide/g, "")
  .replace(/, which is why this guide does not lean on a number/g, "")
  .replace(/ — and until this week our robbery coverage had not named any of them/g, "")
  .replace(/ and until this week our robbery coverage had not named any of them/g, "")
  .replace(/, covered in the section above/g, "")
  .replace(/, which are covered above/g, "")
  .replace(/ covered above/g, "")
  .replace(/, as above\./g, ".")
  .replace(/Sources for the \d+ December(?: [A-Z][^:\]]*?)? update:/g, "Sources:")
  .replace(/\[([^\]]+)\]\(https:\/\/kraken-stg\.ignimgs\.com[^)]*\)/g, "$1")
  .replace(/\n{3,}/g, "\n\n");

export const heistsGuide = {
  title: "GTA 6 Heists: Every Story Heist and Prep Job, in Order",
  description: "GTA 6 heist walkthroughs in story order: The Cartel Heist, VCIA Takedown and every prep job, with what each one pays and what you can miss.",
  reviewedAt,
};

/** Puts the heist walkthroughs in story order and drops the pre-launch opening. New CMS text still comes through. */
export function rebuildHeistsGuide(content: string): string {
  if (!content.includes("GTA VI plainly revolves around criminal jobs")) return content;
  const sections = content.split(/\n(?=## )/);
  const faq = sections.find((section) => section.startsWith("## Heist FAQs")) ?? "";
  const sources = [...faq.matchAll(/^\*Sources for[^\n]*$/gm)].map(([line]) => line);
  const found = HEISTS.flatMap((heist) => {
    const section = sections.find((text) => heist.heading.test(text.split("\n", 1)[0]));
    if (!section) return [];
    const name = heist.title.split(/[:,]/)[0].replace(/’/g, "'");
    const source = sources.find((line) => line.slice(0, 90).includes(name)) ?? (name === "Delivery Method" ? sources.find((line) => line.startsWith("*Sources for the 12 December update:")) : undefined);
    return [{ ...heist, text: tidy(`${section.split("\n").slice(1).join("\n").trim()}${source ? `\n\n${source}` : ""}`).trim() }];
  });
  if (found.length < 8) return content;
  return `GTA 6 has two big story heists: **The Cartel Heist** at the end of Chapter 3 and **VCIA Takedown** at the end of Chapter 4. You cannot pick a crew or an approach as you could in GTA 5. What you can change is the prep: some jobs before each heist decide how much time and equipment you get, and there is no mission replay. Keep a manual save before each one.

## All heists and prep jobs in story order

| Job | Chapter | Pays | What it is |
| --- | --- | --- | --- |
${found.map((heist) => `| [${heist.title}](#${anchor(heist.title)}) | ${heist.chapter} | ${heist.pays} | ${heist.what} |`).join("\n")}

If you only want money, the [best ways to make it](/guides/make-money-fast) are mostly outside the story. To see whether you can keep everyone alive in the bank, read [can you save Nicole](/news/gta-6-can-you-save-nicole-cartel-heist).

${found.map((heist) => `## ${heist.title}\n\n${heist.text}`).join("\n\n")}`;
}
