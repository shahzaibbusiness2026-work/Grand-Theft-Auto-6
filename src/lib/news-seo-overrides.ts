// Search-result titles that must win over the CMS row's seo_title.
//
// Use this only for title/description tests chosen from Search Console data.
// It changes the <title> and meta description, never the article body, so it
// keeps working after the CMS row's updated_at moves (unlike the dated
// revisions in published-news-revisions.ts, which switch off silently then).
//
// 17 Dec 2026 audit: the golden-bill article ranked positions 4–8 for
// "gta 6 golden bill" / "golden ticket" queries (about 600 impressions in 28
// days) with 0 clicks, because "… Is Fake" answered the query in the result.
//
// 23 Dec 2026 Bing audit: these pages rank on page 1 of Bing with few or no
// clicks; the titles now lead with the question searchers type. The
// watercraft title restores "seaplane / water plane", which a correction in
// published-editorial-corrections.ts dropped on 18 Dec (the day its Google
// impressions fell from 50-90 a day to under 10).
export const NEWS_SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  "gta-6-golden-bill-fake": {
    title: "Is the GTA 6 Golden Bill (Golden Ticket) Real?",
    description:
      "The viral $100K golden bill clips: what the in-game check at Sahara Arena found, where the fakes came from, and money methods that actually pay.",
  },
  "gta-6-fps-performance": {
    title: "GTA 6 FPS on PS5, PS5 Pro & Xbox: 30fps Tested",
  },
  "gta-6-steal-tesla-coil-anti-theft": {
    title: "GTA 6 Tesla Theft: The Car Drives You to Police",
  },
  "gta-6-watercraft-aircraft-guide": {
    title: "GTA 6 Seaplane & Water Plane Guide: Mammoth Dodo",
    description:
      "Where to look for a seaplane or water plane in GTA 6: the Mammoth Dodo's story mission in the Leonida Keys, the Southwind hangar, and other boats and aircraft.",
  },
};
