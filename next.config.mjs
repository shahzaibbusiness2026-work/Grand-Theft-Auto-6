import htmlBots from "next/dist/shared/lib/router/utils/html-bots.js";
import retiredPublicImages from "./src/lib/retired-public-images.json" with { type: "json" };
import mergedPages from "./src/lib/merged-pages.json" with { type: "json" };
import retiredNews from "./src/lib/retired-news.json" with { type: "json" };

const defaultHtmlLimitedBots = htmlBots.HTML_LIMITED_BOT_UA_RE;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Send canonicals in the initial head to Googlebot and keep Next's other
  // crawler and social preview defaults. Human browsers still stream metadata.
  // AI search and SEO crawlers do not run scripts, so streamed metadata looked
  // missing to them (102 "missing title" pages in the 24 Dec 2026 crawl).
  htmlLimitedBots: new RegExp(`${defaultHtmlLimitedBots.source}|Googlebot|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|CCBot|Amazonbot|Bytespider|meta-externalagent|AhrefsBot|SemrushBot|SiteAuditBot|Screaming Frog|Planditor`, defaultHtmlLimitedBots.flags),
  devIndicators: false,
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    // Cap served widths at 1920: the default deviceSizes go up to 3840, which
    // made phones/desktops request 3840px hero variants (Screaming Frog, Nov 2026).
    // No page layout is wider than 1920, so 2048/3840 variants were pure weight.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 3600,
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      {
        protocol: "https",
        hostname: "www.rockstargames.com",
        pathname: "/VI/_next/static/media/**",
      },
      // CMS media uploads live in the project's Storage bucket; allow the
      // optimizer to serve them. Any OTHER external host is intentionally
      // not whitelisted — src/components/safe-image.tsx falls back to a
      // plain <img> for those so an arbitrary CMS URL can't crash a page.
      ...(process.env.NEXT_PUBLIC_SUPABASE_URL
        ? [
            {
              protocol: "https",
              hostname: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname,
            },
          ]
        : []),
    ],
  },
  async redirects() {
    return [
      ...Object.entries(retiredPublicImages).map(([source, destination]) => ({ source, destination, permanent: true })),
      // News articles merged into a stronger page (src/lib/retired-news.json).
      ...Object.entries(retiredNews).map(([slug, destination]) => ({ source: `/news/${slug}`, destination, permanent: true })),
      // Overlapping pages merged on 24 Dec 2026 (src/lib/merged-pages.json).
      ...Object.entries(mergedPages).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Retired URLs from the admin SEO redirect defaults — real routes,
      // not just rows in a settings table.
      { source: "/old-map", destination: "/map", permanent: true },
      // Our own vector map replaced the picture tiles (1 Jan 2027). Only the two pictures had public links.
      // Pages opened before the map was redrawn still ask for the first version.
      { source: "/maps/:old(taish-leonida-v1|taish-leonida-v2)/:path*", destination: "/maps/taish-leonida-v3/:path*", permanent: false },
      { source: "/maps/:old(gtadb-yanis17|gtadb-official-day)/overview.webp", destination: "/maps/taish-leonida-v3/overview.webp", permanent: true },
      { source: "/maps/:old(gtadb-yanis17|gtadb-official-day)/preview.webp", destination: "/maps/taish-leonida-v3/preview.webp", permanent: true },
      { source: "/vehicle-list", destination: "/vehicles", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/gta-6", destination: "/", permanent: true },
      // Held made-up example trophies; the real list has its own guide.
      { source: "/achievements", destination: "/guides/gta-6-trophy-list", permanent: true },
      { source: "/weapon", destination: "/weapons", permanent: true },
      { source: "/vehicle", destination: "/vehicles", permanent: true },
      { source: "/maps", destination: "/map", permanent: true },
      { source: "/news/gta-6-radio-stations-music-guide", destination: "/news/gta-6-radio-stations-podcasts-revealed", permanent: true },
      { source: "/cheats", destination: "/guides", permanent: true },
      // Retired placeholder tools lead to their relevant editorial references.
      { source: "/tools/wanted-level-guide", destination: "/guides/gta-6-beginners-guide", permanent: true },
      { source: "/tools/photo-spot-finder", destination: "/guides/gta-6-photo-mode-locations", permanent: true },
      // Trailer 2 consolidation: also mirrored here (not only the CMS rule)
      // because the middleware CMS fetch can time out and drop the 301.
      { source: "/news/gta-6-trailer-2-breakdown", destination: "/news/trailer-2-breakdown-analysis", permanent: true },
      // FPS consolidation (22 Nov 2026 weekly audit): the pre-launch
      // 30fps-target article duplicates the DF performance article.
      // Unique facts were folded into the performance article first.
      { source: "/news/gta-6-fps-30-fps-ps5-xbox-ps5-pro", destination: "/news/gta-6-fps-performance", permanent: true },
      { source: "/articles", destination: "/news", permanent: true },
      // Content audit (15 Dec 2026): the business calculators modelled invented
      // businesses and payouts, but GTA VI has no businesses for sale (see the
      // money guide). Consolidate into the verified money guide.
      { source: "/tools/business-profit-calculator", destination: "/guides/make-money-fast", permanent: true },
      { source: "/tools/business-income-calculator", destination: "/guides/make-money-fast", permanent: true },
      // Thin per-console controls guides (~280 words each) duplicate /controls,
      // which lists both PS5 and Xbox bindings side by side.
      { source: "/guides/gta-6-ps5-controls", destination: "/controls", permanent: true },
      { source: "/guides/gta-6-xbox-controls", destination: "/controls", permanent: true },
      { source: "/news/gta-6-robberies-heists-money-guide", destination: "/guides/make-money-fast", permanent: true },
      // Deleted thin pages (4 Dec 2026 removal): 301 to the closest live page.
      { source: "/news/gta-6-gameplay-confirmed-features-mechanics", destination: "/guides/gta-6-beginners-guide", permanent: true },
      { source: "/news/gta-6-money-guide-robberies-fences-economy", destination: "/guides/make-money-fast", permanent: true },
      // Beginner-guide merge (10 Dec 2026 audit fix #1): complete-beginner-guide
      // folded into gta-6-beginners-guide; the retired slug 301s to the survivor.
      // Addresses our own articles linked to that never existed (audit, 24 Dec 2026).
      { source: "/guides/gta-6-missables-guide", destination: "/news/gta-6-missables-guide", permanent: true },
      { source: "/news/gta-6-raul-bautista-character-guide", destination: "/characters/raul-bautista", permanent: true },
      { source: "/guides/complete-beginner-guide", destination: "/guides/gta-6-beginners-guide", permanent: true },
      // Editorial consolidation (P0 SEO fix): /blog duplicates the /news
      // hub around the same articles. /news is canonical; /blog 301s to it.
      { source: "/blog", destination: "/news", permanent: true },
      { source: "/countdown", destination: "/", permanent: true },
      // 18 Dec 2026 Ahrefs audit: 404s that published pages linked to.
      { source: "/news/bafta-2027-longlist-12-entries", destination: "/news/gta-6-bafta-2027-longlist-12-entries", permanent: true },
      { source: "/news/confirmed-vehicle-list-leonida", destination: "/vehicles", permanent: true },
      // Duplicate compare routes: the /compare/* versions are canonical.
      {
        source: "/weapons/compare",
        destination: "/compare/weapons",
        permanent: true,
      },
      {
        source: "/vehicles/compare",
        destination: "/compare/vehicles",
        permanent: true,
      },
      // Thin-content consolidation (12 Nov 2026 audit): fan-concept /
      // rumoured / withdrawn detail pages consolidate into their parent
      // hubs. None of these URLs is in sitemap.xml. The hubs keep the
      // entries, so no content is lost — only the thin detail page goes.
      // Location detail pages (18) -> /locations
      { source: "/locations/loc-1", destination: "/map", permanent: true },
      { source: "/locations/loc-2", destination: "/map", permanent: true },
      { source: "/locations/loc-3", destination: "/map", permanent: true },
      { source: "/locations/loc-4", destination: "/map", permanent: true },
      { source: "/locations/ocean-drive-waterfront", destination: "/map", permanent: true },
      { source: "/locations/ammu-nation-downtown", destination: "/map", permanent: true },
      { source: "/locations/the-malibu-nightclub", destination: "/map", permanent: true },
      { source: "/locations/port-gellhorn-docks", destination: "/map", permanent: true },
      { source: "/locations/leonida-keys-smuggler-marina", destination: "/map", permanent: true },
      { source: "/locations/grassrivers-everglades-sanctuary", destination: "/map", permanent: true },
      { source: "/locations/starfish-island-estates", destination: "/map", permanent: true },
      { source: "/locations/vice-city-international-airport", destination: "/map", permanent: true },
      { source: "/locations/cryptic-ufo-radar-dome", destination: "/map", permanent: true },
      { source: "/locations/customs-garage-ocean-drive", destination: "/map", permanent: true },
      { source: "/locations/high-end-bayfront-penthouse", destination: "/map", permanent: true },
      { source: "/locations/northern-wilds-fire-lookout", destination: "/map", permanent: true },
      { source: "/locations/port-gellhorn-underground-safehouse", destination: "/map", permanent: true },
      { source: "/locations/submerged-biscayne-smuggler-cache", destination: "/map", permanent: true },
      // Mission detail pages (11) -> /missions
      { source: "/missions/mis-1", destination: "/missions", permanent: true },
      { source: "/missions/mis-2", destination: "/missions", permanent: true },
      { source: "/missions/mis-3", destination: "/missions", permanent: true },
      { source: "/missions/welcome-to-leonida", destination: "/missions", permanent: true },
      { source: "/missions/back-in-vice", destination: "/missions", permanent: true },
      { source: "/missions/the-score-bank-of-keys", destination: "/missions", permanent: true },
      { source: "/missions/the-exchange-port-ambush", destination: "/missions", permanent: true },
      { source: "/missions/grassrivers-gator-bounty", destination: "/missions", permanent: true },
      { source: "/missions/south-beach-drag-circuit", destination: "/missions", permanent: true },
      { source: "/missions/starfish-island-mansion-heist", destination: "/missions", permanent: true },
      { source: "/missions/malibu-vip-protection", destination: "/missions", permanent: true },
      // Collectible detail pages (6) -> /collectibles
      { source: "/collectibles/hidden-package-ocean-view", destination: "/collectibles", permanent: true },
      { source: "/collectibles/stunt-jump-airport-express", destination: "/collectibles", permanent: true },
      { source: "/collectibles/rebel-radio-antenna-wave103", destination: "/collectibles", permanent: true },
      { source: "/collectibles/wildlife-photo-pink-flamingo", destination: "/collectibles", permanent: true },
      { source: "/collectibles/weapon-part-titanium-suppressor", destination: "/collectibles", permanent: true },
      { source: "/collectibles/easter-egg-ufo-dome-graffiti", destination: "/collectibles", permanent: true },
      // Property detail pages (6) -> /properties
      { source: "/properties/biscayne-bayfront-penthouse", destination: "/properties", permanent: true },
      { source: "/properties/the-malibu-nightclub-property", destination: "/properties", permanent: true },
      { source: "/properties/little-haiti-chop-shop", destination: "/properties", permanent: true },
      { source: "/properties/port-gellhorn-cargo-warehouse", destination: "/properties", permanent: true },
      { source: "/properties/leonida-keys-marina-slips", destination: "/properties", permanent: true },
      { source: "/properties/ocean-beach-starter-motel", destination: "/properties", permanent: true },
      // Withdrawn rankings (hub + 22 sub-pages): vehicle rankings -> /vehicles, weapon rankings -> /weapons
      { source: "/rankings", destination: "/vehicles", permanent: true },
      { source: "/rankings/fastest-vehicles", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-acceleration", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-handling", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-braking", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-racing", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-off-road", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-weaponized", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-armored", destination: "/vehicles", permanent: true },
      { source: "/rankings/cheapest-vehicles", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-value-vehicles", destination: "/vehicles", permanent: true },
      { source: "/rankings/best-vehicles-overall", destination: "/vehicles", permanent: true },
      { source: "/rankings/highest-damage", destination: "/weapons", permanent: true },
      { source: "/rankings/fastest-firing", destination: "/weapons", permanent: true },
      { source: "/rankings/most-accurate", destination: "/weapons", permanent: true },
      { source: "/rankings/best-range", destination: "/weapons", permanent: true },
      { source: "/rankings/highest-dps", destination: "/weapons", permanent: true },
      { source: "/rankings/best-pistols", destination: "/weapons", permanent: true },
      { source: "/rankings/best-smgs", destination: "/weapons", permanent: true },
      { source: "/rankings/best-assault-rifles", destination: "/weapons", permanent: true },
      { source: "/rankings/best-shotguns", destination: "/weapons", permanent: true },
      { source: "/rankings/best-snipers", destination: "/weapons", permanent: true },
      { source: "/rankings/best-weapons-overall", destination: "/weapons", permanent: true },
      // Easter Eggs: withdrawn list replaced by the published launch-day guide (21 Nov 2026).
      { source: "/easter-eggs", destination: "/guides/gta-6-easter-eggs-found-first-24-hours", permanent: true },
      { source: "/tracker", destination: "/guides/100-percent-completion-guide", permanent: true },
      // Weapon renames (20 Nov 2026): contradicted-identity slugs -> real in-game names.
      { source: "/weapons/glock-21", destination: "/weapons", permanent: true },
      { source: "/weapons/micro-smg", destination: "/weapons", permanent: true },
      // Vehicle rename (29 Nov 2026): WAiNK scan reads the manufacturer —
      // the tracked excavator is the HVY B3000, not a bare "B3000".
      { source: "/vehicles/b3000-excavator", destination: "/vehicles/hvy-b3000-excavator", permanent: true },
      { source: "/weapons/rpg-7", destination: "/weapons", permanent: true },
      { source: "/weapons/rpg-7-launcher", destination: "/weapons", permanent: true },
      // Duplicate consolidation (22 Nov 2026): the 02:00 hourly watch published a second
      // Florida Joker article on the same story. The longer, better-sourced one wins.
      { source: "/news/gta-6-florida-joker-credits-role", destination: "/news/gta-6-florida-joker-credits", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/login",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        // The version is part of the path, so a file here never changes.
        source: "/maps/taish-leonida-v3/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/players/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // Cache static images for 1 year
        source: "/img/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Frame headers intentionally live in middleware.ts, which exempts
        // /embed/* so the public countdown iframe is not blocked.
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
