/** @type {import('next-sitemap').IConfig} */

/**
 * Sitemap and robots.txt.
 *
 * WWW, MATCHING THE REDIRECT AND THE CANONICALS. This was the apex,
 * https://simpl.pro, while Vercel 308-redirects the apex to www. So every one
 * of the forty URLs in the sitemap pointed at a URL that immediately bounces,
 * and robots.txt declared the apex as `Host`. A sitemap is a list of the URLs
 * you want indexed; filling it with redirects asks Google to make a round trip
 * on every page and weakens the signal for all of them.
 *
 * If the apex is ever made primary instead, this file, `metadataBase` in
 * app/layout.tsx, and the Vercel domain setting all change together. Any one of
 * them alone reintroduces the same split.
 */
module.exports = {
  siteUrl: "https://www.simpl.pro",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,

  /**
   * Excluded, each for its own reason:
   *
   *   /api/*        not pages.
   *   /start        superseded by /start-now.
   *   /results      a client-rendered scan result. Its content depends entirely
   *                 on whose website was scanned, so there is nothing stable to
   *                 index, and it is explicitly noindexed in
   *                 app/results/layout.tsx. Listing a noindexed URL in a
   *                 sitemap is a contradiction: it asks Google to index a page
   *                 that refuses to be indexed.
   *   /audit        same shape, same reason.
   *   icon/manifest not pages at all. next-sitemap treats them as routes, and
   *                 they were sitting in the sitemap as though they were
   *                 content.
   */
  /**
   * 2026-11-30, the three-offer rebuild:
   *
   *   /audit            only serves the older ?place= scan report now. Without
   *                     that parameter it sends the visitor to /get-started, the
   *                     one form on the site, so it is not listed.
   *   /success-stories  2026-12-01: now the real Noovis case study, indexable
   *                     and listed (the sample stories are gone).
   *   /scan             the parked local-business scanner. Reachable, off the
   *                     navigation, noindexed by the page, so not listed.
   *   /services/*       UNCHANGED on purpose. They stay listed until the
   *                     launch PR redirects them to /growth, so nothing about
   *                     their indexing changes halfway.
   *   /about, /blog     redirect to /why-simpl and /resources.
   */
  exclude: [
    "/api/*",
    "/start",
    "/results",
    "/scan",
    "/archive/*",
    "/audit",
    "/about",
    "/blog",
    "/icon.svg",
    "/manifest.webmanifest",
    "/hero-a", // hero option A (elevator only) for review, noindex (2026-12-07)
  ],

  robotsTxtOptions: {
    additionalSitemaps: [],
    policies: [
      { userAgent: "*", allow: "/" },
      /* Answer engines are named and allowed on purpose (ai-seo): blocking
         GPTBot, PerplexityBot, ClaudeBot or Google-Extended would stop them
         citing the site. */
      ...["GPTBot", "ChatGPT-User", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Bingbot"].map((userAgent) => ({ userAgent, allow: "/" })),
      /* Held back by robots as well as by each page's own meta, so a crawler
         that arrives via a shared link does not spend budget on an unbounded
         set of one-off scan results. */
      { userAgent: "*", disallow: ["/results", "/api/"] },
    ],
  },
};
