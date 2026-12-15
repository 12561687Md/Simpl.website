/** @type {import('next-sitemap').IConfig} */

/**
 * Sitemap and robots.txt (written by `next-sitemap` after every build).
 *
 * WWW, MATCHING THE REDIRECT AND THE CANONICALS. Vercel 308-redirects the apex
 * to www, every canonical resolves against metadataBase (www) in
 * app/layout.tsx, and this siteUrl is www. If the apex is ever made primary,
 * all three change together.
 *
 * LAUNCH (2026-12-11): the sitemap lists only pages that answer 200 and are
 * meant to be indexed. Everything that redirects (next.config.ts) or is
 * noindexed is excluded, because a sitemap full of redirects or noindexed URLs
 * sends Google mixed signals.
 */

/** Paths that 301 elsewhere (keep in step with MOVED in next.config.ts). */
const REDIRECTED = [
  "/about",
  "/start",
  "/start-now",
  "/what-am-i-missing",
  "/contact",
  "/book",
  "/scan",
  "/results",
  "/demo",
  "/services",
  "/services/*",
  "/performance",
  "/discoverability",
  "/reputation",
  "/spend",
  "/resources",
  // Source guides pulled 2026-12-14 (they 301 to /blog).
  "/resources/public-records-that-show-a-building-is-about-to-buy",
  "/resources/624-failed-elevators-montgomery-county",
  "/resources/elevator-modernization-leads-from-public-records",
  "/resources/fire-alarm-sprinkler-inspection-records-sales-signals",
  "/resources/senior-living-supplier-sales-cms-care-compare",
  "/resources/low-voltage-structured-cabling-leads-from-permits",
  "/resources/e-rate-form-470-leads-network-integrators",
  "/resources/usaspending-sam-gov-federal-contracts-building-services",
  "/resources/capital-budgets-cip-leads-building-services",
  "/resources/gpr-concrete-scanning-leads-permits-filed-plans",
  "/resources/public-records-call-list-vs-bought-lead-list",
];

/** Not pages, or pages that are noindexed on purpose. */
const NOT_LISTED = [
  "/api/*",
  "/archive/*", // the parked local-business scanner, noindexed
  "/demo/*", // a sample client page, noindexed
  "/audit", // only serves the older ?place= scan report, noindexed
  "/login", // the client portal sign-in, noindexed
  "/t",
  "/icon.svg",
  "/manifest.webmanifest",
];

module.exports = {
  siteUrl: "https://www.simpl.pro",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: [...REDIRECTED, ...NOT_LISTED],

  /* The homepage, the three offers and the two conversion pages first. */
  transform: async (config, path) => ({
    loc: path,
    changefreq: config.changefreq,
    priority: path === "/" ? 1.0 : ["/growth", "/operations", "/enterprise", "/report", "/get-started"].includes(path) ? 0.9 : path.startsWith("/industries/") ? 0.8 : config.priority,
    lastmod: new Date().toISOString(),
  }),
  /* next-sitemap reads the build manifest, which does not always carry the
     root route; this guarantees the homepage is listed exactly once. */
  additionalPaths: async (config) => [await config.transform(config, "/")],

  robotsTxtOptions: {
    additionalSitemaps: [],
    policies: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      /* Answer engines are named and allowed on purpose (ai-seo): blocking
         GPTBot, PerplexityBot, ClaudeBot or Google-Extended would stop them
         citing the site. */
      ...["GPTBot", "ChatGPT-User", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Bingbot"].map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })),
    ],
  },
};
