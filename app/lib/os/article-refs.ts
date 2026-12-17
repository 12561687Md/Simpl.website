/**
 * ARTICLE REFERENCES AND INDUSTRY LINKS (SEO pass, 2026-12-16).
 *
 * refs: official standards and reference pages an article discusses, shown
 * as "References" and added to the article's citation schema. Standards
 * bodies and reference sites only, never a source we use for our own lists.
 * Every URL was opened and its title checked on 2026-12-16.
 *
 * industry: the industry page the article supports, linked in "Where it fits".
 */
export interface ArticleExtra {
  refs?: { label: string; href: string }[];
  industry?: { href: string; label: string };
}

const ELEVATOR = { href: "/industries/elevator", label: "Simpl for elevator companies" };
const A17 = { label: "ASME A17.1 / CSA B44, Safety Code for Elevators and Escalators", href: "https://www.asme.org/codes-standards/find-codes-standards/a17-1-csa-b44-safety-code-elevators-escalators" };
const NFPA72 = { label: "NFPA 72, National Fire Alarm and Signaling Code", href: "https://www.nfpa.org/codes-and-standards/nfpa-72-standard-development/72" };
const NFPA25 = { label: "NFPA 25, Inspection, Testing, and Maintenance of Water-Based Fire Protection Systems", href: "https://www.nfpa.org/codes-and-standards/nfpa-25-standard-development/25" };

export const ARTICLE_EXTRA: Record<string, ArticleExtra> = {
  "elevator-inspection-certificate-expiry-sales-signal": { refs: [A17], industry: ELEVATOR },
  "nfpa-72-nfpa-25-inspection-cycles-fire-contractors": { refs: [NFPA72, NFPA25] },
  "copper-pots-line-retirement-sales-reason": { industry: ELEVATOR },
  "answer-engines-geo-aeo-building-service-companies": {
    refs: [
      { label: "Google Search Central: AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
      { label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    ],
  },
  "local-seo-commercial-building-service-companies": {
    refs: [
      { label: "Google Business Profile Help: Tips to improve your local ranking on Google", href: "https://support.google.com/business/answer/7091" },
      { label: "Google Search Central: Local business structured data", href: "https://developers.google.com/search/docs/appearance/structured-data/local-business" },
    ],
  },
};

export function articleExtra(slug: string): ArticleExtra {
  return ARTICLE_EXTRA[slug] ?? {};
}
