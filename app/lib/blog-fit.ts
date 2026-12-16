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
};

export function blogFit(slug: string): BlogFit {
  return BLOG_FIT[slug] ?? { offer: "growth", line: GROWTH_TRADE, read: REASON_READ, story: NOOVIS };
}
