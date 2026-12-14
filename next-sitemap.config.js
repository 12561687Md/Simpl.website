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
