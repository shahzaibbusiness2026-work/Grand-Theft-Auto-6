import clusters from "./topic-clusters.json";
import mergedPages from "./merged-pages.json";
import { PROTECTED_MARKDOWN } from "./character-links";

export type ReadNext = { topic: string; links: { href: string; label: string }[] };

/**
 * Links to the next pages in the same topic. Each page points at the ones after
 * it and the list wraps round, so every page in a topic gets the same number of
 * links. (24 Dec 2026: 40 of 149 articles had no link from any other article.)
 * Add new articles to topic-clusters.json.
 */
export function readNext(path: string, count = 4): ReadNext | null {
  const cluster = clusters.find(({ pages }) => pages.some(([href]) => href === path));
  if (!cluster) return null;
  const at = cluster.pages.findIndex(([href]) => href === path);
  const links = Array.from({ length: Math.min(count, cluster.pages.length - 1) }, (_, i) => {
    const [href, label] = cluster.pages[(at + i + 1) % cluster.pages.length];
    return { href, label };
  }).filter(({ href }) => !Object.hasOwn(mergedPages, href));
  return { topic: cluster.topic, links };
}

// Phrases that always mean the linked page. Loose words such as "takedown" or
// "enterable" are left out because they matched unrelated sentences.
const PHRASES: readonly (readonly [RegExp, string])[] = [
  [/\bmoney glitch(?:es)?\b|\bmake money\b/i, "/guides/make-money-fast"],
  [/\bBigfoot\b|\bSkunk Ape\b/, "/news/gta-6-bigfoot-location"],
  [/\bswitch(?:ing)? characters\b/i, "/news/how-to-switch-characters-in-gta-6"],
  [/\bThe Game Awards(?: 2026)?\b/, "/news/gta-6-game-awards-2026-results"],
  [/\bNiko Bellic\b/, "/news/gta-6-niko-bellic-cameo"],
  [/\bFresh Evidence\b/, "/guides/gta-6-fresh-evidence-mission-guide"],
  [/\bIndustrial Weed Grow\b/, "/guides/gta-6-weed-grow-guide"],
  [/\bPet Cemetery\b/, "/guides/gta-6-pet-cemetery-fortune-teller"],
  [/\bpickup trucks\b/i, "/guides/gta-6-best-pickup-trucks"],
  [/\bMammoth Dodo\b/, "/news/gta-6-watercraft-aircraft-guide"],
  [/\bfirst-person mode\b/i, "/news/gta-6-first-person-mode"],
  [/\bExtended Look\b/, "/news/gta-6-netflix-extended-look-breakdown"],
  [/\bThe Cartel Heist\b/, "/news/gta-6-can-you-save-nicole-cartel-heist"],
  [/\bSnap Gun\b/, "/news/gta-6-yasmani-jewelry-jobs-safe-codes"],
  [/\brandom events?\b/i, "/news/gta-6-random-events"],
  [/\bChristmas house\b/i, "/news/gta-6-christmas-house-location"],
  [/\bcollectible cards\b/i, "/guides/gta-6-collectible-cards-port-gellhorn"],
  [/\bclothing stores\b/i, "/guides/gta-6-clothing-stores"],
  [/\bRusso Bunkers?\b/i, "/guides/gta-6-project-rumba"],
  [/\bluxury watches\b/i, "/guides/gta-6-luxury-watch-locations"],
  [/\bbook swaps\b/i, "/guides/gta-6-book-swap-locations"],
  [/\bstat boosts\b/i, "/guides/gta-6-permanent-stat-boosts"],
  [/\bcheat codes\b/i, "/news/gta-6-cheat-codes"],
  [/\balligators\b/i, "/news/vice-city-wildlife-ecosystem"],
  [/\bPort Gellhorn\b/, "/news/gta-6-port-gellhorn-forgotten-coast-guide"],
  [/\bUltimate Edition\b/, "/guides/gta-6-ultimate-edition-bonus-locations"],
  [/\b212 ?GB\b/i, "/news/gta-6-file-size-210-gb-ps5-storage-guide"],
];
const MAX_PHRASE_LINKS = 4;

/** Links the first fitting mention of a topic that has its own page. */
export function linkTopicPhrases(content: string, self: string): string {
  const lines = content.split("\n");
  let added = 0;
  for (const [phrase, href] of PHRASES) {
    if (added >= MAX_PHRASE_LINKS) break;
    if (href === self || content.includes(href)) continue;
    for (let i = 0; i < lines.length; i += 1) {
      // Headings, tables, images, sources and the direct answer stay as written.
      if (i === 0 || /^\s*(#|\||!|\*?\**Sources|- \[|\*Updated|\*Checked)/i.test(lines[i]) || /https?:.*https?:/.test(lines[i])) continue;
      const parts = lines[i].split(PROTECTED_MARKDOWN);
      const at = parts.findIndex((part, index) => index % 2 === 0 && phrase.test(part));
      if (at < 0) continue;
      parts[at] = parts[at].replace(phrase, (match) => `[${match}](${href})`);
      lines[i] = parts.join("");
      added += 1;
      break;
    }
  }
  return lines.join("\n");
}
