/**
 * THE FREE MARKET REPORT: the internal catalog behind the report's "Who is
 * ready to buy in your market" section.
 *
 * HARD RULE (Matt, 2026-12-14): public content never says how we get our
 * information. Only `signal` (and the trade/state labels) may ever be
 * rendered on the site, in emails, metadata or JSON-LD. `agency`, `dataset`,
 * `shows`, `url`, `access`, `updates`, `note` and ACCESS_LABEL are internal
 * and must NEVER be rendered publicly. Every `signal` says what a buyer gets
 * (the reason a building buys), never where it comes from. Sources are only
 * revealed once someone works with us.
 *
 * Where every row comes from (Simpl.master repo, not public):
 *   - docs/standards/RECORDS_REQUESTS.md, sections 1 and 2. Each agency page was
 *     opened on 2026-11-20 and its address read off the official page.
 *   - docs/standards/DATA_SOURCES_CATALOG.md (current as of 2026-11-10) for the
 *     open datasets and how often each publisher refreshes them.
 *
 * Rules every row follows:
 *   - It names a real agency and a real dataset, and links to the agency's own
 *     page or dataset. No row without a link.
 *   - "access" says honestly how a company can get it today: a file anyone can
 *     download, a lookup one record at a time, or a record the agency holds and
 *     releases through a public records request.
 *   - "updates" is what the publisher states. Where the publisher does not say,
 *     the row says so. Nothing is guessed.
 *   - No counts here. The only counts the report shows are the Maryland figures
 *     in records.ts, which were opened and recounted.
 *   - No people, no contact names, no request letters, no client names.
 *
 * To add a state or a trade: open the agency page, add the row with the date it
 * was read, and nothing else changes.
 */

export const CATALOG_CHECKED = "November 20, 2026";

export const TRADES = [
  { id: "elevator", label: "Elevator service and modernization", short: "elevator" },
  { id: "lowvoltage", label: "IT, network and low voltage", short: "IT, network and low-voltage" },
  { id: "lifesafety", label: "Life safety and senior living technology", short: "life safety and senior living" },
  { id: "concrete", label: "Concrete scanning and utility locating", short: "concrete scanning and locating" },
  { id: "fire", label: "Fire protection and security", short: "fire protection and security" },
  { id: "hvac", label: "HVAC, boilers and mechanical", short: "HVAC and mechanical" },
  { id: "other", label: "Other building services", short: "building services" },
] as const;
export type TradeId = (typeof TRADES)[number]["id"];
export const TRADE_IDS = TRADES.map((t) => t.id) as [TradeId, ...TradeId[]];

export const RELATIONS = [
  { id: "owner", label: "I own or run the company" },
  { id: "sales", label: "I lead sales or business development" },
  { id: "operations", label: "I run operations or service" },
  { id: "marketing", label: "I run marketing" },
  { id: "partner", label: "I sell to or partner with companies in this trade" },
  { id: "investor", label: "I invest in companies in this trade" },
  { id: "other", label: "Something else" },
] as const;
export type RelationId = (typeof RELATIONS)[number]["id"];
export const RELATION_IDS = RELATIONS.map((r) => r.id) as [RelationId, ...RelationId[]];

export const STATES: [string, string][] = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"], ["FL", "Florida"],
  ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"],
  ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"],
  ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"],
  ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"],
  ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"],
  ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
  ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"],
  ["WY", "Wyoming"],
];
export const STATE_CODES = STATES.map(([c]) => c);
export const stateName = (code: string) => STATES.find(([c]) => c === code)?.[1] ?? code;

export type Access = "download" | "lookup" | "request";

export const ACCESS_LABEL: Record<Access, string> = {
  download: "Published: anyone can download it",
  lookup: "Published one record at a time",
  request: "Held by the agency: released on a public records request",
};

export interface CatalogRow {
  id: string;
  /** Two-letter state, or "US" for a national source. */
  state: string;
  trades: TradeId[];
  agency: string;
  dataset: string;
  /** What the record shows, in plain words. */
  shows: string;
  /** Why a building on this record may be ready to buy. */
  signal: string;
  access: Access;
  /** Extra honesty about access (residency limits, stale files, partial fields). */
  note?: string;
  /** As stated by the publisher; "Not stated by the publisher" when it is not. */
  updates: string;
  url: string;
}

const NOT_STATED = "Not stated by the publisher";
const ON_REQUEST = "Not published. A request returns the copy the agency holds that day";

const UNIT_FIELDS = "Each unit's address, owner, latest inspection date and result, and certificate expiration.";

