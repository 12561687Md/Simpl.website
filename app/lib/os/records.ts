/**
 * The public-record sample behind the hero panel, the Growth page and /demo.
 *
 * EVERY ROW HERE WAS OPENED AND CHECKED ON 2026-11-30:
 *
 *  - Maryland FY2027 Capital Budget as Enacted: downloaded live, the file is
 *    byte-identical to the copy read on 2026-11-28, and all eight elevator
 *    lines were read off the rendered pages (sum $18,587,410).
 *  - Montgomery County FY27 Approved CIP, project P509923: downloaded live,
 *    "Total 6 Years" reads 11,800 ($000s).
 *  - USAspending award W9127826FA231: re-read from the live API, obligation
 *    $8,477,414.05, signed 2026-07-30.
 *  - Inspection counts: recounted from the Maryland Department of Labor's own
 *    files (every 2026 inspection, Jan 2 to Nov 18, 2026, and the active unit
 *    list of Nov 17, 2026).
 *
 * Rules (docs/strategy/SIMPL_OS_FRAMEWORK.md section 14):
 *  - No line without a source. A row links to the page of the record itself.
 *  - No estimates shown as facts. No deal sizes here.
 *  - No named people, no private data, no contractor names.
 *  - Inspection results came through a public records request, so they have no
 *    per-building public link. They are shown as county totals only, never as a
 *    building list, and the source says exactly that.
 *
 * To refresh: re-open each source, update the row, and move AS_OF.
 */

export const RECORDS_CHECKED = "November 30, 2026";

const MD_BUDGET =
  "https://dbm.maryland.gov/budget/Documents/Capital%20Budget/FY%202027%20Documents/FY2027-Capital-Budget-as-Enacted.pdf";
const MOCO_CIP = "https://assets.montgomerycountymd.gov/files/2026-06/FY27-APPR-CIP-P509923.pdf";
const USASPENDING = "https://www.usaspending.gov/award/CONT_AWD_W9127826FA231_9700_W9127826DA026_9700";
export const MD_ELEVATOR_PAGE = "https://labor.maryland.gov/labor/safety/elevcounties.shtml";

export type ReasonKind = "funded" | "plan" | "award";

export const REASON_LABEL: Record<ReasonKind, string> = {
  funded: "Funded in the state budget",
  plan: "In the county capital plan",
  award: "Contract signed",
};

export interface PublicRecord {
  id: string;
  /** The building or project, as the record names it. */
  place: string;
  /** County as printed on the record. */
  county: string;
  kind: ReasonKind;
  /** The reason to call, in plain words. */
  reason: string;
  /** Exact dollars from the record. */
  amount: number;
  /** What the record is, for the source line. */
  sourceName: string;
  /** Where in the record. */
  sourceWhere: string;
  url: string;
  /** Anything a careful reader should know. */
  note?: string;
}

export const PUBLIC_RECORDS: PublicRecord[] = [
  {
    id: "house-of-delegates",
    place: "House of Delegates Building",
    county: "Baltimore County",
    kind: "funded",
    reason: "The state budget funds an elevator modernization here this fiscal year.",
    amount: 5700000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 24",
    url: `${MD_BUDGET}#page=24`,
    note: "The budget prints this line under Baltimore County.",
  },
  {
    id: "miller-senate",
    place: "Miller Senate Building",
    county: "Anne Arundel",
    kind: "funded",
    reason: "The state budget funds an elevator modernization here this fiscal year.",
    amount: 5500000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 24",
    url: `${MD_BUDGET}#page=24`,
  },
  {
    id: "revenue-admin",
    place: "Revenue Administration Building",
    county: "Anne Arundel",
    kind: "funded",
    reason: "The state budget funds an elevator modernization here this fiscal year.",
    amount: 3500000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 24",
    url: `${MD_BUDGET}#page=24`,
  },
  {
    id: "james-senate",
    place: "James Senate Building",
    county: "Anne Arundel",
    kind: "funded",
    reason: "The state budget funds an elevator modernization here this fiscal year.",
    amount: 2000000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 23",
    url: `${MD_BUDGET}#page=23`,
  },
  {
    id: "patuxent",
    place: "Patuxent Institution, Diagnostic Building Center",
    county: "Anne Arundel",
    kind: "funded",
    reason: "The state budget funds an elevator replacement here this fiscal year.",
    amount: 750000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 24",
    url: `${MD_BUDGET}#page=24`,
  },
  {
    id: "south-baltimore-health",
    place: "South Baltimore Health Center",
    county: "Baltimore City",
    kind: "funded",
    reason: "The state budget funds a new elevator here this fiscal year.",
    amount: 469000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 13",
    url: `${MD_BUDGET}#page=13`,
  },
  {
    id: "ub-campus",
    place: "University of Baltimore campus",
    county: "Baltimore City",
    kind: "funded",
    reason: "The state budget funds a phased renewal that includes the campus elevator.",
    amount: 468410,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 25",
    url: `${MD_BUDGET}#page=25`,
    note: "This line also covers mechanical, interior and structural work, not only the elevator.",
  },
  {
    id: "greenbelt",
    place: "Greenbelt Community Center",
    county: "Prince George's",
    kind: "funded",
    reason: "The state budget funds an elevator replacement here this fiscal year.",
    amount: 200000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted",
    sourceWhere: "page 39",
    url: `${MD_BUDGET}#page=39`,
  },
  {
    id: "montgomery-cip",
    place: "Montgomery County government buildings",
    county: "Montgomery",
    kind: "plan",
    reason: "The county's capital plan sets aside money to modernize its own elevators, fiscal years 2027 through 2032.",
    amount: 11800000,
    sourceName: "Montgomery County FY27 Approved Capital Improvements Program, project P509923",
    sourceWhere: "six-year total",
    url: MOCO_CIP,
  },
  {
    id: "fort-detrick",
    place: "Fort Detrick, Building 8100",
    county: "Frederick",
    kind: "award",
    reason: "The Army signed a contract on July 30, 2026 to modernize elevators 1 through 12 in this building.",
    amount: 8477414.05,
    sourceName: "USAspending.gov award W9127826FA231",
    sourceWhere: "award page",
    url: USASPENDING,
    note: "A signed contract is not an open bid. It shows what this kind of work is worth and who is buying it.",
  },
];

