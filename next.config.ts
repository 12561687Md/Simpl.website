import type { NextConfig } from "next";

/**
 * LAUNCH REDIRECTS (2026-12-11, the simpl-os-site launch PR).
 *
 * Every URL the old live site published (its sitemap-0.xml, plus the "Live
 * pages" list in Simpl.master/CLAUDE.md, plus the older addresses that already
 * redirected) goes straight to its best page on the new site with a 301. One
 * hop each: no old URL lands on another redirect, so no chains.
 *
 * Addresses that keep their URL on the new site are NOT listed here and need
 * no redirect: /, /blog, every /blog/[slug] post, /faq, /how-it-works,
 * /privacy, /terms, /success-stories.
 *
 * The old pages under app/services, app/start, app/start-now and app/about are
 * still in the repo, but a redirect wins over a page with the same path, so
 * visitors and crawlers never see them.
 */
const LOCAL_SEO_ARTICLE = "/resources/local-seo-commercial-building-service-companies";

const MOVED: [string, string][] = [
  // Company and pricing pages.
  ["/about", "/why-simpl"],
  ["/start", "/enterprise"], // the old tier page; the site shows no prices now
  ["/start-now", "/get-started"], // the old "Start here" form
  ["/what-am-i-missing", "/get-started"],
  ["/contact", "/get-started"],
  ["/book", "/get-started?want=call"],

  // The old free scanner and its result page: the free market report replaced them.
  ["/scan", "/report"],
  ["/results", "/report"],
  ["/demo", "/report"], // /demo/wildgrove is a separate, noindexed page and is untouched

  // The old service pages, each to the closest new page.
  ["/services", "/"],
  ["/services/quick-wins", "/how-it-works"],
  ["/services/local-seo", LOCAL_SEO_ARTICLE],
  ["/services/google-business-profile", LOCAL_SEO_ARTICLE],
  ["/services/paid-ads", "/growth"],
  ["/services/organic-growth", "/growth"],
  ["/services/website-build", "/growth"],
  ["/services/strategy", "/enterprise"],
  ["/services/ai-quoting-agent", "/operations"],

  // The four deep-dive pages folded into the service pages on 2026-07-21. They
  // used to chain through /services/*; now they go straight to the final page.
  ["/performance", "/how-it-works"],
  ["/discoverability", LOCAL_SEO_ARTICLE],
  ["/reputation", LOCAL_SEO_ARTICLE],
  ["/spend", "/growth"],

  // The resources index is the blog index (round 3, 2026-12-07). Only the
  // INDEX moves: every /resources/[slug] article keeps its address.
  ["/resources", "/blog"],

  // The sitemap moved to app/sitemap.ts (2026-12-16); next-sitemap wrote an
  // index plus sitemap-0.xml. Anyone holding the old file lands on the new one.
  ["/sitemap-0.xml", "/sitemap.xml"],

  // Pulled 2026-12-14 (Matt: public content never says how we get our
  // information). Each source guide goes one hop to the blog index. Keep in
  // step with PULLED_SLUGS in app/lib/os/articles.ts.
  ["/resources/public-records-that-show-a-building-is-about-to-buy", "/blog"],
  ["/resources/624-failed-elevators-montgomery-county", "/blog"],
  ["/resources/elevator-modernization-leads-from-public-records", "/blog"],
  ["/resources/fire-alarm-sprinkler-inspection-records-sales-signals", "/blog"],
  ["/resources/senior-living-supplier-sales-cms-care-compare", "/blog"],
  ["/resources/low-voltage-structured-cabling-leads-from-permits", "/blog"],
  ["/resources/e-rate-form-470-leads-network-integrators", "/blog"],
  ["/resources/usaspending-sam-gov-federal-contracts-building-services", "/blog"],
  ["/resources/capital-budgets-cip-leads-building-services", "/blog"],
  ["/resources/gpr-concrete-scanning-leads-permits-filed-plans", "/blog"],
  ["/resources/public-records-call-list-vs-bought-lead-list", "/blog"],

  // Pulled 2026-12-31. Three Operations modules were never live ("build", so
  // no proof behind them) and the GPR post described work being built for one
  // client. Each goes one hop to the section that is still real.
  ["/operations/morning-briefs", "/operations"],
  ["/operations/field-reports", "/operations"],
  ["/operations/renewal-calendars", "/operations"],
  ["/blog/gpr-concrete-scanning-field-reports-same-day", "/blog"],
  // The case study went anonymous 2026-12-31: no client is named on this site,
  // so the story moved off the client's name, and so did its two screenshots.
  ["/success-stories/noovis", "/success-stories/network-integrator"],
  ["/img/work-noovis-map-layers.jpg", "/img/work-integrator-map-layers.jpg"],
  ["/img/work-noovis-six-state.jpg", "/img/work-integrator-six-state.jpg"],
];

const nextConfig: NextConfig = {
  // Photos and product screens are served as AVIF where the browser takes it,
  // WebP otherwise, resized to the slot by next/image.
  // AVIF first (smallest file for the same look; WebP for older browsers). Extra small widths (12-16) so a phone
  // gets a file near the size it actually shows instead of jumping to 640/750.
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [384, 480, 560, 640, 750, 828, 1080, 1200, 1920, 2048, 3840] },
  // Lighthouse 12-16: the three CSS files were render-blocking (~600 ms on slow 4G). Inlining them in the HTML lets
  // the first paint happen without waiting on a second round trip.
  // inlineCss is OFF (A/B 2026-12-16): it put ~200 KB of CSS in the HTML AND again in
  // the RSC payload (745 KB page). Off: 170 KB page, FCP/LCP 1.3 s vs 1.6-1.7 s.
  experimental: { inlineCss: false },
  // Lighthouse 12-16 (Best Practices, trust and safety): strong HSTS, frame control, origin isolation. A full
  // script CSP / Trusted Types is not here on purpose: Google Analytics and Next's inline scripts would need nonces.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default nextConfig;
