import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono, Unbounded, Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./os.css";
import "./os-x.css";
import "./os-t.css";
import ScrollToTop from "./components/ScrollToTop";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import GoogleTags from "./components/GoogleTags";
import { CATEGORY_LINE, META_DESCRIPTION, ORGANIZATION_LD, WEBSITE_LD, jsonLd } from "./lib/os/site";

// Geist replaced Inter as the site typeface on 2026-11-30 (the three-offer
// rebuild). The CSS variable keeps its old name on purpose: every existing page
// and component reads var(--font-inter), so the whole site changes typeface
// from this one line and nothing else has to be touched.
const inter = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

// The display face (2026-12-01 template pass). Both reference sites set every
// heading in a wide geometric face, uppercase. Unbounded gives the same
// engineered feel without borrowing either site's typeface. Loaded as the
// variable font (round 5) so every H1 can sit at the homepage weight, 470.
const display = Unbounded({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// The homepage hero face (2026-12-07, Matt's nine hero rules: "pick a font
// with character"). Bricolage Grotesque has ink traps and a width axis, so the
// one huge header can run condensed and heavy. Self-hosted by next/font.
const hero = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "wdth"],
  variable: "--font-hero",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

// The audit-report typeface trio (ScanReport.tsx only) — matches the
// reference Noovis audit exactly rather than reusing the site's Inter/
// JetBrains pairing, since the report is a distinct deliverable document,
// not another marketing page.
// Report-only trio (ScanReport). preload:false so they don't block first paint
// on every route, only fetched when the report actually renders. Core Web Vitals.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-report-display",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-report-body",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-report-mono",
});

export const metadata: Metadata = {
  title: {
    default: CATEGORY_LINE,
    template: "%s · Simpl",
  },
  description: META_DESCRIPTION,
  // Large image previews and full snippets: the pattern both reference sites
  // use (haydn.pro sends max-image-preview:large on every page).
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  /* WWW, AND IT MUST MATCH THE REDIRECT.
   *
   * This was the apex, https://www.simpl.pro, while Vercel 308-redirects the apex
   * to www. Every page's canonical resolves against metadataBase, so all
   * sixteen pages were telling Google that the authoritative version of
   * themselves is a URL that immediately bounces somewhere else. That is a
   * site-wide conflicting signal about which host is real, and it splits
   * whatever authority exists across two hostnames. On a domain with rank 0
   * there is none to spare.
   *
   * www is the side that actually serves, and it is what the business card
   * already says. If the apex is ever made primary instead, this line and the
   * Vercel domain setting have to change together, or the same bug comes back
   * pointing the other way. */
  metadataBase: new URL("https://www.simpl.pro"),
  openGraph: {
    type: "website",
    siteName: "Simpl",
    url: "https://www.simpl.pro",
    images: [{ url: "/brand/simpl-cover-1200x675.png", width: 1200, height: 675, alt: "Simpl, Business Automation and Intelligence" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/simpl-cover-1200x675.png"],
  },
  // Installable-app identity. app/manifest.ts auto-injects the manifest link;
  // these give iOS/Safari its home-screen icon and standalone behavior.
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Simpl" },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable} ${hero.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body>
        {/* The one Organization node and the WebSite node, declared once for
            the whole site. Every page's own nodes point at these by @id. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([ORGANIZATION_LD, WEBSITE_LD]) }} />
        <GoogleTags />
        <ServiceWorkerRegister />
        <ScrollToTop />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
