// Guides consolidated into other pages. next.config.mjs 301s each slug, so
// listings and the sitemap must not keep linking to them. Kept out of
// services/guides.ts because a "use server" module may only export async
// functions.
export const RETIRED_GUIDE_SLUGS: ReadonlySet<string> = new Set([
  "gta-6-ps5-controls",
  "gta-6-xbox-controls",
]);
