/**
 * One place for every brand string, call to action, navigation entry and the
 * shared schema graph on the rebuilt site.
 *
 * Brand casing is "Simpl", never "SIMPL" (Matt, 2026-12-01). Every visible brand
 * string reads from BRAND.
 *
 * No prices live anywhere in this file or on the site. Price talk ends in
 * "your audit ends with a quote".
 */

import { NICHES } from "./niches";

export const BRAND = "Simpl";
/** The short form, for the header lockup and the small line above page titles. */
export const CATEGORY = "Business Automation & Intelligence";
/** In running sentences the ampersand is written out. */
export const CATEGORY_SPOKEN = "Business Automation and Intelligence";
/** THE LABEL (Matt, 2026-12-10), word for word in every piece of content:
 *  "We're Simpl, the Growth & Automation Partner for Commercial Services."
 *  The homepage hero opens with it. */
export const LABEL_TAIL = "the Growth & Automation Partner for Commercial Services";
export const LABEL = `We're ${BRAND}, ${LABEL_TAIL}.`;
/** The slogan (Matt, 2026-12-01): the hero's huge line. */
export const SLOGAN = "Know who's buying first.";
/** The positioning line (2026-11-18): always paired with an outcome. */
export const POSITIONING = "The market intelligence partner for commercial building services";

/**
 * THE CLAIM SLOT. One constant, used in the homepage H1, the title tag and the
 * meta description. Matt's call on 2026-11-30: "#1" goes in. To change or
 * remove the claim everywhere, edit this one line (an empty string removes it).
 */
export const CLAIM = "#1";
const claim = CLAIM ? `${CLAIM} ` : "";

/** The category line. Title tag, schema, footer, llms.txt. */
/** Launch (2026-12-11): moved onto the 12-10 label so the title tag, the hero and the schema say the same thing. */
export const CATEGORY_LINE = `${BRAND}: The ${claim}Growth & Automation Partner for Commercial Services`;

/**
 * The homepage H1. The static part carries the keyword phrase; the last few
 * words rotate. Every phrase is in the page's HTML, and a screen reader hears
 * one full sentence (see HeadlineRotator).
 */
export const H1_STATIC = `${BRAND}: The ${claim}Automation & Intelligence Platform Businesses Use To`;
export const H1_PHRASES = ["Grow Sales", "Run Efficiently", "Scale Cleanly"] as const;
export const SITE_URL = "https://www.simpl.pro";
export const TEAM_EMAIL = "team@simpl.pro";
export const TEAM_PHONE_DISPLAY = "(919) 428-9452";
export const TEAM_PHONE_HREF = "tel:+19194289452";

/** The homepage subhead. Under 25 words. */
export const ONE_LINE =
  "Built and run for you. We find the buildings with a dated reason to buy from you, and take the reports, calls and follow-ups off your team.";

export const META_DESCRIPTION =
  `${BRAND} is the ${claim}growth and automation partner for commercial service companies. Know who's buying first: we find accounts with a public reason to buy now, and take the busywork off your team.`;

/**
 * THE REPORT. Matt, 2026-12-01: the main call to action is "get your report
 * now". The free market report (the niche lead magnet and instant demo) lives
 * at /report: one short form, then the full report opens on the page at once.
 *
 * TO RE-POINT EVERY REPORT BUTTON ON THE SITE, CHANGE `href` HERE.
 */
export const REPORT = {
  label: "Get my market report",
  short: "Get my report",
  /** What happens after the click, said next to the button (principle: say what happens next). */
  under: "One short form. Your report opens on screen the moment you send it.",
  href: "/report",
} as const;

/** The main action everywhere (Matt, 2026-12-07): a 30 minute call, not the report.
 *  Label (Matt, 12-08): an outcome, "See who's buying in your market" (Harry Dry, call-to-value). */
export const CONSULT = {
  label: "See who's buying in your market",
  short: "See who's buying",
  under: "A 30 minute call with our team. No slides, no pressure.",
  href: "/get-started?want=call",
} as const;

