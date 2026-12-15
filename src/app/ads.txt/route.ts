import { adsTxt } from "@/lib/ads-txt";

/**
 * Serves /ads.txt from NEXT_PUBLIC_ADSENSE_ID (ca-pub-…), so authorising
 * AdSense needs only the env var, not a code change. Returns 404 until it is set.
 */
export const dynamic = "force-static";

export function GET(): Response {
  const body = adsTxt(process.env.NEXT_PUBLIC_ADSENSE_ID);
  if (!body) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