/** The one record the homepage hero stands on and the walk-through follows (2026-12-07). */
export const HERO_RECORD: PublicRecord = PUBLIC_RECORDS.find((r) => r.id === "miller-senate")!;

/**
 * Hero option B (2026-12-07): the same state budget, other trades. Read off the
 * rendered pages of the FY2027 Capital Budget as Enacted on 2026-12-07 (row and
 * amount checked against the page image, not only the extracted text). Kept
 * OUT of PUBLIC_RECORDS so the elevator totals above do not change.
 */
export interface HeroScene {
  id: string;
  /** The trade this subject stands for, shown above the card. */
  trade: string;
  record: PublicRecord;
  /** The one-line reason under the amount. */
  why: string;
  /** Where the scene starts in the hero-b loop, in seconds. */
  at: number;
}

export const OTHER_BUDGET_RECORDS: PublicRecord[] = [
  {
    id: "la-plata-hs",
    place: "La Plata High School",
    county: "Charles",
    kind: "funded",
    reason: "The state budget funds construction of an addition and renovation here this fiscal year.",
    amount: 8904536,
    sourceName: "Maryland FY2027 Capital Budget as Enacted, Public School Construction Program",
    sourceWhere: "page 18",
    url: `${MD_BUDGET}#page=18`,
  },
  {
    id: "montevue",
    place: "New Montevue Senior Living Facility",
    county: "Frederick",
    kind: "funded",
    reason: "The state budget funds a new senior living facility here this fiscal year.",
    amount: 3000000,
    sourceName: "Maryland FY2027 Capital Budget as Enacted, Governor Initiatives",
    sourceWhere: "page 27",
    url: `${MD_BUDGET}#page=27`,
  },
];

/** The three subjects of hero option B, in loop order. */
export const HERO_SCENES: HeroScene[] = [
  { id: "elevator", trade: "Elevators", record: HERO_RECORD, why: "Elevator modernization, funded this fiscal year.", at: 0 },
  { id: "construction", trade: "Construction", record: OTHER_BUDGET_RECORDS[0], why: "A school addition and renovation, construction funded this fiscal year.", at: 4.8 },
  { id: "senior", trade: "Senior living", record: OTHER_BUDGET_RECORDS[1], why: "A new senior living facility, funded this fiscal year.", at: 9.4 },
];

/** The eight state budget lines, the figure quoted across the site. */
export const MD_BUDGET_LINES = PUBLIC_RECORDS.filter((r) => r.kind === "funded");
export const MD_BUDGET_TOTAL = MD_BUDGET_LINES.reduce((s, r) => s + r.amount, 0); // 18,587,410

export interface CountyFact {
  county: string;
  value: string;
  label: string;
}

/**
 * County and statewide counts from the state's inspection records. Totals only.
 */
export const INSPECTION_FACTS = {
  source: "Maryland Department of Labor, Elevator Safety: every 2026 inspection (public records request answered November 19, 2026) and the active elevator list of November 17, 2026.",
  window: "Inspections from January 2 to November 18, 2026",
  url: MD_ELEVATOR_PAGE,
  urlLabel: "The state's public elevator list, by county",
  montgomery: [
    { value: "5,056", label: "elevators on the state's active list in Montgomery County" },
    { value: "624", label: "failed their newest inspection and have not passed since" },
    { value: "353", label: "properties those 624 elevators sit in" },
    { value: "127", label: "of them failed on two or more days this year" },
  ],
  statewide: [
    { value: "107", label: "Maryland properties with 12 or more elevators at one address" },
    { value: "2,313", label: "elevators at those properties" },
    { value: "86", label: "of those properties had a failed inspection in 2026" },
    { value: "44", label: "still have one that has not passed" },
  ],
} as const;

export const DEMO_COUNTIES = [
  "All counties",
  "Anne Arundel",
  "Baltimore City",
  "Baltimore County",
  "Frederick",
  "Montgomery",
  "Prince George's",
] as const;

export function usd(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 === 0 ? 0 : 2 });
}

/** $5.7 million style, for headlines. Exact dollars stay next to it. */
export function usdShort(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    const s = m >= 10 ? m.toFixed(1) : String(Math.round(m * 100) / 100);
    return `$${s} million`;
  }
  return `$${Math.round(n / 1000)}K`;
}
