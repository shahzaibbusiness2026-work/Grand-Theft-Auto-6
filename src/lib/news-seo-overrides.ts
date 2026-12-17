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
export const NEWS_SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  "gta-6-golden-bill-fake": {
    title: "Is the GTA 6 Golden Bill (Golden Ticket) Real?",
    description:
      "The viral $100K golden bill clips: what the in-game check at Sahara Arena found, where the fakes came from, and money methods that actually pay.",
  },
};
