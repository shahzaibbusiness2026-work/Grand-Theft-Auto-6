import { after } from "next/server";
import { SITE_CONFIG } from "@/lib/constants";

// This is the existing public IndexNow ownership file. The protocol uses
// the filename stem as the key and verifies it on the canonical host.
const ownershipFile = "b917f3fefc78355b7721397c81b71828.txt";
const indexNowEndpoint = "https://api.indexnow.org/indexnow";

export function queuePublishedIndexNow(
  section: "news" | "guides",
  slug: string,
  canonical?: string,
) {
  if (process.env.VERCEL_ENV !== "production" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(slug)) return;

  const url = new URL("/" + section + "/" + slug, SITE_CONFIG.url);
  if (canonical && canonical !== url.href) return;

  after(async () => {
    try {
      const response = await fetch(indexNowEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host: url.host,
          key: ownershipFile.slice(0, -4),
          keyLocation: new URL(ownershipFile, url.origin + "/").href,
          urlList: [url.href],
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });
      if (response.status !== 200 && response.status !== 202) {
        console.warn("IndexNow rejected the publication notification", url.pathname, response.status);
      }
    } catch {
      console.warn("IndexNow could not be reached for", url.pathname);
    }
  });
}
