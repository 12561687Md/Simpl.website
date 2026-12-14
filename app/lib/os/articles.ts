import { B2B_ARTICLES_1 } from "./articles-b2b-1";
import { B2B_ARTICLES_2 } from "./articles-b2b-2";
import { B2B_ARTICLES_3 } from "./articles-b2b-3";
import { INSPECTION_FACTS, MD_BUDGET_TOTAL, MD_ELEVATOR_PAGE, RECORDS_CHECKED, usd } from "./records";

/**
 * Resources for the three-offer site: articles for owners of B2B service
 * companies. Four are written. Four are announced as "in the works" and have no
 * page yet, so there is no thin placeholder URL to index.
 *
 * Content rules, same as the older blog:
 *  - No fabricated statistics. Every number here is in records.ts with its
 *    source and the date it was checked.
 *  - No invented client results and no client names.
 *  - Say what a record does NOT show. A failed inspection is a finding on a
 *    date; it is not a claim about safety, cause, or who services the unit.
 *  - No prices.
 */

export interface ArticleBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  updated: string; // ISO date
  readMinutes: number;
  keyFacts: string[];
  blocks: ArticleBlock[];
  sources: { label: string; href: string }[];
  cta: "audit" | "demo";
  /** Optional questions and answers shown at the end, with FAQPage schema (2026-12-07). */
  faq?: { q: string; a: string }[];
}

export interface ComingArticle {
  title: string;
  angle: string;
}

const BUDGET_URL = "https://dbm.maryland.gov/budget/Documents/Capital%20Budget/FY%202027%20Documents/FY2027-Capital-Budget-as-Enacted.pdf";
const MOCO_URL = "https://assets.montgomerycountymd.gov/files/2026-06/FY27-APPR-CIP-P509923.pdf";
const USA_URL = "https://www.usaspending.gov/award/CONT_AWD_W9127826FA231_9700_W9127826DA026_9700";

const M = INSPECTION_FACTS.montgomery;

