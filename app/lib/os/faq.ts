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
 *  - Round 4 (2026-12-07): 34 questions in eight groups, legitimacy signals
 *    (who we are, how to reach a person, support, data handling), no client
 *    named, and only modules marked live in lib/os/modules.ts described as running.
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
  /* ── About Simpl ─────────────────────────────────────────────────────── */
  {
    id: "what-is-simpl",
    group: "what-simpl-does",
    q: "What is Simpl?",
    a: "Simpl is the market intelligence partner for commercial building services companies. We build and run one private system for your company: it finds the buildings about to buy from you, and it takes the reports, calls and follow-ups off your team. You get the system and the people who keep it right.",
    links: [{ href: "/how-it-works", label: "How it works" }],
  },
  {
    id: "who-is-simpl",
    group: "what-simpl-does",
    q: "Who is behind Simpl, and how do I reach a person?",
    a: "Simpl is a US company that builds sales and operations systems for companies that sell to commercial buildings. Our team answers every message ourselves: email team@simpl.pro or call (919) 428-9452, and a real person replies by the next business day. We serve companies across the US.",
    links: [{ href: "/why-simpl", label: "Why Simpl" }],
  },
  {
    id: "what-is-market-intelligence",
    group: "what-simpl-does",
    q: "What is market intelligence for a building services company?",
    a: "Market intelligence is knowing which buildings in your territory need your service now, and why, before a bid request goes out. For an elevator, fire, low-voltage or concrete scanning company it means failed inspections, funded capital projects, contracts ending, buildings changing hands and new construction. Each one is a dated reason to call one specific building.",
    links: [
      { href: "/growth", label: "Simpl Growth" },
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
    q: "What is the difference between Simpl Growth, Operations and Enterprise?",
    a: "Simpl Growth brings in revenue, Simpl Operations gives back hours, and Simpl Enterprise is both in one custom-branded portal. Growth is a private call list for your sales team: who to call, why now, and the proof behind the reason. Operations takes repeat work off your people, such as field reports, after-hours calls, morning briefs and renewal dates. Growth and Operations run in the Simpl portal; Enterprise carries your logo, your colors and your own web address.",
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
    a: "A lead list tells you who exists; Simpl tells you who has a reason to buy this month. Bought lists are names and phone numbers, often stale. Every account Simpl shows carries a dated fact, such as a failed inspection or a funded project, checked by our team, so a rep opens the call with something true.",
    links: [{ href: "/resources/your-reps-need-a-reason-to-call", label: "Why a reason beats a list" }],
  },

  /* ── How we work ─────────────────────────────────────────────────────── */
  {
    id: "how-we-start",
    group: "working-with-simpl",
    q: "How does working with Simpl start?",
    a: "It starts with a free audit: six short questions online, then one call with our team. We find where the deals and the hours are in your company, and you get a one-page build plan and a quote. Nothing is built until you agree to the plan.",
    links: [{ href: "/get-started?want=audit", label: "Start the free audit" }],
  },
  {
    id: "how-long",
    group: "working-with-simpl",
    q: "How long does setup take?",
    a: "If your trade and state are already built, your team can be working in the system within the first week. A new trade or a new state takes a few weeks of research first, because we check everything before anything goes live. Operations workflows start with one, tuned on your real files, then the next.",
  },
  {
    id: "what-does-team-do",
    group: "working-with-simpl",
    q: "What does our team have to do?",
    a: "Your team answers questions and reviews what we build; we do the rest. That means a short audit call, a few sample files for any report we automate, and feedback after launch. People sign in with an emailed code and take a short guided tour of what is there. Nobody on your side configures software.",
    links: [{ href: "/how-it-works", label: "The five steps" }],
  },
  {
    id: "change-crm",
    group: "working-with-simpl",
    q: "Do we have to change our CRM or other software?",
    a: "No. Simpl works with the tools you already run, such as Salesforce, HubSpot, GoHighLevel, Google Ads, Google Business Profile, Meta, Microsoft 365 and QuickBooks, and does not replace them. Accounts, reasons and call notes go into your CRM, and reports come out as Word and PDF on your letterhead. If you have no CRM, we set one up inside your system. Each connection is set up for your company during onboarding.",
    links: [{ href: "/how-it-works", label: "What we connect to" }],
  },
  {
    id: "improvements",
    group: "working-with-simpl",
    q: "What happens after launch?",
    a: "The system keeps improving every week. Improvements ship in one weekly release with plain notes on what changed, fixes ship the day we find them, and the layout never moves without notice. Once a month we review what your team did with the system and agree what to build next.",
  },
  {
    id: "automation-people",
    group: "working-with-simpl",
    q: "How much of the work is automated, and where do people check it?",
    a: "Matching facts to buildings and drafting reports and notes is automated; deciding what reaches your customer is not. Our team checks a sample of everything new by hand before you see it, and anything sent to a customer, such as a field report, waits for a person on your team to approve it.",
  },

  /* ── Data and sources ────────────────────────────────────────────────── */
  {
    id: "what-we-know",
    group: "data-and-proof",
    q: "What does Simpl know about my market?",
    a: "The dated moments that make a building ready to buy: inspections failed or coming due, elevators out of service, funded projects, new construction, contracts ending and buildings changing hands, plus what the systems you connect already know. Every reason to call carries its date and the details behind it, so anyone on your team can check it. Once you work with us, we walk you through exactly where each fact comes from.",
    links: [{ href: "/growth", label: "What Simpl Growth reads" }],
  },
  {
    id: "is-any-of-it-made-up",
    group: "data-and-proof",
    q: "Is any of the information estimated or made up?",
    a: "No. A reason only shows when we can back it with a date and the details, and our team keeps the proof behind every line. Estimates never appear as facts, and a fact that can no longer be confirmed comes off the list. In one check of 352 facts against the live originals, all 352 matched.",
    links: [{ href: "/success-stories", label: "Read our success stories" }],
  },
  {
    id: "how-current",
    group: "data-and-proof",
    q: "How current is the data?",
    a: "It refreshes on a schedule, from hourly to monthly depending on how fast each kind of fact changes, so the list is never last quarter's. Fast-moving facts such as new construction can refresh every hour. A reason that stops being true is taken off, and a new one goes on with its date.",
  },
  {
    id: "right-contact",
    group: "data-and-proof",
    q: "How do you know the contact is the right person?",
    a: "A person is named only when we can confirm they hold the role that decides today. If we cannot prove who decides, we show the company and say so, rather than guess. That rule costs some names, but it means your reps do not open a call by asking for someone who left two years ago.",
  },
  {
    id: "see-grading",
    group: "data-and-proof",
    q: "Can we see how accounts are scored?",
    a: "Yes. We write down how your system scores accounts in plain words: what we track and how often, how facts are matched to one building, how a score is built, which reasons rank highest, and what rules an account out. Your team can ask about any score and get the reason behind it.",
  },
  {
    id: "which-states",
    group: "data-and-proof",
    q: "Which states and trades do you cover?",
    a: "We build for any US state, and we check everything before anything goes live. For elevator companies we already cover New Jersey, Ohio, Maryland, Iowa and Virginia, and for senior living suppliers we cover communities across the country. If your trade or state is not built yet, we say so and build it during setup.",
  },

  /* ── Simpl Growth ────────────────────────────────────────────────────── */
  {
    id: "buying-signals",
    group: "growth",
    q: "What is a buying signal for commercial building services?",
    a: "A buying signal is a dated public event that usually starts a buying cycle: a failed elevator inspection, a capital budget that funds a modernization, a permit for new construction, a contract that ends soon, or a building that changes owners. Simpl Growth finds these signals and ranks every building by how ready it is to buy.",
    links: [{ href: "/growth/buying-signals", label: "Buying signals" }],
  },
  {
    id: "elevator-leads",
    group: "growth",
    q: "How do elevator companies find modernization and service leads?",
    a: "The strongest elevator leads are dated moments. A unit that failed its latest inspection, a certificate about to lapse, an elevator out of service, or a modernization that just got funded each gives a dated reason to call. Simpl Growth finds those buildings in your territory and puts them on a short, ranked list.",
    links: [{ href: "/industries/elevator", label: "Simpl for elevator companies" }],
  },
  {
    id: "fire-low-voltage-leads",
    group: "growth",
    q: "How do fire, low-voltage and concrete scanning companies find work before the bid?",
    a: "They get to the building before the work starts. New construction and renovations show where fire alarm, sprinkler, cabling and scanning work is about to happen, often months before a bid. Ownership changes and contracts ending add more reasons to call. Simpl Growth turns those moments into a morning call list for your reps.",
  },
  {
    id: "call-list-each-morning",
    group: "growth",
    q: "What does a sales rep see each morning?",
    a: "A short call list they can finish, ranked by how ready each building is, with a one-page brief on every account: why now, what is in the building and who runs it. Briefs print or export to Word under your company's name, and the list changes the day the facts do.",
    links: [{ href: "/growth/call-lists", label: "Call lists and account briefs" }],
  },
  {
    id: "competitor-same-data",
    group: "growth",
    q: "Will a competitor in my area get the same data?",
    a: "We do not sell territory lockouts, and we say so before you sign. What stays yours is everything your team adds to the system: your accounts, notes, call history and lists are private to your company and are never shown to anyone else, including other Simpl clients in your trade.",
  },

  /* ── Simpl Operations ────────────────────────────────────────────────── */
  {
    id: "what-operations-automates",
    group: "operations",
    q: "What can Simpl Operations take off our team?",
    a: "Simpl Operations takes the repeat work your people do by hand, one workflow at a time: field reports drafted from photos and notes, after-hours calls turned into numbered tickets, a morning brief for the owner, and reminders before contracts, inspections and certificates lapse. We build each one around the tools you already use.",
    links: [{ href: "/operations", label: "Simpl Operations" }],
  },
  {
    id: "support-line",
    group: "operations",
    q: "How does the 24/7 support line work?",
    a: "The line answers your customers' calls at any hour, takes down the caller, the building and the problem, and turns every call into a numbered ticket your team sees in the morning. You decide what counts as urgent and who gets woken up. We set it up on your number or a new one, with your rules for what is urgent.",
    links: [{ href: "/operations/support-line", label: "24/7 support line" }],
  },
  {
    id: "field-reports",
    group: "operations",
    q: "Can you automate our field reports?",
    a: "Yes, it is something we build for you. Crews send photos, scans and notes the way they already do, and a numbered report in your template and brand is drafted in Word and PDF. Nothing goes to a customer until someone on your team approves it.",
    links: [{ href: "/operations/field-reports", label: "Field reports" }],
  },

  /* ── Simpl Enterprise ────────────────────────────────────────────────── */
  {
    id: "what-is-enterprise",
    group: "enterprise",
    q: "What is Simpl Enterprise?",
    a: "Simpl Enterprise is Simpl Growth and Simpl Operations together in one custom-branded portal: your logo, your colors and your own web address, white-labeled to your company. Finding new accounts and running the day happen in one place. Enterprise also includes a new website for your company and your first year of SEO, at no extra cost. Growth and Operations bought separately run in the Simpl portal.",
    links: [{ href: "/enterprise", label: "Simpl Enterprise" }],
  },
  {
    id: "enterprise-branches",
    group: "enterprise",
    q: "Does it work for companies with several branches?",
    a: "Yes. Each branch gets its own territory, call list and view, and the owner sees every branch side by side. Reps see their own accounts, managers see their team, and nothing about how each office sells has to change.",
  },

  /* ── Contracts and support ───────────────────────────────────────────── */
  {
    id: "cost",
    group: "contracts-and-support",
    q: "How much does Simpl cost?",
    a: "It depends on the offer and how many workflows you need, so every price is quoted after a free audit. The audit ends with a one-page build plan and a flat quote: no per-seat credits, no lookup caps, and no charge for the weekly improvements. You are not paying for an account manager, a sales team, or an office.",
    links: [{ href: "/get-started?want=audit", label: "Get the free efficiency audit" }],
  },
  {
    id: "terms",
    group: "contracts-and-support",
    q: "What are the contract terms?",
    a: "Three months, then month to month. There is no long lock-in: after the first three months you stay because the system keeps earning its place, not because a contract holds you. Paying for a full year up front is also available at a discount, and the terms for it are set out in your quote.",
  },
  {
    id: "support",
    group: "contracts-and-support",
    q: "What happens when something breaks or we need help?",
    a: "You tell us by email, phone or inside your system, and every issue gets a numbered ticket. A real person on our team replies by the next business day, fixes ship as soon as they are ready, and you hear when yours is live. Nothing is closed until it works for you.",
  },
  {
    id: "cancel",
    group: "contracts-and-support",
    q: "Can we stop, and what happens then?",
    a: "Yes. After the first three months you can stop at the end of any month, with no penalty. Your accounts, notes and call history stay private to your company the whole time, and they are never shown to another client after you leave.",
  },

  /* ── Security and data handling ──────────────────────────────────────── */
  {
    id: "data-safe",
    group: "terms-and-security",
    q: "Is our data safe?",
    a: "Yes. Each company gets its own service and its own database, never mixed with another company's. People sign in with an emailed one-time code, and we never sell your information. Only market facts anyone could find, and referrals a company has approved, are ever shared between companies, and only when both have switched that on.",
    links: [{ href: "/privacy", label: "Privacy policy" }],
  },
  {
    id: "client-lists",
    group: "terms-and-security",
    q: "Do you ever share our customer list?",
    a: "No. Your customer list, accounts and notes are private to your company. They are never sold, never shown to another client, and never sent to an outside service that does not need them to run your system.",
  },
  {
    id: "who-sees-data",
    group: "terms-and-security",
    q: "Who on our side can see what?",
    a: "You choose. Reps see their own territory, managers see their team, and owners see everything. Each person signs in with their own emailed code, so access ends the day someone leaves and you switch them off.",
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
