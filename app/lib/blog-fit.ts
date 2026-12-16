/**
 * WHERE EACH BLOG POST FITS (SEO pass, 2026-12-16).
 *
 * Internal links: every post points at the one service page it supports, a
 * success story when one fits, and a deeper article, so no post is a dead end
 * and each service page collects links from the posts about its topic
 * (blog -> service -> story).
 *
 * References: links out go ONLY to standards bodies and official reference
 * pages (Google's own help and Search Central docs, W3C, web.dev, SBA).
 * Never a source we use for our own lists. Every URL here was opened and its
 * page title checked on 2026-12-16.
 */
export interface BlogFit {
  offer: "growth" | "operations" | "enterprise";
  /** One sentence on how the service handles what the post covers. */
  line: string;
  story?: { href: string; label: string };
  read?: { href: string; label: string };
  refs?: { label: string; href: string }[];
}

const LOCAL_SEO_READ = { href: "/resources/local-seo-commercial-building-service-companies", label: "Local SEO for commercial building service companies" };
const AEO_READ = { href: "/resources/answer-engines-geo-aeo-building-service-companies", label: "How answer engines choose building service companies" };
const REASON_READ = { href: "/resources/your-reps-need-a-reason-to-call", label: "Your reps don't need more leads. They need a reason to call." };
const WEEK_READ = { href: "/resources/15-questions-that-show-where-your-week-goes", label: "15 questions that show where your company's week goes" };
const NOOVIS = { href: "/success-stories/noovis", label: "the Noovis success story" };
const SUPPORT_LINE = { href: "/success-stories/support-line", label: "the 24/7 support line success story" };