const FIRST_ARTICLES: Article[] = [
  {
    slug: "public-records-that-show-a-building-is-about-to-buy",
    title: "The public records that tell you a building is about to buy",
    description: "Five kinds of public record show a building's need before a bid request does, with real Maryland examples and the source behind each.",
    updated: "2026-11-30",
    readMinutes: 5,
    cta: "demo",
    keyFacts: [
      "A building's need for your service usually reaches a public record before it reaches a bid request.",
      "Five kinds of record do most of the work: inspections, budgets and capital plans, contracts, property sales, and permits.",
      `Maryland's enacted FY2027 capital budget names 8 elevator projects, ${usd(MD_BUDGET_TOTAL)} in total.`,
    ],
    blocks: [
      {
        paragraphs: [
          "Most sales teams in building services work from a list of buildings. A list is a phone book. It tells you who exists. It does not tell you who needs you this month.",
          "A reason is different. A reason is one dated fact about one building: it failed an inspection in July, the state funded its project this fiscal year, its owner changed in March. A rep with a reason has something true to say in the first ten seconds of a call.",
          "Those reasons are sitting in public records. Here are the five kinds worth reading, with real examples.",
        ],
      },
      {
        heading: "1. Inspections",
        paragraphs: [
          "Many states inspect the equipment you service and keep the results. A failed inspection that has not been followed by a pass is a specific, dated problem. It is also a fact the building's manager already knows about.",
          `Maryland publishes its active elevator list by county. In Montgomery County, ${M[1].value} elevators ${M[1].label}. That count comes from the state's own inspection records for ${INSPECTION_FACTS.window.replace("Inspections from ", "")}.`,
        ],
      },
      {
        heading: "2. Budgets and capital plans",
        paragraphs: [
          "When a government sets money aside for a project, it prints the building, the amount and the year. That is a funded need with a date on it.",
          `Maryland's enacted FY2027 capital budget names 8 elevator projects, ${usd(MD_BUDGET_TOTAL)} in total. Four of them are elevator modernizations in state buildings: $5.7 million, $5.5 million, $3.5 million and $2 million, or $16.7 million together. Montgomery County's approved capital plan sets aside $11.8 million across fiscal years 2027 to 2032 to modernize elevators in its own buildings.`,
        ],
      },
      {
        heading: "3. Contracts",
        paragraphs: [
          "A signed public contract tells you what a job was worth, who bought it, and when the work ends. Federal awards are published with the dollars to the cent.",
          "One example: on July 30, 2026 the Army signed a contract for $8,477,414.05 to modernize elevators 1 through 12 in a single building at Fort Detrick. That is not an open bid. It is a price for a kind of work, in public.",
        ],
      },
      {
        heading: "4. Property sales",
        paragraphs: [
          "A sale is recorded with the county. A new owner tends to take a fresh look at the service contracts that came with the building. The date of the sale is on the record, and often the age of the building is too.",
        ],
      },
      {
        heading: "5. Permits and filed plans",
        paragraphs: [
          "New construction is a string of purchases in a known order: site work, structure, fit-out, opening. A filed plan tells you the size of the project and roughly where it is in that order, which tells you whose turn it is to call.",
        ],
      },
      {
        heading: "What makes a record usable",
        list: [
          "It is dated. You can say when.",
          "It names one place. Not a region, a building.",
          "You can open it. If a rep cannot show the record, the rep should not make the call on it.",
        ],
      },
      {
        heading: "Where this goes wrong",
        paragraphs: [
          "Three ways, in our experience. Matching a company to a record by name alone, which attaches the wrong company to a building. Showing an estimate as if it were a fact. And reading the record once, then selling from it for a year after it stopped being true.",
          "The fix for all three is the same: keep the link to the record on every line, and read the records again on a schedule.",
        ],
      },
    ],
    sources: [
      { label: "Maryland FY2027 Capital Budget as Enacted", href: BUDGET_URL },
      { label: "Montgomery County FY27 Approved CIP, Elevator Modernization (P509923)", href: MOCO_URL },
      { label: "USAspending.gov, award W9127826FA231", href: USA_URL },
      { label: "Maryland Department of Labor, active elevator units by county", href: MD_ELEVATOR_PAGE },
    ],
  },
  {
    slug: "624-failed-elevators-montgomery-county",
    title: "624 failed elevators in one county: what the state's own list shows",
    description: "What Maryland's inspection records show for Montgomery County elevators, how the count was made, and what it does not say.",
    updated: "2026-11-30",
    readMinutes: 4,
    cta: "demo",
    keyFacts: [
      `${M[0].value} passenger and freight ${M[0].label}.`,
      `${M[1].value} of them ${M[1].label}.`,
      `Those ${M[1].value} elevators sit in ${M[2].value} properties. ${M[3].value} ${M[3].label}.`,
      "Montgomery County's approved capital plan sets aside $11.8 million across fiscal years 2027 to 2032 to modernize elevators in its own buildings.",
    ],
    blocks: [
      {
        paragraphs: [
          "Maryland registers every elevator in the state and inspects them. We read the state's records for one county and counted. This is what they show, how we counted, and what the count does not tell you.",
        ],
      },
      {
        heading: "The numbers",
        list: [
          `${M[0].value} passenger and freight elevators are on the state's active list in Montgomery County, as of November 17, 2026.`,
          `${M[1].value} of them failed their newest inspection and have not passed since.`,
          `Those elevators sit in ${M[2].value} properties. A property is one street address, so a campus counts once.`,
          `${M[3].value} of the ${M[1].value} failed on two or more separate days this year.`,
        ],
      },
      {
        heading: "How we counted",
        paragraphs: [
          "Two files, both from the Maryland Department of Labor. The first is every elevator inspection the state recorded from January 2 to November 18, 2026, which the Department provided in answer to a public records request on November 19, 2026. The second is the state's list of active elevator units.",
          "For each elevator we took its newest inspection day. If that day held a fail and no pass was recorded that day or later, we counted it. Construction, alteration and removal inspections are left out, and so are escalators. Then twelve of the rows were opened at random and each one was checked against the state's public county list.",
        ],
      },
      {
        heading: "What the count does not say",
        list: [
          "It does not say why an elevator failed. The record holds a result, not a diagnosis.",
          "It does not say an elevator is unsafe or out of service. A failed inspection is a finding by an inspector on a date.",
          "It does not say the problem is still there. A repair can be finished and waiting on a re-inspection.",
          "It does not say which company services the elevator.",
        ],
      },
      {
        heading: "Why a service company should care",
        paragraphs: [
          "Because each of these is a building with a dated, specific reason to talk to an elevator company, and the building's manager already knows about it. That is a different call from working down a list of every tall building in the county.",
          "The county is spending on its own buildings too. Its approved capital plan sets aside $11.8 million across fiscal years 2027 to 2032 to modernize elevators in county facilities.",
        ],
      },
      {
        heading: "Check it yourself",
        paragraphs: [
          "The state's list of active elevator units, by county, is public and linked below. The inspection results are public records too, and anyone can ask the Department for them.",
          `Every figure in this article was re-counted and checked on ${RECORDS_CHECKED}.`,
        ],
      },
    ],
    sources: [
      { label: "Maryland Department of Labor, active elevator units by county", href: MD_ELEVATOR_PAGE },
      { label: "Montgomery County FY27 Approved CIP, Elevator Modernization (P509923)", href: MOCO_URL },
    ],
  },
  {
    slug: "your-reps-need-a-reason-to-call",
    title: "Your reps don't need more leads. They need a reason to call.",
    description: "Why a short call list with a reason on every line beats a long lead list, and what a usable reason looks like.",
    updated: "2026-12-14",
    readMinutes: 3,
    cta: "audit",
    keyFacts: [
      "A lead list answers who. A call list answers who, why now, and who to ask for.",
      "A usable reason is dated, names one place, and can be checked.",
      "A shorter list your reps trust gets worked. A longer one they do not trust gets skipped.",
    ],
    blocks: [
      {
        paragraphs: [
          "Ask a sales rep in a building-services company what they did before nine this morning. A common answer is that they decided who to call. They scrolled a CRM, remembered an account, checked an old spreadsheet, drove past a building.",
          "That decision is work, and it is the work most lead lists leave undone. A list of a thousand companies answers one question: who exists. The rep still has to answer the harder ones.",
        ],
      },
      {
        heading: "Three questions before every call",
        list: [
          "Why this account? Something about it has to make it worth the call over the next one down.",
          "Why now? A reason with a date is a reason to call today instead of next quarter.",
          "Who do I ask for? The front desk will not help a caller who does not know.",
        ],
        ordered: true,
      },
      {
        heading: "What a reason looks like",
        paragraphs: [
          "\"Their elevator failed inspection in July and has not passed since.\" \"The building sold in March.\" \"The modernization is funded for this fiscal year.\" \"Their service contract ends in 120 days.\"",
          "Each of those is one dated fact about one place. Each one can be checked. A rep who has it does not need a script, because the first sentence of the call is true and specific.",
        ],
      },
      {
        heading: "Why shorter is better",
        paragraphs: [
          "A list a rep trusts gets worked from top to bottom. A list a rep has been burned by gets skimmed for names they already know. One wrong line, a contact who left two years ago, a building that is not theirs, costs you the rest of the list.",
          "So the test for a call list is not how long it is. It is whether every line survives being checked.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Ask your team how they decide who to call each morning. If the answer is memory, an old list, or waiting for the phone, that is the first thing to fix, and it is the first question in our audit.",
        ],
      },
    ],
    sources: [],
  },
  {
    slug: "15-questions-that-show-where-your-week-goes",
    title: "15 questions that show where your company's week goes",
    description: "The fifteen questions we ask every B2B service company on the first call, published in full, and how to use them on your own team.",
    updated: "2026-11-30",
    readMinutes: 4,
    cta: "audit",
    keyFacts: [
      "These are the same fifteen questions we ask every company. You can run them yourself.",
      "Ask the people who do the work, not only the people who manage it.",
      "Write down hours and counts. A number you guessed is still better than no number.",
    ],
    blocks: [
      {
        paragraphs: [
          "Before we build anything for a company, we ask the same fifteen questions. They are not clever. They work because they are about what people do all day, not about software.",
          "Here they are in full. Ask them of an owner, a rep, a dispatcher and a technician, and compare the answers.",
        ],
      },
      {
        heading: "The fifteen",
        ordered: true,
        list: [
          "Walk me through a normal day, start to finish.",
          "What repetitive task takes the biggest share of your day?",
          "What do you keep having to ask other people for?",
          "What do you copy by hand from one system into another?",
          "Which spreadsheets are you the keeper of?",
          "Which reports do you make daily, weekly or monthly?",
          "What happens when someone forgets a task?",
          "What do customers ask for over and over?",
          "What is hard to find?",
          "What waits on a manager's approval?",
          "What piles up when someone is on vacation?",
          "What software do you use today?",
          "Where do mistakes happen most?",
          "What would you get rid of for good?",
          "With two more hours a day, what would you do with them?",
        ],
      },
      {
        heading: "How to use them",
        list: [
          "Get a number wherever you can. How many reports a week? How long does each take? Multiply it out.",
          "Listen for the same answer from two people. A task that a rep and an office manager both name is your first candidate.",
          "Notice what nobody owns. Question 7 and question 11 usually find it.",
          "Do not start with the software. Question 12 is twelfth on purpose.",
        ],
      },
      {
        heading: "What to do with the answers",
        paragraphs: [
          "Rank what you found by two things: how many hours it takes, and what it costs you when it goes wrong. Fix one. A company that tries to fix six at once usually finishes none.",
          "Our online audit asks six of these and multiplies out your own numbers on the spot. The other nine come on the call.",
        ],
      },
    ],
    sources: [],
  },
];

