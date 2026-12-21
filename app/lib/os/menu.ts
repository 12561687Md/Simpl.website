/**
 * The header's Blog and FAQ menus (Matt, 2026-12-01: built like the live site's
 * Services and Resources menus).
 *
 * Kept apart from articles.ts and faq.ts on purpose: the header is a client
 * component, and importing those files would ship every article body to every
 * visitor. The FAQ data imports FAQ_GROUPS from here, so the groups cannot
 * drift. The browser check opens every link in these menus.
 */

export const BLOG_MENU = [
  {
    href: "/resources/what-a-market-intelligence-partner-does",
    title: "What a market intelligence partner does",
    desc: "What your team gets every morning, and what it does not do.",
  },
  {
    href: "/resources/elevator-inspection-certificate-expiry-sales-signal",
    title: "Elevator inspection dates as a sales signal",
    desc: "The dates that make a call welcome, and what to say.",
  },
  {
    href: "/resources/your-reps-need-a-reason-to-call",
    title: "Your reps need a reason to call",
    desc: "Why a short list beats a long lead list.",
  },
  {
    href: "/resources/15-questions-that-show-where-your-week-goes",
    title: "15 questions that show where your week goes",
    desc: "The questions we ask on every audit call.",
  },
] as const;

export const FAQ_GROUPS = [
  { id: "what-simpl-does", title: "About Simpl", desc: "Who we are, what we do and who it is for." },
  { id: "working-with-simpl", title: "How we work", desc: "The audit, the build, launch and every week after." },
  { id: "data-and-proof", title: "Data and proof", desc: "What we know about your market and how it is checked." },
  { id: "growth", title: "Simpl Growth", desc: "Market intelligence, buying signals and call lists." },
  { id: "operations", title: "Simpl Operations", desc: "Reports, support lines, briefs and renewals." },
  { id: "enterprise", title: "Simpl Enterprise", desc: "Growth and Operations in your own custom-branded portal." },
  { id: "contracts-and-support", title: "Contracts and support", desc: "Terms, quotes and how we help when something breaks." },
  { id: "terms-and-security", title: "Security and data handling", desc: "Who sees your data and how it is kept private." },
  { id: "finding-work", title: "Finding commercial work before the bid", desc: "Where commercial work comes from and how to get there first." },
  { id: "signals-and-records", title: "Buying signals and public records", desc: "Permits, inspections and the events that start a project." },
  { id: "sales-and-outreach", title: "Sales and outreach for building services", desc: "Calls, emails and decision makers in commercial buildings." },
  { id: "field-operations", title: "Operations and automation for field service", desc: "Reports, after-hours calls, renewals and what to automate." },
  { id: "by-trade", title: "Questions by trade", desc: "Elevator, fire, low-voltage, HVAC, roofing, scanning and senior living." },
] as const;

export type FaqGroupId = (typeof FAQ_GROUPS)[number]["id"];
