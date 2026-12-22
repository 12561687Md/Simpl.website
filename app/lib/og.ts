/**
 * The default social preview image, in one place.
 *
 * 2026-12-17: a 1200x630 PNG (the size every link preview crops to) with the
 * wordmark, the promise and the category line, so a link pasted into an email,
 * a text or LinkedIn shows what Simpl is. PNG, not WebP: some preview
 * scrapers still skip WebP.
 *
 * Next.js does NOT deep-merge `metadata.openGraph`. A page that declares its own
 * `openGraph` block replaces the root layout's entirely, so any page setting a
 * custom og:title without repeating `images` silently ships with no og:image and
 * every shared link renders as a blank card. That is exactly what happened to all
 * 14 pages here.
 *
 * So: spread `images: OG_IMAGE` into every page-level openGraph block. Pages with
 * their own artwork (blog posts) pass their own array instead.
 */
export const OG_IMAGE = [
  {
    // 12-21 (Matt): the hero tower as the background, but the card still says what Simpl is.
    // New filename so link previews that cached the plain photo pick this one up.
    url: "/brand/simpl-og-tower-1200x630.jpg",
    width: 1200,
    height: 630,
    alt: "Know who's buying first. The #1 Growth & Automation Partner for Commercial Services. simpl.pro",
  },
];
