import { getSeoSettings } from "@/lib/services/seo";
import { canonicalOrigin } from "@/lib/site-identity";
import { buildRobotsTxt } from "@/lib/robots";

export const dynamic = "force-dynamic";

/**
 * robots.txt — CMS-driven (admin → SEO settings):
 *  - a custom body saved in seo_settings.robotsTxt is served, unless it would
 *    block the whole site (then the safe default is served instead);
 *  - otherwise a safe default is generated, with the sitemap URL derived
 *    from the admin's canonicalBaseUrl.
 */
export async function GET() {
  const seo = await getSeoSettings();
  const baseUrl = canonicalOrigin(seo.canonicalBaseUrl);
  const body = buildRobotsTxt(seo.robotsTxt, baseUrl);

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
