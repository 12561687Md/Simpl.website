import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos and product screens are served as AVIF where the browser takes it,
  // WebP otherwise, resized to the slot by next/image.
  images: { formats: ["image/avif", "image/webp"] },
  // Hero options for review (2026-12-07): /?hero=a shows the elevator-only option. A rewrite,
  // not a redirect, so the address stays /?hero=a and both pages stay static.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "query", key: "hero", value: "a" }], destination: "/hero-a" },
      ],
    };
  },
  async redirects() {
    return [
      // Renamed 2026-07-19 to match the "Start Now" CTA it's linked from.
      // Permanent redirect so any bookmarked/shared/indexed link still lands.
      { source: "/what-am-i-missing", destination: "/start-now", permanent: true },

      // Deprecated 2026-07-21: the four deep-dive pages were folded into the
      // six service pages. 301 so any indexed URL passes its SEO to the new
      // home instead of 404ing.
      { source: "/performance", destination: "/services/quick-wins", permanent: true },
      { source: "/discoverability", destination: "/services/local-seo", permanent: true },
      { source: "/reputation", destination: "/services/local-seo", permanent: true },
      { source: "/spend", destination: "/services/paid-ads", permanent: true },

      // 2026-11-30, the three-offer rebuild. "Why Simpl" moved to its own
      // address, and the blog index became the resources hub. Only the INDEX
      // redirects: every /blog/[slug] post keeps its address.
      //
      // These two are temporary (307) on purpose while the rebuild is on a
      // branch. Make them permanent in the launch PR, together with the
      // /services/* redirects to /growth, once Matt confirms the framework.
      { source: "/about", destination: "/why-simpl", permanent: false },
      // Round 3 (2026-12-07): /blog is the index again and lists every post.
      { source: "/resources", destination: "/blog", permanent: false },
      // /start was the old tier page and printed prices. The site shows no
      // prices now, so it goes to the offer that replaced it.
      { source: "/start", destination: "/enterprise", permanent: false },
      // One form gates the demo, the audit and a call (Matt, 2026-11-30). The
      // demo is not a public page, so /demo is only ever a way into the form.
      // /demo/wildgrove is an older, unrelated page and is left alone.
      // 2026-12-01: the free market report is the instant demo, so /demo opens it.
      { source: "/demo", destination: "/report", permanent: false },
      // The old local-business scanner is archived under /archive (see
      // docs/ARCHIVED_SCANNER.md). Its public addresses open the new report.
      // /audit?place=... still serves the older scan report, untouched.
      { source: "/scan", destination: "/report", permanent: false },
      { source: "/results", destination: "/report", permanent: false },
      { source: "/book", destination: "/get-started?want=call", permanent: false },
    ];
  },
};

export default nextConfig;
