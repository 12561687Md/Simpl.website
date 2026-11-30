import { clientName } from "./site";
import { INSPECTION_FACTS, MD_BUDGET_TOTAL, MD_ELEVATOR_PAGE, RECORDS_CHECKED, usdShort } from "./records";

/**
 * FIVE SAMPLE STORIES. THESE ARE NOT CLIENT RESULTS.
 *
 * Each one is a sample scope with illustrative numbers: what we would build for
 * a company of this kind, how long it takes, and how we would measure it. The
 * page prints "Sample scope, illustrative numbers" on every story and prints
 * the assumptions under every modeled figure. Nothing here is a testimonial,
 * and there is no quote from any real person.
 *
 * Company names are not in this file. The repository is public. A name only
 * appears on localhost, read from .env.local, when the switch in site.ts is on.
 * Public use of any name needs that company's written okay.
 *
 * Where a real, checkable fact exists it is marked `real: true` and carries its
 * source.
 *
 * SERVER ONLY. Do not import this file from a "use client" component.
 */

export interface StoryFact {
  text: string;
  /** True when this is a checkable fact, not part of the sample. */
  real?: boolean;
  sourceLabel?: string;
  sourceUrl?: string;
}

export interface Story {
  /** Neutral id. Also the key for the name switch and the page anchor. */
  id: string;
  /** Shown when names are off, and under the name when they are on. */
  descriptor: string;
  /** Plain status line: client or not. */
  status: string;
  /**
   * What the scope is built from. NOT a package name: these five companies are
   * not on the same plan. Two have their own long-standing terms and one is a
   * smaller custom job, so nothing here should read as "they all bought X".
   */
  offer: string;
  problem: string;
  installed: string[];
  timeline: string[];
  result: string;
  assumptions: string;
  facts?: StoryFact[];
  /** Short versions for the homepage card. */
  cardLine: string;
  cardAssumption: string;
}

