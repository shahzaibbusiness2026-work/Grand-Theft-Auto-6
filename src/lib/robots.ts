/**
 * robots.txt body builder.
 *
 * The admin SEO page can replace robots.txt wholesale. A single stray
 * `Disallow: /` there would block every crawler from the whole site, so a
 * custom body that disallows the site root is ignored in favour of the safe
 * default. A custom body without a Sitemap line gets one appended.
 */
export function defaultRobotsTxt(baseUrl: string) {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /dashboard",
    "Disallow: /admin/",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join("\n");
}

/** True when any rule disallows the whole site (e.g. `Disallow: /`). */
export function blocksWholeSite(body: string) {
  return /^\s*disallow\s*:\s*\/\s*(?:#.*)?$/im.test(body);
}

export function buildRobotsTxt(customBody: string | null | undefined, baseUrl: string) {
  const custom = customBody?.trim();
  if (!custom || blocksWholeSite(custom)) return defaultRobotsTxt(baseUrl);
  return /^\s*sitemap\s*:/im.test(custom)
    ? custom
    : `${custom}\n\nSitemap: ${baseUrl}/sitemap.xml`;
}
