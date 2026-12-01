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
  { id: "what-simpl-does", title: "What Simpl does", desc: "The offers, who they are for, and what you get." },
  { id: "data-and-proof", title: "Data and proof", desc: "Where the information comes from and how it is checked." },
  { id: "working-with-simpl", title: "Working with Simpl", desc: "Setup, timing, your tools and your team." },
  { id: "terms-and-security", title: "Terms, cost and security", desc: "Contracts, quotes, data and AI." },
] as const;

export type FaqGroupId = (typeof FAQ_GROUPS)[number]["id"];