export const STORIES: Story[] = [
  {
    id: "it-integrator",
    descriptor: "A managed IT and network integrator in Maryland",
    status: "A paying Simpl client. The scope below is a sample, and the numbers are modeled.",
    offer: "The sales dashboard plus a front-desk workflow, on this company's own terms",
    problem: "Reps worked from memory and old lists. After-hours trouble calls reached whoever picked up.",
    installed: [
      "A call list of senior living, healthcare and multifamily buildings with a public reason to need network work.",
      "An account brief for each one, with the record behind every reason.",
      "A push into the CRM the team already uses.",
      "A support line that turns every call into a numbered ticket.",
    ],
    timeline: [
      "Week 1: territory researched and the call list live.",
      "Weeks 2 to 4: accounts and notes pushing into the CRM.",
      "Week 6: the support line answering on the first properties.",
    ],
    result: "600 accounts worked a month, about 18 conversations with a decision maker, and about 40 after-hours calls a month that become tickets instead of voicemails.",
    assumptions: "3 reps, 10 new accounts each per working day, 20 working days, 3% reach a decision maker. Support line: 2 calls per night on weekdays. These are planning inputs, not measured results.",
    facts: [
      { text: "This company is a paying Simpl client with a private dashboard, live since 2026.", real: true },
    ],
    cardLine: "600 accounts worked a month, each with a public reason to call.",
    cardAssumption: "Modeled on 3 reps and 10 new accounts each per working day.",
  },
  {
    id: "senior-living-tech",
    descriptor: "A senior living technology provider",
    status: "Not a client. Sample scope only.",
    offer: "The sales dashboard, built for one trade nationwide",
    problem: "Thousands of communities nationwide, a small team, and no way to know which operator is ready this quarter.",
    installed: [
      "A nationwide list of communities with a reason to replace or add life-safety and engagement technology: a new owner, new construction, aging systems, public findings.",
      "Every community grouped under the operator that runs it.",
    ],
    timeline: [
      "Weeks 1 to 3: the data product built for the trade.",
      "Week 4: the team tour.",
    ],
    result: "One conversation opens a portfolio, not a building. Ten operator conversations a month reach 120 communities.",
    assumptions: "The average operator on the list runs 12 communities. Ten operator conversations a month is a planning input, not a forecast.",
    cardLine: "One conversation opens a portfolio, not a building.",
    cardAssumption: "Modeled on operators that run 12 communities each.",
  },
  {
    id: "elevator",
    descriptor: "An independent elevator service and modernization company in the Mid-Atlantic",
    status: "Not a paying client. Sample scope only.",
    offer: "The sales dashboard, for one territory",
    problem: "Modernization reps hear about a failing building after another company has the contract.",
    installed: [
      "Every building in the territory ranked by readiness: failed inspections, lapsed certificates, new owners, contracts ending, funded public projects.",
      "The manager's other buildings, on the same screen.",
      "An export in the format their service software imports.",
    ],
    timeline: [
      "Week 1: live, because the Maryland data product already exists.",
      "Weeks 2 to 3: the import format matched to a sample file.",
    ],
    result: "One extra modernization win a quarter, worth $100,000 to $300,000.",
    assumptions: "A two-car building at an estimated $50,000 to $150,000 per car. That is an industry range, not a quote. One win a quarter is a planning figure, not a forecast.",
    facts: [
      {
        text: `Maryland publishes every registered elevator. In Montgomery County, ${INSPECTION_FACTS.montgomery[1].value} elevators failed their newest inspection and have not passed since (${INSPECTION_FACTS.window.replace("Inspections from", "inspections from")}).`,
        real: true,
        sourceLabel: "Maryland Department of Labor inspection records and the state's public elevator list",
        sourceUrl: MD_ELEVATOR_PAGE,
      },
      {
        text: `The state's FY2027 capital budget funds ${usdShort(MD_BUDGET_TOTAL)} across 8 elevator projects. Checked ${RECORDS_CHECKED}.`,
        real: true,
        sourceLabel: "Maryland FY2027 Capital Budget as Enacted",
        sourceUrl: "https://dbm.maryland.gov/budget/Documents/Capital%20Budget/FY%202027%20Documents/FY2027-Capital-Budget-as-Enacted.pdf",
      },
    ],
    cardLine: "Every building in the territory, ranked by how ready it is to buy.",
    cardAssumption: "Built on Maryland's public elevator records.",
  },
  {
    id: "concrete-scanning",
    descriptor: "A concrete scanning and utility locating company in Maryland",
    status: "Not a client. Sample scope only.",
    offer: "One custom workflow, a smaller job than a full package",
    problem: "Every scan job ends with someone cropping photos, pairing each scan to its picture and writing the report by hand.",
    installed: [
      "The tech uploads the day's photos, scans and notes.",
      "A numbered report on company letterhead comes back as Word and PDF, each location paired, anything unsure flagged.",
      "A person reads, edits and sends it.",
    ],
    timeline: [
      "Week 1: tuned on one finished job.",
      "Week 2: in daily use.",
    ],
    result: "About 9 hours a week back.",
    assumptions: "8 reports a week, 1.5 hours each by hand, 20 minutes each to review. 8 x 1.5 = 12 hours, less 8 x 20 minutes = 2.7 hours. Example inputs, not the company's own numbers.",
    cardLine: "About 9 hours a week back from report writing.",
    cardAssumption: "Modeled on 8 reports a week at 1.5 hours each by hand.",
  },
  {
    id: "partner-network",
    descriptor: "Four companies that sell to the same buildings",
    status: "Fully hypothetical. The partner network is not built yet.",
    offer: "The partner network, switched on at four companies",
    problem: "One new building is four separate sales, and each company finds out on its own, usually late.",
    installed: [
      "The record: an operator files plans for a new 140-unit senior living community.",
      "Concrete scanning sees it at permit, before coring and anchoring start.",
      "The elevator company sees it at structure, for the install bid and the service contract after.",
      "The network integrator sees it at fit-out, for cabling, Wi-Fi and access control.",
      "The life-safety vendor sees it before opening, for the platform inside.",
    ],
    timeline: [
      "Each company gets the record at its own stage of the project, not all at once.",
    ],
    result: "One piece of research, four qualified conversations, each timed to its stage.",
    assumptions: "Every company has opted in. Each company's own accounts and notes stay private. Only public records and referrals a company approves are shared.",
    cardLine: "One piece of research, four conversations, each timed to its stage.",
    cardAssumption: "Hypothetical. Every company opts in, and nothing private is shared.",
  },
];

/** The line a story is headed with: the name on localhost, the descriptor everywhere else. */
export function storyWho(story: Story): { title: string; sub: string | null } {
  const name = clientName(story.id);
  return name ? { title: name, sub: story.descriptor } : { title: story.descriptor, sub: null };
}