/** Industry pages (2026-12-14): the main button opens the booking calendar
 *  directly (Matt's calendar share link), so a cold-email reader is one tap
 *  from a time slot. */
export const TERRITORY = {
  label: "See your territory",
  under: "Pick a 30 minute slot. We open the buildings in your service area on the call.",
  href: "https://calendar.app.google/tcU6fbWgs8kvdVcS9",
} as const;

/** Industry pages: one per trade, only where we have real data and a real
 *  build behind it (2026-12-14: elevator first). Header, footer and sitemap
 *  read this list. */
export const INDUSTRIES = [
  { href: "/industries/elevator", label: "Elevator service and modernization", short: "Elevator companies" },
] as const;

export const CTA = {
  /** Kept as `primary` so older imports still read the main action. */
  primary: CONSULT,
  audit: {
    label: "Get my free efficiency audit",
    short: "Free efficiency audit",
    under: "Six questions, then a one-page build plan and a quote.",
    href: "/get-started?want=audit",
  },
  call: { label: "See who's buying in your market", href: "/get-started?want=call" },
  howItWorks: { label: "See how it works", href: "/how-it-works" },
} as const;

export const OFFERS = {
  growth: {
    name: `${BRAND} Growth`,
    short: "Growth",
    promise: "Generate and capture more revenue.",
    href: "/growth",
  },
  operations: {
    name: `${BRAND} Operations`,
    short: "Operations",
    promise: "Run your business more efficiently.",
    href: "/operations",
  },
  enterprise: {
    name: `${BRAND} Enterprise`,
    short: "Enterprise",
    promise: "Run and grow the whole company from one system.",
    href: "/enterprise",
  },
} as const;

/**
 * Header (Matt, 2026-12-07, round 3): a Services menu (the three offers and
 * their modules) and a Resources menu (Blog, FAQ, Success Stories, How it
 * works), the way the live simpl.pro header is built.
 */
export const RESOURCES_MENU = [
  { href: "/blog", label: "Blog", desc: "Plain articles on finding work and running lean." },
  { href: "/faq", label: "FAQ", desc: "Straight answers, first sentence first." },
  { href: "/success-stories", label: "Success Stories", desc: "What we built for a client, and what it changed." },
] as const;

/** The header, left to right (Matt, round 5, 2026-12-07). */
export const NAV_LINKS = {
  about: { href: "/why-simpl", label: "About Us" },
  login: { href: "/login", label: "Log In" },
} as const;

/** Kept for older imports: the plain links that used to sit in the header. */
export const NAV = [
  { href: "/growth", label: "Growth" },
  { href: "/operations", label: "Operations" },
  { href: "/enterprise", label: "Enterprise" },
] as const;

export const FOOTER_OFFERS = [
  { href: "/growth", label: "Simpl Growth" },
  { href: "/operations", label: "Simpl Operations" },
  { href: "/enterprise", label: "Simpl Enterprise" },
  { href: CTA.audit.href, label: "Free Efficiency Audit" },
];

