/**
 * Best sellers (Matt, 2026-12-18): the services we push hardest. Every
 * page ends on a band of these, then the contact form; each best-seller page
 * carries a full "everything you get" stack. Numbers here are the same counts
 * already shown on the live product screenshots: never add one we can't show.
 */
/* 12-31: field reports was removed from the band with its page. Only the two
 * live Growth modules are listed, because only those two have proof. */
export const BEST_SELLERS = ["call-lists", "market-intelligence"] as const;

/** Where to start, and where it goes. The first one is the one we steer to. */
export const TIER: Record<(typeof BEST_SELLERS)[number], { tier: string; line: string; pick?: boolean }> = {
  "call-lists": { tier: "Start here", line: "Your reps know who to call, why and what to say, every morning.", pick: true },
  "market-intelligence": { tier: "The full system", line: "Your whole market, every reason to call, run for you." },
};

export type ValueStack = {
  head: string;
  hl: string;
  lede: string;
  items: { title: string; text: string }[];
  stats?: { n: string; label: string }[];
  shot?: "shotMap" | "shotCall";
};

export const VALUE: Record<(typeof BEST_SELLERS)[number], ValueStack> = {
  "market-intelligence": {
    head: "Everything you get with",
    hl: "market intelligence",
    lede: "Not a lead list. A private system built for your trade and your state, run for you every week.",
    stats: [
      { n: "2,099", label: "elevators mapped in one Maryland portal" },
      { n: "946", label: "buildings with a reason to call" },
      { n: "489", label: "inspections due in the next 90 days" },
    ],
    shot: "shotMap",
    items: [
      { title: "Your whole territory on one map", text: "Every building that fits the work you sell, by county, ZIP code and branch." },
      { title: "The owner behind each building", text: "Who owns or runs it, so your reps call the person who signs." },
      { title: "A dated reason on every building", text: "Failed inspections, expired certificates, sales and permits, each with its date." },
      { title: "Public contracts and open bids", text: "Contracts ending in the next 12 months and bids you can still answer." },
      { title: "Refreshed for you on a schedule", text: "This week's market, not last year's export. No one on your team updates it." },
      { title: "Your brand, your logins", text: "A private portal under your name. Your data stays yours." },
    ],
  },
  "call-lists": {
    head: "Everything you get with",
    hl: "call lists and account briefs",
    lede: "Your reps open the day knowing who to call, why now and what to say.",
    stats: [
      { n: "946", label: "buildings ranked, strongest reason first" },
      { n: "1 page", label: "brief per account, ready to print" },
      { n: "0", label: "hours your reps spend researching" },
    ],
    shot: "shotCall",
    items: [
      { title: "A short list every morning", text: "Ranked by the strongest reason to call today, filtered by branch, county and reason." },
      { title: "The reason, written out", text: "Every account carries the dated fact behind the call and where it came from." },
      { title: "Who decides", text: "The owner, manager or buyer to ask for, not the front desk." },
      { title: "How to open the call", text: "A first line built from the reason, so the call starts with something they care about." },
      { title: "The next move", text: "What to send, when to follow up and what the account could be worth." },
      { title: "Built around your CRM", text: "Calls and follow-ups land where your team already works." },
    ],
  },
};
