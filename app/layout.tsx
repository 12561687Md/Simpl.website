import type { Metadata, Viewport } from "next";
import { Archivo, Schibsted_Grotesk, JetBrains_Mono, Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./os.css";
import "./os-x.css";
import "./os-t.css";
import "./kopp.css";
import "./bands.css";
import ScrollToTop from "./components/ScrollToTop";
import MotionLayer from "./components/MotionLayer";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import GoogleTags from "./components/GoogleTags";
import { CATEGORY_LINE, META_DESCRIPTION, ORGANIZATION_LD, WEBSITE_LD, jsonLd } from "./lib/os/site";

// TYPE PAIRING (Kopp pass, 2026-12-15). Geist, Unbounded and Bricolage were
// the default picks every AI-built site lands on. The site now runs on two
// faces, both self-hosted by next/font:
//
// - Display: Archivo, a grotesque from Omnibus-Type with a real width axis
//   (62 to 125). Set condensed and heavy it reads like the lettering on a
//   plant-room door or a building directory: engineered, commercial, built for
//   the trades we sell to. One variable file covers every heading weight.
// - Body: Schibsted Grotesk, a newsroom grotesk made for long reading at small
//   sizes, with sturdy, slightly squared forms that sit well under Archivo.
//
// The CSS variable names stay the same on purpose (--font-inter is the body,
// --font-display and --font-hero the headings), so every page changes typeface
// from these lines and nothing else.
// display "optional" (Matt's yes, 2026-12-16): on production the web fonts held
// every line of text back one frame or more, so the hero H1 (the LCP element)
// painted ~400-700 ms after first paint. With "optional" the text paints in the
// first frame; a slow first visit keeps the fallback face for that visit only,
// every visit after has the real faces from cache.
const inter = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-inter",
});

const display = Archivo({
  subsets: ["latin"],
  display: "optional",
  axes: ["wdth"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "optional",
  // Small labels only, never the headline: not preloaded, so its 47 KB stays
  // off the critical path for LCP (Lighthouse pass, 2026-12-16).
  preload: false,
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

const PRELOAD_GATE = `try{var d=document.documentElement;if(localStorage.getItem("k-pre"))d.classList.add("k-seen");else localStorage.setItem("k-pre","1")}catch(e){document.documentElement.classList.add("k-seen")}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${inter.variable} ${display.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <body>
        {/* Kopp pass: a repeat visitor skips the homepage preloader. Runs before
            the first paint so the preloader never flashes for them. */}
        <script dangerouslySetInnerHTML={{ __html: PRELOAD_GATE }} />
        {/* The one Organization node and the WebSite node, declared once for
            the whole site. Every page's own nodes point at these by @id. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([ORGANIZATION_LD, WEBSITE_LD]) }} />
        <GoogleTags />
        <ServiceWorkerRegister />
        <ScrollToTop />
        <MotionLayer />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