export const FOOTER_LEARN = [
  { href: "/blog", label: "Blog" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/faq", label: "FAQ" },
  { href: "/how-it-works", label: "How It Works" },
];

export const FOOTER_COMPANY = [
  { href: "/why-simpl", label: "Our Story" },
  { href: CONSULT.href, label: CONSULT.label },
];

/* ── Structured data ─────────────────────────────────────────────────────
 * One Organization node with a fixed @id, declared once in the root layout.
 * Every other node points AT that id instead of restating the company (the
 * trades template's rule: one business node for the whole site). */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Serialize JSON-LD safely for an inline script tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const ORG_REF = { "@id": ORG_ID } as const;

/** Where we work (main #24, 12-08): East Coast states first, then the United States.
 *  No street or PO Box address anywhere on the site (Matt, 12-08). */
export const AREA_SERVED = [
  { "@type": "AdministrativeArea", name: "North Carolina" },
  { "@type": "AdministrativeArea", name: "South Carolina" },
  { "@type": "AdministrativeArea", name: "Virginia" },
  { "@type": "AdministrativeArea", name: "Maryland" },
  { "@type": "AdministrativeArea", name: "District of Columbia" },
  { "@type": "AdministrativeArea", name: "Delaware" },
  { "@type": "AdministrativeArea", name: "Pennsylvania" },
  { "@type": "AdministrativeArea", name: "New Jersey" },
  { "@type": "AdministrativeArea", name: "New York" },
  { "@type": "AdministrativeArea", name: "Connecticut" },
  { "@type": "AdministrativeArea", name: "Rhode Island" },
  { "@type": "AdministrativeArea", name: "Massachusetts" },
  { "@type": "AdministrativeArea", name: "Vermont" },
  { "@type": "AdministrativeArea", name: "New Hampshire" },
  { "@type": "AdministrativeArea", name: "Maine" },
  { "@type": "AdministrativeArea", name: "West Virginia" },
  { "@type": "AdministrativeArea", name: "Georgia" },
  { "@type": "AdministrativeArea", name: "Florida" },
  { "@type": "Country", name: "United States" },
];

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: BRAND,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/simpl-logo-1024.png`, width: 1024, height: 1024 },
  image: `${SITE_URL}/brand/simpl-cover-1200x675.png`,
  slogan: SLOGAN,
  description: META_DESCRIPTION,
  email: TEAM_EMAIL,
  telephone: "+1-919-428-9452",
  alternateName: "Simpl.pro",
  // State and country only: clears Google's optional "address" flag without a street or PO Box (Matt, 12-08).
  address: { "@type": "PostalAddress", addressRegion: "NC", addressCountry: "US" },
  contactPoint: { "@type": "ContactPoint", email: TEAM_EMAIL, telephone: "+1-919-428-9452", contactType: "sales", areaServed: "US", availableLanguage: "English" },
  // Schema pass 12-16: the company's three services, by id (each is declared in full on its own page).
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${BRAND} services`,
    itemListElement: ["/growth", "/operations", "/enterprise"].map((p) => ({ "@type": "Offer", itemOffered: { "@id": `${SITE_URL}${p}#service` } })),
  },
  areaServed: AREA_SERVED,
  knowsAbout: [
    "Market intelligence for commercial building services",
    "Sales prospecting for commercial building service companies",
    "Elevator inspection and modernization sales",
    "Business process automation",
    "Field report automation",
    "After-hours support lines and ticketing",
    ...NICHES.slice(1).map((n) => `Market intelligence for ${n.term}`),
  ],
};

export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: BRAND,
  url: SITE_URL,
  description: META_DESCRIPTION,
  publisher: ORG_REF,
  inLanguage: "en-US",
};

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

/** A Service node for one offer. Never carries a price. */
export function serviceLd(offer: { name: string; promise: string; href: string }, description: string, image?: string, audience?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${offer.href}#service`,
    name: offer.name,
    serviceType: CATEGORY_SPOKEN,
    description,
    slogan: offer.promise,
    url: `${SITE_URL}${offer.href}`,
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
    provider: ORG_REF,
    brand: ORG_REF,
    category: "Business-to-business services for commercial building service companies",
    mainEntityOfPage: `${SITE_URL}${offer.href}`,
    areaServed: AREA_SERVED,
    audience: { "@type": "BusinessAudience", audienceType: audience ?? "Commercial building service companies" },
  };
}

/** A WebPage node that ties a page to the site and the company. */
export function webPageLd(path: string, name: string, description: string, type = "WebPage") {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE_URL}${path === "/" ? "" : path}#webpage`,
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: ORG_REF,
    inLanguage: "en-US",
  };
}

/** Menu and footer labels in title case (Matt 12-20: "like any other website"). Small words stay lower. */
const SMALL = new Set(["a", "an", "and", "as", "at", "by", "for", "in", "of", "on", "or", "the", "to", "vs"]);
export function navLabel(s: string): string {
  const cap = (w: string) => w.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("-");
  return s.split(" ").map((w, i) => (i > 0 && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : cap(w))).join(" ");
}
