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
 *  - Round 6 (2026-12-20): five buyer groups added, the questions commercial
 *    service owners and sales leads type into Google and AI assistants
 *    (finding work, signals and records, outreach, operations, by trade).
 *    General industry answers; Simpl named in at most the last sentence;
 *    never how we get our data.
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

  /* ── Finding commercial work before the bid ──────────────────────────── */
  {
    id: "find-projects-before-bid",
    group: "finding-work",
    q: "How do I find commercial projects before they go out to bid?",
    a: "Watch for the events that come before a bid: building permits filed, capital budgets approved, renovations planned, inspections failed and properties sold. Each one usually happens weeks or months before a request for proposal is written. Contractors who reach the owner or property manager at that moment can help shape the scope instead of competing on price at the end.",
  },
  {
    id: "where-bids-posted",
    group: "finding-work",
    q: "Where are commercial building service jobs posted for bid?",
    a: "Public work is usually posted on city, county, state and school district procurement portals, and larger private jobs often go out through general contractor bid invitations and plan rooms. Many private owners and property managers never post at all; they invite a short list of vendors they already know. That is why being known before the bid matters as much as watching bid boards.",
  },
  {
    id: "win-without-lowest-bid",
    group: "finding-work",
    q: "How do commercial service companies win work without being the lowest bid?",
    a: "They get into the conversation before the bid is written, so the owner already trusts them and the scope reflects their advice. Fast responses, proof of past work in similar buildings, and a named person who answers the phone all count with property managers. Contractors who first see a job at the posting stage are usually left competing on price alone.",
  },
  {
    id: "who-manages-building",
    group: "finding-work",
    q: "How do I find out who manages a commercial building?",
    a: "Start with the building itself: the management company's sign in the lobby, the property's leasing website and the county property record usually point to the owner or manager. Commercial real estate listings and the management company's own website often name the property or facilities manager. Confirm the person still holds the role before you call, because facilities staff change often.",
  },
  {
    id: "approved-vendor-list",
    group: "finding-work",
    q: "How do I get on a property manager's approved vendor list?",
    a: "Ask the property or facilities manager for their vendor onboarding packet, then return everything it asks for quickly: a certificate of insurance naming the owner and manager, a W-9, licenses, your safety program and references. Many management companies use a vendor compliance platform, so registering there is often the first step. Once approved, stay visible with useful check-ins about their buildings.",
  },
  {
    id: "which-buildings-need-service",
    group: "finding-work",
    q: "How can I tell which buildings in my area will need my service soon?",
    a: "Look for dated events tied to the building: an inspection failed or coming due, equipment near the end of its service life, a renovation permit, a recent sale, or a service contract ending. One event is a reason to call; several together usually mean a project is close. Simpl ranks buildings this way for its clients, so reps start with the most ready.",
    links: [{ href: "/growth/buying-signals", label: "Buying signals" }],
  },
  {
    id: "when-to-pitch-switch",
    group: "finding-work",
    q: "When is the best time to pitch a building owner on switching service providers?",
    a: "The best time is before the current contract's cancellation notice window opens, while the owner can still choose to switch. Most commercial maintenance contracts renew on a fixed date, and many require written notice some weeks or months ahead. Budget season, when next year's capital and operating budgets are set, is the other strong moment, because that is when new work gets funded.",
  },

  /* ── Buying signals and public records ───────────────────────────────── */
  {
    id: "intent-data",
    group: "signals-and-records",
    q: "What is intent data, and does it work for commercial building services?",
    a: "Intent data tracks online behavior, such as which companies read articles or compare products on a topic, to guess who is shopping. It works well for software sales and often poorly for building services, because the people who buy elevator, fire or HVAC work rarely research it online first. Dated events tied to a physical building, such as inspections and permits, are usually a stronger sign.",
  },
  {
    id: "permits-public",
    group: "signals-and-records",
    q: "Are building permits public records?",
    a: "Yes, in most US cities and counties building permits are public records, and many places post them in a searchable online portal. A permit usually shows the address, the type of work, the contractor and the declared job value. Formats and how far back records go vary widely from place to place, which makes tracking a whole territory by hand slow.",
  },
  {
    id: "inspections-public",
    group: "signals-and-records",
    q: "Are elevator and fire inspection records public?",
    a: "Elevator and fire inspection records are public in many states, though what is published varies widely. Elevator inspections are often kept by a state or city agency and fire inspections by the local fire marshal, and records not posted online can usually be requested under public records law. A failed or overdue inspection is one of the clearest signs that a building needs work soon.",
    links: [{ href: "/resources/elevator-inspection-certificate-expiry-sales-signal", label: "Elevator inspection dates as a sales signal" }],
  },
  {
    id: "permit-data-leads",
    group: "signals-and-records",
    q: "How do contractors use building permit data to find leads?",
    a: "Contractors use permit data to see which buildings are starting work and who is doing it, then reach the owner, architect or general contractor before their own trade is bought. A renovation permit can mean fire alarm, cabling, HVAC or elevator work later in the same job. The value comes from acting quickly on a specific project, not from the raw list.",
  },
  {
    id: "account-scoring",
    group: "signals-and-records",
    q: "What is account scoring in B2B sales?",
    a: "Account scoring ranks the companies or buildings you could sell to by how likely they are to buy soon and how much the work is worth. A good score is built from facts you can explain, such as a failed inspection, a funded project or a contract ending, so reps trust the order. Simpl scores accounts this way and shows the reason behind every score.",
  },
  {
    id: "signal-shelf-life",
    group: "signals-and-records",
    q: "How long does a buying signal stay useful?",
    a: "A buying signal is most useful in the first days and weeks after it happens, before competitors notice it and before the owner has picked a vendor. After that the building may still need the work, but the decision is often already moving. That is why tracking signals daily or weekly beats a list pulled once a quarter.",
  },
  {
    id: "account-based-marketing",
    group: "signals-and-records",
    q: "What is account-based marketing for commercial contractors?",
    a: "Account-based marketing means choosing a short list of specific buildings or organizations you want to win and aiming your calls, emails and visits at those few, instead of marketing to everyone. For commercial contractors that usually means property management firms, hospital systems, school districts and owners with many buildings. It works best when every touch is tied to something current about that account.",
  },

  /* ── Sales and outreach for building services ────────────────────────── */
  {
    id: "cold-calling-works",
    group: "sales-and-outreach",
    q: "Does cold calling still work for commercial building services?",
    a: "Yes, cold calling still works for commercial building services when the call has a specific, current reason, such as a failed inspection or a renovation permit at that building. Generic calls asking whether a manager is happy with their current vendor usually get a quick no. Pair the call with a short email that repeats the reason, and follow up more than once.",
  },
  {
    id: "cold-email-facilities-manager",
    group: "sales-and-outreach",
    q: "What should a cold email to a facilities manager say?",
    a: "A cold email to a facilities manager should name their building, state one current fact about it, and offer one small, useful next step in a few short sentences. Skip the company history and the list of services; they want to see that you understand their building and can respond fast. A clear question, such as whether they want a quote before the inspection date, earns more replies than a meeting request.",
  },
  {
    id: "who-decides-building-services",
    group: "sales-and-outreach",
    q: "Who decides on building services, the property manager or the owner?",
    a: "Property and facilities managers usually choose vendors for routine service and repairs, while owners, asset managers or a board approve capital projects such as a modernization or a new fire system, so it depends on the size of the work. In hospitals, schools and government buildings, a procurement office runs a formal process. Find out who signs before you price the job.",
  },
  {
    id: "work-from-general-contractors",
    group: "sales-and-outreach",
    q: "How do subcontractors get more work from general contractors?",
    a: "Subcontractors win more work from general contractors by getting on their bidder lists, turning bids around quickly and accurately, and finishing jobs without problems that cost the GC time. Complete each GC's prequalification, keep insurance and safety records current, and ask for feedback on bids you lose. Knowing which GCs are starting projects in your area tells you whom to reach first.",
  },
  {
    id: "crm-for-service-companies",
    group: "sales-and-outreach",
    q: "Does a commercial service company need a CRM?",
    a: "Yes, once more than one person sells, a CRM keeps every building, contact, call and quote in one place so nothing depends on one rep's memory. For building services it should also hold contract end dates, inspection dates and which buildings belong to which management company. Simpl works with the CRM you already have, or sets one up if you have none.",
  },
  {
    id: "better-accounts-for-reps",
    group: "sales-and-outreach",
    q: "How do I give my sales reps better accounts to call?",
    a: "Give reps a short, ranked list of accounts with a current reason to call each one, the right contact and a few lines of background, instead of a large territory to research themselves. They then spend the day in conversations rather than searching. Each month, check which reasons led to meetings and move accounts with those reasons to the top.",
    links: [{ href: "/growth/call-lists", label: "Call lists and account briefs" }],
  },

  /* ── Operations and automation for field service ─────────────────────── */
  {
    id: "cut-paperwork",
    group: "field-operations",
    q: "How can field service companies cut the time spent on paperwork?",
    a: "Start with the paperwork that repeats every day: field and inspection reports, service tickets, quotes and renewal reminders. Capture information once in the field, with photos and notes on a phone, and let software turn it into the finished document for a person to approve. The biggest gain usually comes from automating one report type fully before moving to the next.",
    links: [{ href: "/operations/field-reports", label: "Field reports" }],
  },
  {
    id: "after-hours-calls",
    group: "field-operations",
    q: "What is the best way to handle after-hours service calls?",
    a: "Use a line that answers every call, records the caller, building and problem, and separates real emergencies from requests that can wait for morning. Emergencies such as a trapped passenger, a fire system fault or a flood should reach the on-call technician right away; everything else becomes a ticket for the next day. Clear rules for what counts as urgent matter more than the tool.",
  },
  {
    id: "answering-service-vs-automated",
    group: "field-operations",
    q: "Answering service or automated phone line: which is better for a service company?",
    a: "An automated line answers every call instantly, applies your urgency rules the same way every time and creates the ticket itself, while a staffed answering service handles unusual calls with more judgment. Many companies automate intake and routing and keep a person on call for true emergencies. Simpl's 24/7 support line works this way, with your rules deciding who gets woken up.",
    links: [{ href: "/operations/support-line", label: "24/7 support line" }],
  },
  {
    id: "track-renewals-inspections",
    group: "field-operations",
    q: "How do I keep track of service contract renewals and inspection due dates?",
    a: "Keep every contract end date, inspection due date and certificate expiry in one system that sends reminders well ahead of each date, instead of in spreadsheets and calendars spread across the office. Give each reminder a named owner. Renewals caught early are easier to keep, and they leave time to propose upgrades before a competitor calls.",
  },
  {
    id: "what-to-automate-first",
    group: "field-operations",
    q: "What should a commercial service company automate first?",
    a: "Automate the task that repeats most often and that nobody enjoys, usually field reports, after-hours call intake or renewal reminders. Pick one, measure the hours it takes today, automate it, and check the results on real jobs before adding the next. Starting with one workflow keeps the change small for your team and shows quickly whether it works.",
  },
  {
    id: "automation-replace-staff",
    group: "field-operations",
    q: "Will automation replace my office staff?",
    a: "No, automation in a service company takes repetitive typing and chasing off office staff so they can spend more time on customers, scheduling and problems that need judgment. Reports still need a person to approve them, and unusual calls still need someone who knows the business. The aim is the same team handling more work with less overtime.",
  },

  /* ── Questions by trade ──────────────────────────────────────────────── */
  {
    id: "elevator-needs-modernization",
    group: "by-trade",
    q: "How do I know when an elevator needs modernization?",
    a: "An elevator usually needs modernization when breakdowns become frequent, replacement parts get hard to find, inspections keep flagging the same problems, or the controls and door equipment are decades old. Code changes and accessibility requirements can also push a building to modernize. For elevator contractors, buildings showing these signs are the strongest modernization prospects to call.",
    links: [{ href: "/industries/elevator", label: "Simpl for elevator companies" }],
  },
  {
    id: "elevator-contract-types",
    group: "by-trade",
    q: "What is the difference between a full maintenance and an oil and grease elevator contract?",
    a: "A full maintenance contract covers routine service plus most parts and repair labor for a fixed fee, while an oil and grease contract covers only routine lubrication, adjustment and examination, with repairs billed separately. A parts, oil and grease contract sits between them by adding covered parts. Owners comparing bids should check exactly which components each contract leaves out.",
  },
  {
    id: "fire-inspection-frequency",
    group: "by-trade",
    q: "How often do commercial fire alarm and sprinkler systems need inspection?",
    a: "Commercial fire alarm and sprinkler systems need regular inspection, testing and maintenance on the schedules set by the codes your state or city adopts, mainly NFPA 72 for alarms and NFPA 25 for sprinklers. Tasks range from frequent visual checks to full annual tests, and the local fire marshal can add requirements. Missed or failed inspections are a common reason owners change providers.",
  },
  {
    id: "fire-protection-new-accounts",
    group: "by-trade",
    q: "How do fire protection companies find new inspection accounts?",
    a: "Fire protection companies find new inspection accounts by tracking buildings with failed or overdue inspections, new construction nearing its certificate of occupancy, and properties that just changed owners or managers. Each of those moments makes an owner look again at who services the fire systems. Calling with the specific building and date in hand works far better than a general offer.",
  },
  {
    id: "low-voltage-projects",
    group: "by-trade",
    q: "How do low-voltage and structured cabling contractors find commercial projects?",
    a: "Low-voltage contractors find projects by watching tenant improvements, renovations and new construction, because cabling, access control and cameras are bought during those jobs. Schools and libraries also fund network upgrades through the federal E-Rate program, which requires them to post requests for bids. Reaching the general contractor or IT director before the low-voltage package is awarded is what wins the work.",
  },
  {
    id: "hvac-maintenance-contracts",
    group: "by-trade",
    q: "How do HVAC companies get commercial maintenance contracts?",
    a: "HVAC companies win commercial maintenance contracts by reaching property and facilities managers before the current agreement renews, with a clear plan for the equipment in that building. Aging rooftop units, recent ownership changes and energy upgrade requirements are common reasons an owner reviews providers. A strong first visit with a written equipment condition report often leads to repair and replacement work.",
  },
  {
    id: "commercial-roofing-leads",
    group: "by-trade",
    q: "How do commercial roofing contractors find leads?",
    a: "Commercial roofing contractors find leads by tracking buildings hit by major storms, roofs near the end of their service life, re-roof permits and property sales, since new owners often inspect and budget for roofs. Property managers with many buildings are worth more than one-off owners. A free roof condition report with photos is a common way to earn the first visit.",
  },
  {
    id: "concrete-scanning-work",
    group: "by-trade",
    q: "How do concrete scanning and GPR companies get more work?",
    a: "Concrete scanning and ground penetrating radar companies get more work by becoming known to the trades that cut, core and drill: general contractors, electricians, plumbers and mechanical contractors on renovation projects. Renovation and tenant improvement permits show where that cutting is about to happen. Fast turnaround and clear marked-up reports bring repeat calls from the same contractors.",
  },
  {
    id: "sell-to-senior-living",
    group: "by-trade",
    q: "How do suppliers sell to senior living communities?",
    a: "Suppliers sell to senior living by reaching the executive director at single communities and the regional or corporate team at multi-site operators, where purchasing is often decided centrally. Inspection results, ownership changes and new communities opening are common reasons a community reviews its vendors. Showing that you understand resident safety and state rules usually matters more than price.",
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
