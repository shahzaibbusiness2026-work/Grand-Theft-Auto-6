import clusters from "./topic-clusters.json";
import mergedPages from "./merged-pages.json";

type Cluster = { topic: string; tool?: string[]; pages: string[][] };
export type ReadNext = { topic: string; links: { href: string; label: string }[] };

/**
 * A short list: the next two pages in the same topic, plus the tool that fits it.
 * The list wraps round, so every page is linked from two others in its topic.
 * (24 Dec 2026: 40 of 149 articles had no link from any other article.)
 * Add new articles to topic-clusters.json. Keep it at two; the owner asked for
 * few links, only where they help.
 */
export function readNext(path: string, count = 2): ReadNext | null {
  const cluster = (clusters as Cluster[]).find(({ pages }) => pages.some(([href]) => href === path));
  if (!cluster) return null;
  const at = cluster.pages.findIndex(([href]) => href === path);
  const next = Array.from({ length: Math.min(count, cluster.pages.length - 1) },
    (_, i) => cluster.pages[(at + i + 1) % cluster.pages.length]);
  const links = [...next, ...(cluster.tool ? [cluster.tool] : [])]
    .filter(([href]) => !Object.hasOwn(mergedPages, href))
    .map(([href, label]) => ({ href, label }));
  return { topic: cluster.topic, links };
}