export const CATALOG: CatalogRow[] = [
  /* ── National ─────────────────────────────────────────────────────────── */
  {
    id: "us-sam", state: "US", trades: ["elevator", "lowvoltage", "lifesafety", "concrete", "fire", "hvac", "other"],
    agency: "U.S. General Services Administration", dataset: "SAM.gov Contract Opportunities",
    shows: "Federal notices asking vendors to bid, with the place of performance and response deadline.",
    signal: "A posted notice is a buyer asking for your work, with a deadline.",
    access: "download", updates: "Daily", url: "https://sam.gov/",
  },
  {
    id: "us-usaspending", state: "US", trades: ["elevator", "lowvoltage", "lifesafety", "concrete", "fire", "hvac", "other"],
    agency: "U.S. Department of the Treasury", dataset: "USAspending.gov federal awards",
    shows: "Signed federal contracts: what was bought, where, for how much, and when it was signed.",
    signal: "A signed award shows what your kind of work is worth and which agencies buy it. It is not an open bid.",
    access: "download", updates: "Daily", url: "https://www.usaspending.gov/",
  },
  {
    id: "us-cms-fire", state: "US", trades: ["lifesafety", "fire", "elevator"],
    agency: "Centers for Medicare & Medicaid Services", dataset: "Nursing home Fire Safety Deficiencies (K-tags)",
    shows: "Every fire and life safety citation at a certified nursing home: the tag, its scope and the inspection date.",
    signal: "A cited deficiency has to be corrected, and the facility needs a vendor to do it.",
    access: "download", updates: "Monthly", url: "https://data.cms.gov/provider-data/dataset/ifjz-ge4w",
  },
  {
    id: "us-cms-provider", state: "US", trades: ["lifesafety"],
    agency: "Centers for Medicare & Medicaid Services", dataset: "Nursing Homes Provider Information",
    shows: "Every certified nursing home: beds, ratings, ownership type and an ownership-change flag.",
    signal: "A new owner or a falling rating often comes with a round of upgrades.",
    access: "download", updates: "Monthly", url: "https://data.cms.gov/provider-data/dataset/4pq5-n9py",
  },
  {
    id: "us-erate", state: "US", trades: ["lowvoltage"],
    agency: "Universal Service Administrative Company (FCC E-Rate)", dataset: "E-Rate FCC Form 470 filings",
    shows: "Schools and libraries asking vendors to bid on Wi-Fi, switches and cabling.",
    signal: "A school or library asking for network bids, with a date on it.",
    access: "download", updates: "Daily", url: "https://opendata.usac.org/",
  },

  /* ── Maryland ─────────────────────────────────────────────────────────── */
  {
    id: "md-elev-units", state: "MD", trades: ["elevator"],
    agency: "Maryland Department of Labor, Elevator Safety", dataset: "Active Elevator Units in Maryland, by County",
    shows: "Every registered unit: registration number, owner, owner type, address and certificate expiration.",
    signal: "A past-due certificate is a building that needs an inspection and often a repair.",
    access: "download", updates: "Every 1 to 6 months, unannounced (the state does not publish a schedule)",
    url: "https://labor.maryland.gov/labor/safety/elevcounties.shtml",
  },
  {
    id: "md-budget", state: "MD", trades: ["elevator", "hvac", "fire", "lowvoltage", "other"],
    agency: "Maryland Department of Budget and Management", dataset: "FY2027 Capital Budget as Enacted",
    shows: "Each funded state capital project, by building, county and dollar amount.",
    signal: "A funded line is a building with money set aside for the work this fiscal year.",
    access: "download", updates: "Once a year, when the budget is enacted",
    url: "https://dbm.maryland.gov/budget/Documents/Capital%20Budget/FY%202027%20Documents/FY2027-Capital-Budget-as-Enacted.pdf",
  },
  {
    id: "md-moco-permits", state: "MD", trades: ["lowvoltage", "fire", "concrete", "elevator", "other"],
    agency: "Montgomery County Department of Permitting Services", dataset: "Commercial Permits",
    shows: "Commercial building permits: number, address, description of work, value and date.",
    signal: "A filed permit dates the work at one address before it starts.",
    access: "download", updates: "Daily",
    url: "https://data.montgomerycountymd.gov/Licenses-Permits/Commercial-Permits/i26v-w6bd",
  },
  {
    id: "md-balt-permits", state: "MD", trades: ["lowvoltage", "fire", "concrete", "other"],
    agency: "Baltimore City Department of Housing and Community Development", dataset: "DHCD Building Permits",
    shows: "Building permits in Baltimore City with the address, work described and date.",
    signal: "A filed permit dates the work at one address before it starts.",
    access: "download", updates: "Daily", url: "https://data.baltimorecity.gov/datasets/baltimore::dhcd-building-permits",
  },
  {
    id: "md-mde-gen", state: "MD", trades: ["hvac", "other"],
    agency: "Maryland Department of the Environment, Air and Radiation Administration", dataset: "Emergency generator registrations and general permits",
    shows: "Facility, address, permit date, engine size and fuel, and the installer where recorded.",
    signal: "Every registered emergency generator needs maintenance, fuel and load testing.",
    access: "request", updates: ON_REQUEST, url: "https://mde.maryland.gov/programs/marylander/PublicInfoAct/Pages/index.aspx",
  },
  {
    id: "md-wssc-bf", state: "MD", trades: ["other"],
    agency: "WSSC Water (Montgomery and Prince George's counties)", dataset: "Cross-connection (backflow) test records",
    shows: "Each testable backflow assembly: address, last test date and result, tester, next due date.",
    signal: "An overdue or failed test needs a certified tester now.",
    access: "request", updates: ON_REQUEST, url: "https://www.wsscwater.com/maryland-public-information-act",
  },

  /* ── District of Columbia ─────────────────────────────────────────────── */
  {
    id: "dc-permits", state: "DC", trades: ["elevator", "lowvoltage", "fire", "concrete", "other"],
    agency: "DC Department of Buildings", dataset: "Construction, electrical and elevator permits",
    shows: "Permits with the address, permit type (including elevator new, alteration and repair) and date.",
    signal: "A filed permit dates the work at one address before it starts.",
    access: "download", updates: "Daily", url: "https://opendata.dc.gov/",
  },
  {
    id: "dc-elev-certs", state: "DC", trades: ["elevator"],
    agency: "DC Department of Buildings", dataset: "Elevator and escalator certificates of inspection",
    shows: UNIT_FIELDS,
    signal: "Certificates run two years, so an expiring certificate is a dated reason to call.",
    access: "request", updates: ON_REQUEST, url: "https://dob.dc.gov/page/dc-foia-information",
  },

  /* ── Virginia ─────────────────────────────────────────────────────────── */
  {
    id: "va-arlington-permits", state: "VA", trades: ["lowvoltage", "fire", "elevator", "other"],
    agency: "Arlington County", dataset: "Building and electrical permits (DataHub)",
    shows: "Commercial building and electrical permits with the licensed contractor.",
    signal: "A filed permit dates the work at one address, and shows who holds the job.",
    access: "download", updates: "Daily", url: "https://data.arlingtonva.us/",
  },
  {
    id: "va-ffx-elev", state: "VA", trades: ["elevator"],
    agency: "Fairfax County Land Development Services", dataset: "County elevator program records",
    shows: UNIT_FIELDS,
    signal: "A certificate coming due or a cited defect is service and replacement work.",
    access: "request", note: "Virginia law only guarantees records access to its own residents.",
    updates: ON_REQUEST, url: "https://www.fairfaxcounty.gov/landdevelopment/lds-public-records/lds-vfoia-records-request",
  },
  {
    id: "va-doli-boiler", state: "VA", trades: ["hvac"],
    agency: "Virginia Department of Labor and Industry", dataset: "Registered boiler and pressure vessel listing",
    shows: UNIT_FIELDS,
    signal: "An expiring certificate or a cited defect is service and replacement work.",
    access: "request", note: "The department's own page says the full listing is available in writing under FOIA for a fee. Virginia only guarantees access to its residents.",
    updates: ON_REQUEST, url: "https://doli.virginia.gov/boiler-pressure-vessel-safety/",
  },

  /* ── Pennsylvania ─────────────────────────────────────────────────────── */
  {
    id: "pa-li", state: "PA", trades: ["elevator", "hvac"],
    agency: "Pennsylvania Department of Labor & Industry", dataset: "Elevator and boiler Certificates of Operation (eDAP Equipment Search)",
    shows: UNIT_FIELDS,
    signal: "A lapsed certificate or open violation is a building that needs a service company.",
    access: "lookup", note: "The public search is one owner or location at a time. A statewide export is a Right-to-Know request.",
    updates: NOT_STATED, url: "https://www.boisedap.pa.gov/index.html#/page/infosearch",
  },
  {
    id: "pa-phl-permits", state: "PA", trades: ["lowvoltage", "fire", "concrete", "other"],
    agency: "City of Philadelphia, Licenses and Inspections", dataset: "Building and Zoning Permits",
    shows: "Building and zoning permits from 2007 to today. Permit contractors are published as a separate dataset.",
    signal: "A filed permit dates the work at one address before it starts.",
    access: "download", updates: "Daily", url: "https://opendataphilly.org/datasets/licenses-and-inspections-building-and-zoning-permits/",
  },
  {
    id: "pa-phl-fire", state: "PA", trades: ["fire"],
    agency: "City of Philadelphia, Licenses and Inspections", dataset: "eCLIPSE fire system certifications",
    shows: "Fire alarm, sprinkler and fire pump reports, each marked certified or deficient, with the filing contractor.",
    signal: "A deficient building has to hire a contractor to correct it.",
    access: "request", updates: ON_REQUEST, url: "https://www.phila.gov/open-records-policy",
  },
  {
    id: "pa-phl-facade", state: "PA", trades: ["concrete", "other"],
    agency: "City of Philadelphia, Licenses and Inspections", dataset: "Facade inspection filings",
    shows: "Each building's facade report date, condition rating (safe, safe with repair, unsafe) and filing engineer.",
    signal: "An unsafe or repair rating is restoration work with a deadline.",
    access: "request", note: "Unsafe-facade violations are on Philadelphia open data; the ratings are not.",
    updates: ON_REQUEST, url: "https://www.phila.gov/open-records-policy",
  },

  /* ── New Jersey ───────────────────────────────────────────────────────── */
  {
    id: "nj-dca-elev", state: "NJ", trades: ["elevator"],
    agency: "New Jersey Department of Community Affairs, Elevator Safety Unit", dataset: "Elevator Safety Registered Devices List",
    shows: "Registered elevator devices by county and town, with inspection status.",
    signal: "A device behind on inspection needs a service company.",
    access: "lookup", note: "Shown as an online report on the DCA service portal; there is no bulk file.",
    updates: NOT_STATED, url: "https://njdcaportal.dynamics365portals.us/",
  },
  {
    id: "nj-dep-gen", state: "NJ", trades: ["hvac", "other"],
    agency: "New Jersey Department of Environmental Protection, Air Quality", dataset: "Emergency generator general permits (GP-005A and GP-005B)",
    shows: "Facility, address, permit date, engine size, fuel and tier, and installer where recorded.",
    signal: "Every registered emergency generator needs maintenance, fuel and load testing; new registrations are new installs.",
    access: "request", updates: ON_REQUEST, url: "https://www.nj.gov/dep/opra/ora.html",
  },
  {
    id: "nj-dol-boiler", state: "NJ", trades: ["hvac"],
    agency: "New Jersey Department of Labor and Workforce Development", dataset: "Boiler and pressure vessel certificates",
    shows: UNIT_FIELDS,
    signal: "Certificate expirations drive service and insurance calls.",
    access: "request", updates: ON_REQUEST, url: "https://nj.gov/dca/home/opra.shtml",
  },

  /* ── New York ─────────────────────────────────────────────────────────── */
  {
    id: "ny-ct-state", state: "NY", trades: ["hvac"],
    agency: "New York State Department of Health", dataset: "Cooling Tower Registry, weekly extract",
    shows: "Each registered cooling tower outside New York City: address, status, latest Legionella sample and result.",
    signal: "A failed sample or lapsed certification is water treatment and service work.",
    access: "download", note: "The public extract has no owner and no vendor fields.",
    updates: "Weekly", url: "https://health.data.ny.gov/Health/New-York-State-Cooling-Tower-Registry-Weekly-Extra/24a4-muw7",
  },
  {
    id: "ny-ct-nyc", state: "NY", trades: ["hvac"],
    agency: "City of New York", dataset: "Cooling tower registrations and inspections",
    shows: "Each New York City cooling tower: building, address, sample dates and violations.",
    signal: "A violation is a correction the building has to pay for.",
    access: "download", updates: NOT_STATED, url: "https://data.cityofnewyork.us/d/y4fw-iqfr",
  },
  {
    id: "ny-dol-boiler", state: "NY", trades: ["hvac"],
    agency: "New York State Department of Labor, Boiler Safety Bureau", dataset: "Registered boilers and pressure vessels",
    shows: UNIT_FIELDS,
    signal: "Overdue certificates and defects are boiler repair and replacement work.",
    access: "request", updates: ON_REQUEST, url: "https://dol.ny.gov/freedom-information-law-foil-requests",
  },

  /* ── Massachusetts ────────────────────────────────────────────────────── */
  {
    id: "ma-opsi", state: "MA", trades: ["elevator", "hvac"],
    agency: "Massachusetts Office of Public Safety and Inspections", dataset: "Elevator certificate expiration lists",
    shows: "Units past certificate expiration, with the owner and the maintenance company of record.",
    signal: "Every unit shows which service company holds the account today.",
    access: "download", note: "The public lists stop at January 2024 and cover only units without a renewal. A current export is a records request.",
    updates: "Not updated since January 2024", url: "https://www.mass.gov/lists/elevator-certificate-expiration-dates",
  },
  {
    id: "ma-dep-gen", state: "MA", trades: ["hvac", "other"],
    agency: "Massachusetts Department of Environmental Protection", dataset: "Emergency engine and turbine certifications",
    shows: "One certification per new emergency engine: facility, address, engine and date.",
    signal: "Each certification is a newly installed emergency engine that needs service.",
    access: "request", updates: ON_REQUEST, url: "https://forms.mass.gov/eoeea-dep/form/20",
  },

  /* ── North Carolina ───────────────────────────────────────────────────── */
  {
    id: "nc-dol-elev", state: "NC", trades: ["elevator"],
    agency: "North Carolina Department of Labor, Elevator and Amusement Device Bureau", dataset: "Statewide Elevator Lookup",
    shows: "Units by county with owner, status and last inspected date. No service company, no violations.",
    signal: "A unit behind on inspection is a building that needs a service company.",
    access: "download", note: "Exports one county at a time.",
    updates: NOT_STATED, url: "https://www.labor.communications.its.state.nc.us/elevPublic/scripts/e_pa_1a.cfm",
  },
  {
    id: "nc-dol-boiler", state: "NC", trades: ["hvac"],
    agency: "North Carolina Department of Labor", dataset: "Boilers and pressure vessels (open data workbook)",
    shows: "Every registered unit: location, phone, certificate expiration, last and next inspection.",
    signal: "An upcoming or past-due inspection is a dated reason to call.",
    access: "download", updates: "Monthly", url: "https://www.labor.nc.gov/nc-equipment-boilers-pressure-vessels/open",
  },
  {
    id: "nc-ral-fire", state: "NC", trades: ["fire"],
    agency: "City of Raleigh Fire Department", dataset: "Fire protection inspection, testing and maintenance reports (The Compliance Engine)",
    shows: "Each system's report date and result (compliant, deficient, impaired), deficiencies, contractor and next due date.",
    signal: "A deficient system is a repair job, and we can see who holds it today.",
    access: "request", updates: ON_REQUEST, url: "https://raleighnc.gov/safety/compliance-engine",
  },
  {
    id: "nc-meck-co", state: "NC", trades: ["lowvoltage", "fire", "other"],
    agency: "Mecklenburg County Code Enforcement", dataset: "Commercial permits and certificates of occupancy",
    shows: "Permits and certificates of occupancy, including tenant upfits: address, tenant, scope, value and contractor.",
    signal: "A tenant upfit or new certificate of occupancy is a business moving in.",
    access: "lookup", note: "The document search covers six years, one record at a time; bulk reports are a records request.",
    updates: NOT_STATED, url: "https://code.mecknc.gov/public-records",
  },
  {
    id: "nc-dhsr", state: "NC", trades: ["lifesafety", "fire"],
    agency: "North Carolina Division of Health Service Regulation, Construction Section", dataset: "Adult care home life safety inspections",
    shows: "Facility, inspection date and type, each deficiency cited and its correction date.",
    signal: "A cited life safety deficiency at an adult care home has to be corrected, with a date.",
    access: "request", updates: ON_REQUEST, url: "https://info.ncdhhs.gov/dhsr/const/staff.html",
  },
  {
    id: "nc-school-fca", state: "NC", trades: ["hvac", "fire", "elevator", "other"],
    agency: "Charlotte-Mecklenburg Schools and Wake County Public School System", dataset: "Facility condition assessments",
    shows: "Per school and building system (roof, HVAC, electrical, fire alarm, elevator): condition, remaining life and estimated cost.",
    signal: "A failing system with a cost estimate is a future bid.",
    access: "request", updates: ON_REQUEST, url: "https://www.cmsk12.org/communications/public-records",
  },
  {
    id: "nc-deq-gen", state: "NC", trades: ["hvac", "other"],
    agency: "North Carolina Department of Environmental Quality", dataset: "Air permits (including generators)",
    shows: "Air permits and their status by facility.",
    signal: "A new or renewed permit dates equipment at one site.",
    access: "lookup", updates: NOT_STATED, url: "https://www.deq.nc.gov/accessdeq/requesting-public-records",
  },

  /* ── Georgia ──────────────────────────────────────────────────────────── */
  {
    id: "ga-oci", state: "GA", trades: ["elevator", "hvac"],
    agency: "Georgia Office of Insurance and Safety Fire Commissioner, Elevator and Boiler units", dataset: "Registered elevators, boilers and inspections",
    shows: UNIT_FIELDS,
    signal: "An expired or failed certificate is a building that needs a service company now.",
    access: "request", note: "There is no public equipment lookup in Georgia.",
    updates: ON_REQUEST, url: "https://ocigeorgia.govqa.us/WEBAPP/_rs/",
  },
  {
    id: "ga-hfr", state: "GA", trades: ["lifesafety", "fire"],
    agency: "Georgia Department of Community Health, Healthcare Facility Regulation", dataset: "State life safety and fire inspections of licensed facilities",
    shows: "Facility, inspection date and type, each deficiency cited and its correction date.",
    signal: "Each deficiency cited at a state-licensed facility is a fix it has to buy.",
    access: "lookup", note: "Survey reports appear one facility at a time on GaMap2Care.",
    updates: NOT_STATED, url: "https://dch.georgia.gov/open-records",
  },

  /* ── Florida ──────────────────────────────────────────────────────────── */
  {
    id: "fl-elev", state: "FL", trades: ["elevator"],
    agency: "Florida Department of Business and Professional Regulation", dataset: "Elevator public records files",
    shows: "Every unit's last inspection, status and expiration, the companies file, and yearly inspection detail.",
    signal: "An expired or failed unit is a building that needs a service company.",
    access: "download", updates: NOT_STATED, url: "https://www2.myfloridalicense.com/elevator-safety/public-records/",
  },
  {
    id: "fl-sirs", state: "FL", trades: ["concrete", "other"],
    agency: "Florida Division of Condominiums, Timeshares and Mobile Homes", dataset: "Structural integrity reserve study (SIRS) submissions",
    shows: "Condominium associations' reserve study filings.",
    signal: "Required structural work is known before the repair contract goes out.",
    access: "download", note: "Milestone inspection results are not published; they are a records request.",
    updates: NOT_STATED, url: "https://www2.myfloridalicense.com/condominiums/condominiums-and-cooperatives-sirs-reporting/",
  },
  {
    id: "fl-miami-recert", state: "FL", trades: ["concrete", "other"],
    agency: "Miami-Dade County", dataset: "Building recertification (unincorporated county)",
    shows: "Each recertification case: folio, address and status.",
    signal: "A building due for recertification needs structural and electrical inspection work.",
    access: "lookup", updates: NOT_STATED, url: "https://www.miamidade.gov/Apps/RER/carbr/Home/Recert",
  },

  /* ── Texas ────────────────────────────────────────────────────────────── */
  {
    id: "tx-tdlr-elev", state: "TX", trades: ["elevator"],
    agency: "Texas Department of Licensing and Regulation", dataset: "Statewide elevator file",
    shows: "Every registered unit: owner, contact, last and next inspection, and the five-year test date.",
    signal: "A due or past-due inspection is a dated reason to call the owner.",
    access: "download", note: "Inspection deficiencies and overdue notices are not in the file; they are a records request.",
    updates: NOT_STATED, url: "https://www.tdlr.texas.gov/Elevator_SearchApp/Home/SearchHelp",
  },
  {
    id: "tx-tdlr-boiler", state: "TX", trades: ["hvac"],
    agency: "Texas Department of Licensing and Regulation", dataset: "Boiler database",
    shows: "Every registered boiler: location, owner and inspection data.",
    signal: "An inspection coming due is a dated reason to call.",
    access: "download", updates: NOT_STATED, url: "https://www.tdlr.texas.gov/boilerdata/help1.asp",
  },
  {
    id: "tx-aus-fire", state: "TX", trades: ["fire"],
    agency: "City of Austin, Austin Fire Department", dataset: "Fire protection inspection, testing and maintenance reports (The Compliance Engine), including kitchen hoods",
    shows: "Each system's report date and result (compliant, deficient, impaired), deficiencies, contractor and next due date.",
    signal: "A deficient system is a repair job, and we can see who holds it today.",
    access: "request", updates: ON_REQUEST, url: "https://www.austintexas.gov/services/submit-public-information-request",
  },
  {
    id: "tx-ftw-fire", state: "TX", trades: ["fire"],
    agency: "City of Fort Worth Fire Department", dataset: "Fire protection reports and deficiencies (The Compliance Engine)",
    shows: "Each system's report date and result, typed deficiencies since December 2024, contractor and next due date.",
    signal: "Each cited deficiency names a system that needs repair.",
    access: "request", updates: ON_REQUEST, url: "https://www.fortworthtexas.gov/departments/communications/records",
  },
  {
    id: "tx-harris-oce", state: "TX", trades: ["lowvoltage", "fire", "other"],
    agency: "Harris County Office of the County Engineer", dataset: "Certificates of compliance and small tenant improvement permits (unincorporated county)",
    shows: "Permit or certificate number, date, address, tenant and contractor.",
    signal: "A tenant improvement is a business moving in or rebuilding a space.",
    access: "request", note: "Unincorporated Harris County publishes no building permit open data.",
    updates: ON_REQUEST, url: "https://oce.harriscountytx.gov/Services/Permits/FAQ",
  },
  {
    id: "tx-dal-bf", state: "TX", trades: ["other"],
    agency: "Dallas Water Utilities", dataset: "Backflow prevention assembly test records",
    shows: "Each assembly's address, last test and result, tester and next due date.",
    signal: "A failed test has to be repaired, and an overdue device needs a tester now.",
    access: "request", updates: ON_REQUEST, url: "https://dallascityhall.com/departments/waterutilities/Pages/Backflow-Test-Reports.aspx",
  },

  /* ── Illinois ─────────────────────────────────────────────────────────── */
  {
    id: "il-osfm-elev", state: "IL", trades: ["elevator"],
    agency: "Illinois Office of the State Fire Marshal, Elevator Safety", dataset: "Statewide elevator locations report",
    shows: "Registration number, address, dates and status, including red-tagged units, outside Chicago. No owner.",
    signal: "A red-tagged unit is out of service until it is repaired.",
    access: "download", note: "Published as a long PDF. Chicago runs its own program.",
    updates: NOT_STATED, url: "https://sfm.illinois.gov/content/dam/soi/en/web/sfm/sfmdocuments/documents/reports/elevator-safety/elevatorlocationsreport.pdf",
  },
  {
    id: "il-chi-facade", state: "IL", trades: ["concrete", "other"],
    agency: "City of Chicago, Department of Buildings", dataset: "Exterior wall (facade) filings",
    shows: "Each filing's date, condition rating (safe, repair and maintenance, unsafe) and filing firm.",
    signal: "An unsafe or repair rating, or a missed deadline, is masonry work.",
    access: "request", updates: ON_REQUEST, url: "https://www.chicago.gov/city/en/depts/bldgs/supp_info/bldgs_foia.html",
  },

  /* ── Ohio ─────────────────────────────────────────────────────────────── */
  {
    id: "oh-dic", state: "OH", trades: ["elevator", "hvac"],
    agency: "Ohio Department of Commerce, Division of Industrial Compliance", dataset: "Registered elevators and boilers, with inspections",
    shows: UNIT_FIELDS,
    signal: "A unit past due for inspection needs a service company.",
    access: "request", note: "Ohio's online lookup is one unit at a time; a statewide export is a records request.",
    updates: ON_REQUEST, url: "https://com.ohio.gov/about-us/media-center/public-records-request",
  },
  /* 12-14: in our elevator store (Simpl.master products/elevator-intel,
     markets.yaml OH and IA). Internal fields only; signals are what renders. */
  {
    id: "oh-elev-store", state: "OH", trades: ["elevator"],
    agency: "Ohio Department of Commerce, Division of Industrial Compliance", dataset: "Statewide registered elevator list",
    shows: "Each device's registered maintenance company, certificate expiration and out of service status.",
    signal: "An elevator out of service is a building that needs a repair now, and we can see who services it today.",
    access: "download", updates: NOT_STATED, url: "https://com.ohio.gov/",
  },
  /* ── Iowa ─────────────────────────────────────────────────────────────── */
  {
    id: "ia-elev-permits", state: "IA", trades: ["elevator"],
    agency: "Iowa Department of Inspections, Appeals and Licensing", dataset: "Elevator and conveyance permits",
    shows: "Each permitted conveyance, its status, open safety orders, lockouts and who ran the last annual safety test.",
    signal: "An open safety order is a repair the building has to buy, and we can see who ran the last safety test.",
    access: "download", updates: "Weekly", url: "https://idh-be.iowa.gov/api/v1/datasets/630/rows.csv",
  },
  {
    id: "ia-elev-lockout", state: "IA", trades: ["elevator"],
    agency: "Iowa Department of Inspections, Appeals and Licensing", dataset: "Elevator and conveyance permits",
    shows: "Units locked out of service.",
    signal: "A locked-out elevator is out of service until a company repairs it.",
    access: "download", updates: "Weekly", url: "https://idh-be.iowa.gov/api/v1/datasets/630/rows.csv",
  },

  /* ── Delaware ─────────────────────────────────────────────────────────── */
  {
    id: "de-boiler", state: "DE", trades: ["hvac"],
    agency: "Delaware DNREC, Boiler Safety Program", dataset: "Boilers and Pressure Vessels (open data)",
    shows: "Location, owner ID, state tag and equipment type. No inspection or certificate dates.",
    signal: "Every registered boiler and pressure vessel needs regular inspection and service.",
    access: "download", updates: NOT_STATED, url: "https://data.delaware.gov/Energy-and-Environment/Boilers-and-Pressure-Vessels/5ifs-apni",
  },

  /* ── California and Arizona ───────────────────────────────────────────── */
  {
    id: "ca-sd-fire", state: "CA", trades: ["fire"],
    agency: "City of San Diego Fire-Rescue Department", dataset: "Fire protection reports and deficiencies (The Compliance Engine)",
    shows: "Each system's report date and result, deficiencies, contractor and next due date, since April 2020.",
    signal: "A deficient system is a repair job, and we can see who holds it today.",
    access: "request", updates: ON_REQUEST, url: "https://www.sandiego.gov/fire/compliance-engine",
  },
  {
    id: "az-phx-fire", state: "AZ", trades: ["fire"],
    agency: "City of Phoenix Fire Department", dataset: "Inspection, testing and maintenance reports (The Compliance Engine)",
    shows: "Each system's report date and result, deficiencies, contractor and next due date.",
    signal: "A deficiency repair permit is a repair job.",
    access: "request", note: "Arizona asks requesters to state a commercial purpose.",
    updates: ON_REQUEST, url: "https://www.phoenix.gov/administration/departments/fire/data/public-records-payments/records-request-forms.html",
  },
];

