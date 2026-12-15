import retired from "./retired-news.json";

/**
 * News articles merged into a stronger page. next.config.mjs redirects each slug
 * to its destination; listings and the sitemap leave them out.
 */
export const RETIRED_NEWS: Readonly<Record<string, string>> = retired;

export function isRetiredNews(slug?: string | null): boolean {
  return !!slug && Object.hasOwn(RETIRED_NEWS, slug);
}
