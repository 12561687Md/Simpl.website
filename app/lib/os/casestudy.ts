/**
 * THE NOOVIS STORY. The one client Matt allows to be named in public
 * (2026-12-01). Every claim below comes from Simpl's own project files, and
 * the source is noted beside it (paths are in the private Simpl.master repo).
 *
 * WHAT IS DELIBERATELY NOT HERE:
 *  - Noovis' fees or anything about pricing.
 *  - Any account, prospect, building, contact or customer of Noovis.
 *  - Any quote from a Noovis person. Verbatim lines exist in call notes, but
 *    they came from private recordings and emails, so none is published until
 *    Matt has Noovis' okay.
 *  - Any sales or revenue result. None is documented, and no day-0 baseline
 *    was captured (docs/STATUS.md:24), so there is no before-and-after claim.
 *  - Counts that are Noovis-internal (how many accounts they are working).
 *
 * The numbers shown are counts of PUBLIC records the system holds, or checks
 * we ran on it. They describe the system, not Noovis' business.
 */

export const STORY = {
  client: "Noovis",
  /** clients/noovis/BRIEF.md:4-6 */
  who: "A network infrastructure and smart-building technology integrator based in Hanover, Maryland.",
  /** clients/noovis/BRIEF.md:14-17 and NOOVIS_PLAYBOOK.md:27-28 */
  sells: "Fiber and GPON networks, structured cabling and low-voltage work, physical security and surveillance, Wi-Fi, access control, networked building systems, and the operations team that runs them after handover.",
  /** clients/noovis/outbound/ARCHITECTURE.md:182 */
  territory: "Maryland, Delaware and DC first, with Virginia, Pennsylvania and West Virginia as the second ring.",
  /** clients/noovis/BRIEF.md:37 */
  howTheySell: "Through relationships, referrals and public bids, on sales cycles of six to eighteen months.",
  /** clients/noovis/BRIEF.md:70-72, docs/STATUS.md:24 */
  signed: "2026-08-20",
  signedLabel: "August 2026",
  /** clients/noovis/CALL_OVERVIEW.md:157, outbound/WHATS_NEW.md:11-15 */
  where: "A private portal under Noovis' own brand, on its own address.",
  /** clients/noovis/CALL_2026-10-20_ERIC.md:14 and RELEASE_NEXT.md release log */
  cadence: "A release every week, with plain notes on what changed.",
  updated: "2026-12-07",
} as const;

/** The case study's headline, shared by /success-stories and the homepage schema. */
export const STORY_HEADLINE = "How Noovis, a Maryland network integrator, works a six-state market with a private Simpl system";

/**
 * The short homepage story (Matt approved naming Noovis on the homepage,
 * 2026-12-07). Each line carries its source.
 */
export const STORY_HOME = {
  /** BRIEF.md:4-6, 14-17 */
  who: "Noovis is a fiber, network and low-voltage integrator based in Hanover, Maryland.",
  /** BRIEF.md:70-72; CALL_OVERVIEW.md:157; ARCHITECTURE.md:182 */
  uses: "Since August 2026 their team has used a private Simpl portal, under their own brand, to decide which buildings and practices to call next across a six-state market.",
  /** NOOVIS_PLAYBOOK.md:65-74 (sources), :96 (a federal inspection citation); RELEASE_NEXT.md row 129 (CMS citations on the call list); OUTAGES_SOURCES.md:38 (buildings and practices kept as separate lists) */
  from: "It is built from public records: federal inspection citations, state licensing, permits from ten county offices, property sales and more.",
  /** CALL_SHEET.md:185; CALL_ERIC_2026-11-18.md:56 */
  linked: "Every finding opens the record it came from, so a rep can check it before the call.",
} as const;

/** Counts of public records in the system, and checks we ran. Each with its source. */
export const STORY_FACTS = [
  { value: "5,045", label: "organizations found across six states", src: "NOOVIS_PLAYBOOK.md:61" },
  { value: "55,000+", label: "commercial and electrical permits tracked", src: "NOOVIS_PLAYBOOK.md:71" },
  { value: "17,509", label: "scored accounts re-checked, line by line, against the record behind each score", src: "RELEASE_2026-10-16.md:34" },
  { value: "352", label: "facts on the top 50 accounts re-checked against live government records, with zero mismatches", src: "outbound/DEMO_2026-10-09.md:41-42" },
] as const;

/** The public sources the system reads. NOOVIS_PLAYBOOK.md:65-74. */
export const STORY_SOURCES = [
  "CMS federal facility data for certified nursing and senior care facilities",
  "HUD multifamily records for apartment and senior housing properties",
  "Maryland state licensing records for assisted living",
  "The Maryland property assessment roll, including every recorded sale",
  "Commercial and electrical permits from ten county permit offices",
  "The Baltimore Metropolitan Council permit system",
  "Google business listings and public reviews",
  "Each company's own website",
] as const;

/**
 * What the team uses today. CALL_ERIC_2026-11-18.md section 3 "Live for your
 * team now" (lines 45-86) and section 4 "Turned on today" (lines 88-103).
 */
export const STORY_LIVE = [
  { title: "A call list with a reason on every row", text: "Every account carries a dated reason to call and a link to the record behind it, so a rep opens with a fact, not a pitch." },
  { title: "An account page built for the call", text: "One card on top and tabs for why to call, the proof, reviews, the building and its systems, the people, and the history." },
  { title: "Call prep on one page", text: "Who decides, how to open, questions to ask, likely objections and the next move, printable as a one-page Word brief." },
  { title: "Calls and follow-ups logged in one tap", text: "After a call, the rep logs how it went and the next follow-up date. Every call shows in the account's history." },
  { title: "A building report for meetings", text: "One page on a building, saved as a PDF: permits, contracts, phone lines, elevators, outages and who runs it." },
  { title: "Timing", text: "Contracts ending, phone lines on a carrier's retirement notice, budget season and the next federal inspection, each with its record." },
  { title: "One map with layers", text: "Permits, contracts, outages, phone lines and public complaints on one map of the six-state market, for planning a day of visits." },
  { title: "Reviews on the account", text: "What guests and residents say in public about Wi-Fi, TV, security and elevators, quoted and linked, from Google and Tripadvisor." },
] as const;

/** Built, not live yet (said plainly). CALL_ERIC_2026-11-18.md:79,170; CRM_RUNBOOK.md:23-26. */
export const STORY_NOT_YET = [
  "Copying calls into the company's CRM automatically is built and still in preview on our side.",
  "An answered support line that turns calls into numbered tickets has been built and tested, and is not yet live for Noovis' customers.",
] as const;

/** How the work runs week to week. RELEASE_2026-10-16.md:9-15 shows one request round answered. */
export const STORY_HOW = [
  { title: "Requests become releases", text: "When the team asks for something, it goes into the next weekly release. In one October round the team asked for five changes to the app and its printouts, and all five shipped in the October 16 release: among them, the app opens on the dashboard, the call list folds closed until it is wanted, and printed briefs lead with the summary." },
  { title: "Their brand, not ours", text: "Printed account briefs carry Noovis' logo, colors and section order, copied from a page the team marked up themselves." },
  { title: "Nothing to take on faith", text: "The full scoring guide downloads as a Word file from inside the system: every source, how often it is read, and how a score is built." },
] as const;
