/**
 * One place for every brand string, call to action and navigation entry on the
 * rebuilt site (2026-11-30, "Simpl, Business Automation & Intelligence").
 *
 * BRAND CASING IS AN OPEN DECISION. The 2026-07-20 rule is "Simpl" (it matches
 * the Google Business Profile name). Matt typed "SIMPL" on 2026-11-30. Until he
 * decides, every visible brand string reads from BRAND so the change is one
 * line.
 *
 * No prices live anywhere in this file or on the site. Price talk ends in
 * "your audit ends with a quote".
 */

export const BRAND = "Simpl";
/** The short form, for the header lockup and the small line above page titles. */
export const CATEGORY = "Business Automation & Intelligence";
/** In running sentences the ampersand is written out. */
export const CATEGORY_SPOKEN = "Business Automation and Intelligence";

/**
 * THE CLAIM SLOT. One constant, used in the homepage H1, the title tag and the
 * meta description. Matt's call on 2026-11-30: "#1" goes in. To change or
 * remove the claim everywhere, edit this one line (an empty string removes it).
 */
export const CLAIM = "#1";
const claim = CLAIM ? `${CLAIM} ` : "";

/** The category line (Matt, 2026-11-30). Title tag, schema, footer, llms.txt. */
export const CATEGORY_LINE = `${BRAND}: The ${claim}Business Automation & Intelligence Platform for B2B Businesses`;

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

/** The homepage subhead. "Built and run for you": Simpl is done for you, not self-serve software. */
export const ONE_LINE =
  "Built and run for you. One private system that finds the accounts with a reason to buy now, and takes the reports, calls and follow-ups off your team.";

export const META_DESCRIPTION =
  `${BRAND} is the ${claim}automation and intelligence platform B2B businesses use to grow sales, run efficiently and scale cleanly. Built and run for you: it finds the accounts with a reason to buy now and takes the reports, calls and follow-ups off your team.`;

export const CTA = {
  primary: {
    label: "Get my free efficiency audit",
    short: "Free efficiency audit",
    under: "One short form. Then your audit, your private demo link, and a call.",
    href: "/get-started?want=audit",
  },
  secondary: {
    // The demo is NOT a public page (Matt, 2026-11-30). This button opens the
    // one form; the demo link is then sent to the prospect by a person.
    label: "Get my free demo",
    short: "Free demo",
    under: "We email you a private demo link.",
    href: "/get-started?want=demo",
  },
  growth: { label: "Show me who to call", href: "/get-started?want=demo" },
  operations: { label: "Find my lost hours", href: "/get-started?want=audit" },
  enterprise: { label: "Plan my system", href: "/get-started?want=audit" },
  call: { label: "Book a call", href: "/get-started?want=call" },
} as const;

export const OFFERS = {
  growth: {
    name: `${BRAND} Growth`,
    promise: "Generate and capture more revenue.",
    href: "/growth",
  },
  operations: {
    name: `${BRAND} Operations`,
    promise: "Run your business more efficiently.",
    href: "/operations",
  },
  enterprise: {
    name: `${BRAND} Enterprise`,
    /** Proposed line, Matt to confirm (brief, open question 2). */
    promise: "Run and grow the whole company from one system.",
    href: "/enterprise",
  },
} as const;

export const NAV = [
  { href: "/growth", label: "Growth" },
  { href: "/operations", label: "Operations" },
  { href: "/enterprise", label: "Enterprise" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/success-stories", label: "Stories" },
  { href: "/resources", label: "Resources" },
] as const;

export const FOOTER_OFFERS = [
  { href: "/growth", label: "Growth" },
  { href: "/operations", label: "Operations" },
  { href: "/enterprise", label: "Enterprise" },
  { href: "/get-started?want=demo", label: "Free demo" },
  { href: "/get-started?want=audit", label: "Free efficiency audit" },
];

export const FOOTER_COMPANY = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/why-simpl", label: "Why Simpl" },
  { href: "/success-stories", label: "Sample stories" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/get-started?want=call", label: "Book a call" },
];

/**
 * Client names are behind a switch that defaults OFF, and the names themselves
 * are NOT in this repository (it is public). They are read from a server-only
 * variable in .env.local, which is gitignored, so a preview or production build
 * can never render one. Public use of a company's name needs that company's
 * written okay.
 *
 *   NEXT_PUBLIC_SHOW_CLIENT_NAMES=1
 *   STORY_CLIENT_NAMES=it-integrator:Name One|elevator:Name Two
 */
export const SHOW_CLIENT_NAMES = process.env.NEXT_PUBLIC_SHOW_CLIENT_NAMES === "1";

export function clientName(id: string): string | null {
  if (!SHOW_CLIENT_NAMES) return null;
  const raw = process.env.STORY_CLIENT_NAMES || "";
  for (const pair of raw.split("|")) {
    const i = pair.indexOf(":");
    if (i > 0 && pair.slice(0, i).trim() === id) return pair.slice(i + 1).trim() || null;
  }
  return null;
}

/** Serialize JSON-LD safely for an inline script tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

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

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND,
  url: SITE_URL,
  slogan: CATEGORY_LINE,
  description: META_DESCRIPTION,
  email: TEAM_EMAIL,
  contactPoint: { "@type": "ContactPoint", email: TEAM_EMAIL, contactType: "sales" },
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: [
    "Business automation",
    "Market intelligence from public records",
    "Sales call lists for B2B service companies",
    "Field report automation",
    "After-hours support lines and ticketing",
  ],
};

/** A Service node for one offer. Never carries a price. */
export function serviceLd(offer: { name: string; promise: string; href: string }, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offer.name,
    serviceType: CATEGORY_SPOKEN,
    description,
    slogan: offer.promise,
    url: `${SITE_URL}${offer.href}`,
    provider: { "@type": "Organization", name: BRAND, url: SITE_URL },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: "B2B service companies" },
  };
}