/** Every article written: the first four, then the round 4 trade guides (2026-12-07). */
export const ALL_ARTICLES: Article[] = [...FIRST_ARTICLES, ...B2B_ARTICLES_1, ...B2B_ARTICLES_2, ...B2B_ARTICLES_3];

/**
 * PULLED 2026-12-14 (Matt's hard rule: public content never says how we get
 * our information; sources come out only once someone works with us). These
 * articles' whole premise is a data source, so they are off the site: no page,
 * no listing, no sitemap entry, and each old URL 301s to /blog (next.config.ts).
 * The text stays here so they can be reworked around what our team delivers.
 */
export const PULLED_SLUGS = [
  "public-records-that-show-a-building-is-about-to-buy",
  "624-failed-elevators-montgomery-county",
  "elevator-modernization-leads-from-public-records",
  "fire-alarm-sprinkler-inspection-records-sales-signals",
  "senior-living-supplier-sales-cms-care-compare",
  "low-voltage-structured-cabling-leads-from-permits",
  "e-rate-form-470-leads-network-integrators",
  "usaspending-sam-gov-federal-contracts-building-services",
  "capital-budgets-cip-leads-building-services",
  "gpr-concrete-scanning-leads-permits-filed-plans",
  "public-records-call-list-vs-bought-lead-list",
] as const;