/** The rows for one trade and one state, state rows first, then national. */
export function catalogFor(trade: TradeId, state: string): { local: CatalogRow[]; national: CatalogRow[] } {
  const fits = (r: CatalogRow) => r.trades.includes(trade);
  const order: Record<Access, number> = { download: 0, lookup: 1, request: 2 };
  const sort = (a: CatalogRow, b: CatalogRow) => order[a.access] - order[b.access];
  return {
    local: CATALOG.filter((r) => r.state === state && fits(r)).sort(sort),
    national: CATALOG.filter((r) => r.state === "US" && fits(r)).sort(sort),
  };
}

/** The reasons to buy we watch for one trade and one state, deduped, state
 *  first. This is the ONLY catalog output the report renders (12-14 rule). */
export function signalsFor(trade: TradeId, state: string): { local: string[]; national: string[] } {
  const { local, national } = catalogFor(trade, state);
  const l = [...new Set(local.map((r) => r.signal))];
  const n = [...new Set(national.map((r) => r.signal))].filter((x) => !l.includes(x));
  return { local: l, national: n };
}

/** States with at least one row for this trade, for the "where we have read" line. */
export function statesWithRows(trade: TradeId): string[] {
  return [...new Set(CATALOG.filter((r) => r.state !== "US" && r.trades.includes(trade)).map((r) => r.state))].sort();
}

/** Trade words a buyer would expect to read on the company's own homepage. */
export const TRADE_WORDS: Record<TradeId, string[]> = {
  elevator: ["elevator", "escalator", "wheelchair lift", "modernization", "conveyance"],
  lowvoltage: ["structured cabling", "low voltage", "low-voltage", "cabling", "fiber", "network", "IT", "VoIP", "managed IT", "access control", "wi-fi", "wireless", "audio visual", "audiovisual", "security camera", "video surveillance"],
  lifesafety: ["nurse call", "emergency call", "wander", "life safety", "senior living", "assisted living", "resident safety"],
  concrete: ["concrete scanning", "ground penetrating radar", "GPR", "utility locating", "concrete x-ray", "x-ray", "coring", "scanning", "locating"],
  fire: ["fire alarm", "fire sprinkler", "sprinkler", "fire protection", "fire suppression", "extinguisher", "fire safety", "fire", "security system", "security", "access control"],
  hvac: ["HVAC", "heating", "cooling", "boiler", "chiller", "cooling tower", "mechanical", "building automation", "controls"],
  other: [],
};