const REF = {
  localRanking: { label: "Google Business Profile Help: Tips to improve your local ranking on Google", href: "https://support.google.com/business/answer/7091" },
  howSearchWorks: { label: "Google Search Central: In-depth guide to how Google Search works", href: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
  helpful: { label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  localBusinessData: { label: "Google Search Central: Local business structured data", href: "https://developers.google.com/search/docs/appearance/structured-data/local-business" },
  aiFeatures: { label: "Google Search Central: AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
  reviewPolicy: { label: "Google Maps user contributed content policy: Prohibited and restricted content", href: "https://support.google.com/contributionpolicy/answer/7400114" },
  lsa: { label: "Local Services Help: Getting started with Local Services Ads", href: "https://support.google.com/localservices/answer/6224841" },
  googleAds: { label: "Google Ads Help: Your guide to Google Ads", href: "https://support.google.com/google-ads/answer/6146252" },
  wcag: { label: "W3C: Web Content Accessibility Guidelines (WCAG) overview", href: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
  vitals: { label: "web.dev: Core Web Vitals", href: "https://web.dev/articles/vitals" },
  sba: { label: "U.S. Small Business Administration: Marketing and sales", href: "https://www.sba.gov/business-guide/manage-your-business/marketing-sales" },
  /* Trade posts (2026-12-16): standards bodies and reference pages only, each opened and its title checked on 2026-12-16. */
  nfpa25: { label: "NFPA: NFPA 25, inspection, testing and maintenance of water-based fire protection systems", href: "https://www.nfpa.org/codes-and-standards/nfpa-25-standard-development/25" },
  nfpa72: { label: "NFPA: NFPA 72, National Fire Alarm and Signaling Code", href: "https://www.nfpa.org/codes-and-standards/nfpa-72-standard-development/72" },
  sprinkler: { label: "Wikipedia: Fire sprinkler system", href: "https://en.wikipedia.org/wiki/Fire_sprinkler_system" },
  elevator: { label: "Wikipedia: Elevator", href: "https://en.wikipedia.org/wiki/Elevator" },
  rfp: { label: "Wikipedia: Request for proposal", href: "https://en.wikipedia.org/wiki/Request_for_proposal" },
  hvac: { label: "Wikipedia: Heating, ventilation, and air conditioning", href: "https://en.wikipedia.org/wiki/Heating,_ventilation,_and_air_conditioning" },
  boiler: { label: "Wikipedia: Boiler", href: "https://en.wikipedia.org/wiki/Boiler" },
  energyStar: { label: "ENERGY STAR: Benchmark your building with Portfolio Manager", href: "https://www.energystar.gov/buildings/benchmark" },
  govProcurement: { label: "Wikipedia: Government procurement in the United States", href: "https://en.wikipedia.org/wiki/Government_procurement_in_the_United_States" },
  cabling: { label: "Wikipedia: Structured cabling", href: "https://en.wikipedia.org/wiki/Structured_cabling" },
  helpDesk: { label: "Wikipedia: Help desk", href: "https://en.wikipedia.org/wiki/Help_desk" },
  ticket: { label: "Wikipedia: Support ticket", href: "https://en.wikipedia.org/wiki/Support_ticket" },
  sla: { label: "Wikipedia: Service-level agreement", href: "https://en.wikipedia.org/wiki/Service-level_agreement" },
  gpr: { label: "Wikipedia: Ground-penetrating radar", href: "https://en.wikipedia.org/wiki/Ground-penetrating_radar" },
  prestressed: { label: "Wikipedia: Prestressed concrete", href: "https://en.wikipedia.org/wiki/Prestressed_concrete" },
};

const ENT_SEARCH = "Simpl Enterprise includes a new website and your first year of SEO, so the buildings your team calls find a company that looks like the leader when they look you up.";
const GROWTH_TRADE = "Simpl Growth finds the commercial buildings in your trade and territory with a dated reason to buy and hands your team a short call list every morning, with the reason to call and who to ask for.";
const OPS_FOLLOW = "Simpl Operations takes the repeat work, like after-hours calls, morning numbers and renewal dates, off your team one workflow at a time, inside the tools you already use.";

export const BLOG_FIT: Record<string, BlogFit> = {
  "how-to-rank-higher-on-google-maps": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.localRanking, REF.localBusinessData] },
  "why-is-my-website-not-showing-up-on-google": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.howSearchWorks, REF.helpful] },
  "how-do-i-get-more-google-reviews": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.reviewPolicy, REF.localRanking] },
  "how-to-get-your-business-recommended-by-ai": { offer: "enterprise", line: ENT_SEARCH, read: AEO_READ, story: NOOVIS, refs: [REF.aiFeatures, REF.helpful] },
  "how-long-does-local-seo-take": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.localRanking, REF.howSearchWorks] },
  "what-happens-when-you-miss-a-customer-call": { offer: "operations", line: "Simpl Operations runs a 24/7 support line that answers your after-hours calls and opens the ticket for your team, so no customer call goes to voicemail.", read: WEEK_READ, story: SUPPORT_LINE },
  "how-to-get-more-plumbing-leads": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.lsa, REF.localRanking] },
  "seo-for-landscapers": { offer: "growth", line: GROWTH_TRADE, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.localRanking, REF.localBusinessData] },
  "google-ads-for-remodelers": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.googleAds, REF.lsa] },
  "how-to-market-a-car-detailing-business": { offer: "growth", line: GROWTH_TRADE, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.localRanking, REF.reviewPolicy] },
  "local-seo-for-auto-body-shops": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.localRanking, REF.localBusinessData] },
  "how-to-get-more-hvac-leads": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.lsa, REF.localRanking] },
  "how-to-get-more-roofing-leads": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.lsa, REF.localRanking] },
  "marketing-for-electricians": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.localRanking, REF.lsa] },
  "how-much-should-a-service-business-spend-on-marketing": { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS, refs: [REF.sba] },
  "local-services-ads-vs-google-ads": { offer: "growth", line: GROWTH_TRADE, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.lsa, REF.googleAds] },
  "automated-lead-follow-up-for-service-businesses": { offer: "operations", line: OPS_FOLLOW, read: WEEK_READ, story: SUPPORT_LINE },
  "website-checklist-for-service-businesses": { offer: "enterprise", line: ENT_SEARCH, read: LOCAL_SEO_READ, story: NOOVIS, refs: [REF.vitals, REF.wcag] },
  /* One buyer, one service (2026-12-16). */
  "how-to-win-elevator-maintenance-contracts": { offer: "growth", line: "Simpl Growth tracks the elevator buildings in your territory with their inspection, certificate and out-of-service dates, scores how ready each one is, and puts the buildings to call this week on your team's list every morning with the reason and who to ask for.", read: { href: "/resources/elevator-inspection-certificate-expiry-sales-signal", label: "Elevator inspections and certificate expiry dates as a sales signal" }, story: NOOVIS, refs: [REF.elevator, REF.rfp] },
  "fire-sprinkler-inspection-leads-nfpa-25-nfpa-72": { offer: "growth", line: "Simpl Growth tracks the buildings in your territory with a dated reason to need fire and life safety work, like new owners, new buildings and inspection findings, and hands your team a ranked call list every morning with the reason to call and who to ask for.", read: { href: "/resources/nfpa-72-nfpa-25-inspection-cycles-fire-contractors", label: "NFPA 72 and NFPA 25 inspection cycles for fire contractors" }, story: NOOVIS, refs: [REF.nfpa25, REF.nfpa72, REF.sprinkler] },
  "commercial-hvac-maintenance-agreements-property-managers": { offer: "growth", line: "Simpl Growth maps the commercial buildings in your territory that fit HVAC and mechanical work, flags the ones with a dated reason to buy, and shows every other building an owner or manager runs, so one won agreement points to the next call.", read: { href: "/resources/property-owner-portfolios-account-expansion", label: "Account expansion: every building an owner or manager runs" }, story: NOOVIS, refs: [REF.hvac, REF.boiler, REF.energyStar] },
  "low-voltage-integrators-public-contracts-rebid": { offer: "growth", line: "Simpl Growth tracks the public contracts for network, cabling, access control and camera work in your territory and when each one ends, so your team starts the rebid months ahead with the reason to call and who to ask for.", read: { href: "/resources/what-a-market-intelligence-partner-does", label: "What a market intelligence partner does" }, story: NOOVIS, refs: [REF.govProcurement, REF.rfp, REF.cabling] },
  "24-7-support-line-for-multi-site-network-providers": { offer: "operations", line: "Simpl Operations sets up a 24/7 support line that answers every call under your name, turns it into a numbered ticket in your system and pages the right on-call tech when it is urgent under your rules.", read: WEEK_READ, story: SUPPORT_LINE, refs: [REF.helpDesk, REF.ticket, REF.sla] },
  "gpr-concrete-scanning-field-reports-same-day": { offer: "operations", line: "Simpl Operations builds field reports for scanning crews: photos, scan images and notes go in, and a numbered, branded report in Word and PDF is drafted in your format for a person on your team to approve and send.", read: WEEK_READ, refs: [REF.gpr, REF.prestressed] },
};

export function blogFit(slug: string): BlogFit {
  return BLOG_FIT[slug] ?? { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS };
}
