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
    href: "/resources/public-records-that-show-a-building-is-about-to-buy",
    title: "The public records that show a building is about to buy",
    desc: "Five kinds of record, with real Maryland examples.",
  },
  {
    href: "/resources/624-failed-elevators-montgomery-county",
    title: "624 failed elevators in one county",
    desc: "What the state's own list shows, and what it does not.",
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
  { id: "data-and-proof", title: "Data and sources", desc: "Where the information comes from and how it is checked." },
  { id: "growth", title: "Simpl Growth", desc: "Market intelligence, buying signals and call lists." },
  { id: "operations", title: "Simpl Operations", desc: "Reports, support lines, briefs and renewals." },
  { id: "enterprise", title: "Simpl Enterprise", desc: "One system under your brand for every branch." },
  { id: "contracts-and-support", title: "Contracts and support", desc: "Terms, quotes and how we help when something breaks." },
  { id: "terms-and-security", title: "Security and data handling", desc: "Who sees your data and how it is kept private." },
] as const;

export type FaqGroupId = (typeof FAQ_GROUPS)[number]["id"];