const PULLED = new Set<string>(PULLED_SLUGS);

/** Every article the site renders, lists and sitemaps. */
export const ARTICLES: Article[] = ALL_ARTICLES.filter((a) => !PULLED.has(a.slug));

export const COMING: ComingArticle[] = [
  { title: "How elevator modernization deals are really won", angle: "The sales cycle: who decides, and when the window opens." },
  { title: "The report that eats your evenings: field paperwork in 20 minutes", angle: "The field-report workflow for scanning, inspection and service crews." },
  { title: "After hours is when your customers decide if you're any good", angle: "The front desk, tickets, and on-call." },
  { title: "One new senior living community, four contracts", angle: "How one new building becomes four timed conversations." },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/* ── Photo, offer and related reading for each article (2026-12-01) ───── */

import type { ImgKey } from "./images";

export const ARTICLE_META: Record<string, { image: ImgKey; offer: "growth" | "operations"; related: string[] }> = {
  "public-records-that-show-a-building-is-about-to-buy": { image: "recordsFileCabinet", offer: "growth", related: ["624-failed-elevators-montgomery-county", "your-reps-need-a-reason-to-call"] },
  "624-failed-elevators-montgomery-county": { image: "elevShaftRig", offer: "growth", related: ["public-records-that-show-a-building-is-about-to-buy", "your-reps-need-a-reason-to-call"] },
  "your-reps-need-a-reason-to-call": { image: "hvacRoofWorker", offer: "growth", related: ["what-a-market-intelligence-partner-does", "15-questions-that-show-where-your-week-goes"] },
  "15-questions-that-show-where-your-week-goes": { image: "fireStandpipe", offer: "operations", related: ["your-reps-need-a-reason-to-call", "service-contract-renewal-calendar"] },
  "elevator-modernization-leads-from-public-records": { image: "elevMachine", offer: "growth", related: ["elevator-inspection-certificate-expiry-sales-signal", "capital-budgets-cip-leads-building-services"] },
  "elevator-inspection-certificate-expiry-sales-signal": { image: "elevSheaves", offer: "growth", related: ["copper-pots-line-retirement-sales-reason", "what-a-market-intelligence-partner-does"] },
  "fire-alarm-sprinkler-inspection-records-sales-signals": { image: "tradeFire", offer: "growth", related: ["nfpa-72-nfpa-25-inspection-cycles-fire-contractors", "property-owner-portfolios-account-expansion"] },
  "nfpa-72-nfpa-25-inspection-cycles-fire-contractors": { image: "tradeLifeSafety", offer: "operations", related: ["service-contract-renewal-calendar", "property-owner-portfolios-account-expansion"] },
  "senior-living-supplier-sales-cms-care-compare": { image: "seniorResidence", offer: "growth", related: ["property-owner-portfolios-account-expansion", "what-a-market-intelligence-partner-does"] },
  "property-owner-portfolios-account-expansion": { image: "heroFacade", offer: "growth", related: ["what-a-market-intelligence-partner-does", "your-reps-need-a-reason-to-call"] },
  "low-voltage-structured-cabling-leads-from-permits": { image: "tradeNetwork", offer: "growth", related: ["e-rate-form-470-leads-network-integrators", "copper-pots-line-retirement-sales-reason"] },
  "e-rate-form-470-leads-network-integrators": { image: "patchBlue", offer: "growth", related: ["low-voltage-structured-cabling-leads-from-permits", "copper-pots-line-retirement-sales-reason"] },
  "copper-pots-line-retirement-sales-reason": { image: "telephonePole", offer: "growth", related: ["elevator-inspection-certificate-expiry-sales-signal", "nfpa-72-nfpa-25-inspection-cycles-fire-contractors"] },
  "usaspending-sam-gov-federal-contracts-building-services": { image: "govColumns", offer: "growth", related: ["capital-budgets-cip-leads-building-services", "elevator-modernization-leads-from-public-records"] },
  "capital-budgets-cip-leads-building-services": { image: "cityHall", offer: "growth", related: ["usaspending-sam-gov-federal-contracts-building-services", "public-records-that-show-a-building-is-about-to-buy"] },
  "gpr-concrete-scanning-leads-permits-filed-plans": { image: "tradeConcretePour", offer: "growth", related: ["low-voltage-structured-cabling-leads-from-permits", "public-records-call-list-vs-bought-lead-list"] },
  "service-contract-renewal-calendar": { image: "boilerValves", offer: "operations", related: ["nfpa-72-nfpa-25-inspection-cycles-fire-contractors", "15-questions-that-show-where-your-week-goes"] },
  "answer-engines-geo-aeo-building-service-companies": { image: "towersUp", offer: "growth", related: ["local-seo-commercial-building-service-companies", "what-a-market-intelligence-partner-does"] },
  "local-seo-commercial-building-service-companies": { image: "mainStreet", offer: "growth", related: ["answer-engines-geo-aeo-building-service-companies", "what-a-market-intelligence-partner-does"] },
  "public-records-call-list-vs-bought-lead-list": { image: "buildCrew", offer: "growth", related: ["your-reps-need-a-reason-to-call", "what-a-market-intelligence-partner-does"] },
  "what-a-market-intelligence-partner-does": { image: "siteFormwork", offer: "growth", related: ["your-reps-need-a-reason-to-call", "property-owner-portfolios-account-expansion"] },
};

export function articleMeta(slug: string) {
  return ARTICLE_META[slug] ?? { image: "heroFacade" as ImgKey, offer: "growth" as const, related: [] };
}
