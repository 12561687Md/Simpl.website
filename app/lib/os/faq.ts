import { FAQ_GROUPS, type FaqGroupId } from "./menu";

/**
 * The FAQ, rewritten 2026-12-01 to rank and to be quoted by answer engines.
 *
 * Rules every entry follows:
 *  - The first sentence answers the question on its own.
 *  - 40 to 80 words, with specifics (sources, timings, what is and is not done).
 *  - Questions are the ones buyers actually ask: three come straight from a
 *    client's own questions on our calls (how current is it, is any of it made
 *    up, can we see how accounts are graded), the rest are the "what is",
 *    "how do I", "versus" and "what does it cost" searches at each buying stage.
 *  - No prices. Cost answers end in the audit and a quote.
 *  - Links sit under the answer, not inside it, so the FAQPage schema text is
 *    exactly the visible answer.
 *
 * One list feeds /faq, the offer pages' FAQ blocks, the homepage and the
 * FAQPage JSON-LD, so the schema can never drift from what a visitor reads.
 */

export interface Faq {
  id: string;
  group: FaqGroupId;
  q: string;
  a: string;
  links?: { href: string; label: string }[];
}

export const FAQS: Faq[] = [
  /* ── What Simpl does ─────────────────────────────────────────────────── */
  {
    id: "what-is-simpl",
    group: "what-simpl-does",
    q: "What is Simpl?",
    a: "Simpl is a market intelligence and automation partner for commercial building-service companies. We build and run one private system for your company: it reads public records to find the buildings with a dated reason to buy from you, and it takes the reports, calls and follow-ups off your team. You get the system and the people who keep it right.",
    links: [{ href: "/how-it-works", label: "How it works" }],
  },
  {
    id: "what-is-market-intelligence",
    group: "what-simpl-does",
    q: "What is market intelligence for a building services company?",
    a: "Market intelligence is knowing which buildings in your territory need your service now, and why, before a bid request goes out. For an elevator, fire, low-voltage or concrete scanning company it comes from public records: failed inspections, funded capital projects, signed contracts, property sales and permits. Each one is a dated reason to call one specific building.",
    links: [
      { href: "/growth", label: "Simpl Growth" },
      { href: "/resources/public-records-that-show-a-building-is-about-to-buy", label: "The five records worth reading" },
    ],
  },
  {
    id: "who-is-it-for",
    group: "what-simpl-does",
    q: "Who is Simpl for?",
    a: "Simpl is for B2B service companies that sell to commercial buildings and facilities: elevator service and modernization, IT and low-voltage integrators, fire and life safety, concrete scanning and utility locating, and suppliers to senior living. It fits best when you have a sales team that needs better accounts to call, a back office buried in reports and follow-ups, or both.",
    links: [{ href: "/growth", label: "For your sales team" }, { href: "/operations", label: "For your back office" }],
  },
  {
    id: "growth-vs-operations",
    group: "what-simpl-does",
    q: "What is the difference between Simpl Growth and Simpl Operations?",
    a: "Simpl Growth brings in revenue and Simpl Operations gives back hours. Growth is a private call list for your sales team: who to call, why now, and the record behind the reason. Operations takes repeat work off your people: field reports, after-hours calls, the owner's morning brief and renewal dates. Simpl Enterprise is both, under your brand, for every branch.",
    links: [
      { href: "/growth", label: "Simpl Growth" },
      { href: "/operations", label: "Simpl Operations" },
      { href: "/enterprise", label: "Simpl Enterprise" },
    ],
  },
  {
    id: "lead-list-vs-simpl",
    group: "what-simpl-does",
    q: "How is this different from buying a lead list?",
    a: "A lead list tells you who exists; Simpl tells you who has a reason to buy this month. Bought lists are names and phone numbers, often stale. Every account Simpl shows carries a dated fact, such as a failed inspection or a funded project, and a link to the public record it came from, so a rep opens the call with something true.",
    links: [{ href: "/resources/your-reps-need-a-reason-to-call", label: "Why a reason beats a list" }],
  },

  /* ── Data and proof ──────────────────────────────────────────────────── */
  {
    id: "where-does-data-come-from",
    group: "data-and-proof",
    q: "Where does the information come from?",
    a: "It comes from public records and the systems you connect. Typical sources are state inspection files, state and county budgets and capital plans, federal contract awards on USAspending.gov, property sales, permits, and federal facility data such as CMS for senior care. Every reason to call carries the record it came from, so anyone on your team can check it.",
    links: [{ href: "/growth", label: "What Simpl Growth reads" }],
  },
  {
    id: "is-any-of-it-made-up",
    group: "data-and-proof",
    q: "Is any of the information estimated or made up?",
    a: "No. A reason only shows when a public record says it, and our team keeps the record behind every line. Estimates never appear as facts, and a fact that can no longer be found comes off the list. For our first client we re-checked 352 facts on the top 50 accounts against the live government records and found zero mismatches.",
    links: [{ href: "/success-stories", label: "Read our success stories" }],
  },
  {
    id: "how-current",
    group: "data-and-proof",
    q: "How current is the data?",
    a: "Sources are re-read on a schedule set per source, from hourly to monthly, so the list is never last quarter's. For our first client the system re-reads its federal, state and county sources every hour and posts what changed. A reason that stops being true is taken off, and a new one goes on with its date and its record.",
  },
  {
    id: "right-contact",
    group: "data-and-proof",
    q: "How do you know the contact is the right person?",
    a: "A person is named only when a current record ties them to the role that decides. If we cannot prove who decides, we show the company and say so, rather than guess. That rule costs some names, but it means your reps do not open a call by asking for someone who left two years ago.",
  },
  {
    id: "see-grading",
    group: "data-and-proof",
    q: "Can we see how accounts are scored?",
    a: "Yes. Our first client asked for exactly this, and now downloads the full scoring guide as a Word file from inside the system: every source we read and how often, how records are matched to one account, how a score is built, which reasons rank highest, and what rules an account out. It is built from the live system, so it always matches.",
  },

  /* ── Working with Simpl ──────────────────────────────────────────────── */
  {
    id: "change-crm",
    group: "working-with-simpl",
    q: "Do we have to change our CRM or other software?",
    a: "No. Simpl connects to the tools you already run and does not replace them. Accounts, reasons and call notes can go into your CRM, and reports come out as Word and PDF on your letterhead. If you have no CRM, we set one up inside your system. Each connection is built during setup, and we tell you plainly which ones exist today.",
    links: [{ href: "/how-it-works", label: "What we connect to" }],
  },
  {
    id: "how-long",
    group: "working-with-simpl",
    q: "How long does setup take?",
    a: "If your trade's records are already built, your team can be working in the system within the first week. A new trade or a new state takes a few weeks of research first, because we read that state's own records before anything goes live. Operations workflows start with one, tuned on your real files, then the next.",
  },
  {
    id: "what-does-team-do",
    group: "working-with-simpl",
    q: "What does our team have to do?",
    a: "Your team answers questions and reviews what we build; we do the rest. That means a short audit call, a few sample files for any report we automate, and feedback after launch. People sign in with an emailed code and take a short guided tour of what is there. Nobody on your side configures software.",
    links: [{ href: "/how-it-works", label: "The five steps" }],
  },
  {
    id: "improvements",
    group: "working-with-simpl",
    q: "What happens after launch?",
    a: "The system keeps improving every week. Improvements ship in one weekly release with plain notes on what changed, fixes ship the day we find them, and the layout never moves without notice. Once a month we review what your team did with the system and agree what to build next, so it grows with the way you actually work.",
  },
  {
    id: "competitor-same-data",
    group: "working-with-simpl",
    q: "Will a competitor in my area get the same data?",
    a: "Public records are public, so we do not sell territory lockouts, and we say so before you sign. What stays yours is everything your team adds to the system: your accounts, notes, call history and lists are private to your company and are never shown to anyone else, including other Simpl clients in your trade.",
  },

  /* ── Terms, cost and security ────────────────────────────────────────── */
  {
    id: "cost",
    group: "terms-and-security",
    q: "How much does Simpl cost?",
    a: "It depends on the offer and how many workflows you need, so every price is quoted after a free audit. The audit ends with a one-page build plan and a flat quote: no per-seat credits, no lookup caps, and no charge for the weekly improvements. You are not paying for an account manager, a sales team, or an office.",
    links: [{ href: "/get-started?want=audit", label: "Get the free efficiency audit" }],
  },
  {
    id: "terms",
    group: "terms-and-security",
    q: "What are the contract terms?",
    a: "Three months, then month to month. There is no long lock-in: after the first three months you stay because the system keeps earning its place each month, not because a contract holds you. Paying for a full year up front is also available, and the terms for it are set out in your quote.",
  },
  {
    id: "data-safe",
    group: "terms-and-security",
    q: "Is our data safe?",
    a: "Yes. Each company gets its own service and its own database, never mixed with another company's. People sign in with an emailed one-time code, and we never sell your information. Only public records, and referrals a company has approved, are ever shared between companies, and only when both have switched that on.",
    links: [{ href: "/privacy", label: "Privacy policy" }],
  },
  {
    id: "ai",
    group: "terms-and-security",
    q: "Do you use AI?",
    a: "Yes, where it reads and drafts faster than a person. It reads long public records and writes first drafts of reports and call notes. It does not make the call: a person checks anything that goes to your customer, and nothing reaches your screen without a public record or your own data behind it.",
  },
];

export { FAQ_GROUPS };

export function faqsIn(group: FaqGroupId): Faq[] {
  return FAQS.filter((f) => f.group === group);
}

export function faqsById(...ids: string[]): Faq[] {
  return ids.map((id) => FAQS.find((f) => f.id === id)).filter((f): f is Faq => !!f);
}

/** The homepage shows these five. */
export const FAQ_TOP = faqsById("what-is-simpl", "lead-list-vs-simpl", "is-any-of-it-made-up", "change-crm", "cost");

export function faqLd(items: Faq[] = FAQS, pagePath?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pagePath ? { "@id": `https://www.simpl.pro${pagePath === "/" ? "" : pagePath}#faq` } : {}),
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
