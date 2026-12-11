import type { Article } from "./articles";

/**
 * Round 4 articles (2026-12-07), part 1: elevators and fire and life safety.
 * Same rules as articles.ts: no invented statistics, no client names, no
 * prices, no outbound links (sources are named in plain text), and say what a
 * record does not show.
 */
export const B2B_ARTICLES_1: Article[] = [
  {
    slug: "elevator-modernization-leads-from-public-records",
    title: "Elevator modernization leads: how to find them in public records before the bid",
    description: "Where elevator modernization projects show up first: capital budgets, capital plans, inspection histories, permits and federal awards, and how to turn each into a call.",
    updated: "2026-12-07",
    readMinutes: 7,
    cta: "demo",
    keyFacts: [
      "Most public elevator modernizations are funded on paper months before a bid request is posted.",
      "Capital budgets, capital improvement plans, inspection histories and permits each show a different stage of the same project.",
      "The best time to call is when the money is approved and the scope is still being written.",
    ],
    blocks: [
      {
        paragraphs: [
          "Elevator modernization leads come from five public places: state and county capital budgets, multi-year capital improvement plans, state inspection and certificate records, building permits, and federal contract awards. Each one shows a project at a different stage. Read them together and you know which buildings are about to modernize, roughly when, and often how much has been set aside, before the bid request is written.",
          "A modernization is a large, planned purchase. An owner does not wake up and replace a controller. Somebody budgets it, somebody approves it, and somebody writes the scope. Every one of those steps leaves a paper trail when the owner is a government, a school system, a hospital authority or a housing agency. Private owners leave fewer traces, but permits and inspection histories still show the pattern.",
        ],
      },
      {
        heading: "Why modernization deals are won early",
        paragraphs: [
          "By the time a modernization reaches a public bid, the specification is usually written. The consultant or the facilities team has already decided what good looks like, which controller families are acceptable, how the work is phased and how long each car can be out of service. A company that helped shape that thinking walks into the bid with an advantage. A company that first hears about the project from a bid board is competing on price.",
          "That is the whole case for reading records. The record does not win the job. It tells you who to talk to while the conversation is still open.",
        ],
      },
      {
        heading: "1. State and county capital budgets",
        paragraphs: [
          "Capital budgets list the buildings and the amounts. In many states the enacted capital budget is a public document, often a long file organized by agency, with each project named on its own line. Elevator work appears under lines such as elevator modernization, elevator replacement, vertical transportation upgrades, or inside a broader building renewal line.",
          "Read the line, note the building, the amount and the fiscal year, and note whether the line is design money or construction money. Design money means a consultant is about to be hired or has just been hired. Construction money means a bid is coming.",
        ],
      },
      {
        heading: "2. Capital improvement plans",
        paragraphs: [
          "Counties, cities and school systems usually publish a capital improvement plan, often covering six years. A CIP shows projects that are planned but not yet funded for construction, so it gives you a longer runway than the budget. A countywide elevator modernization program may appear as one project with a six-year total and a short description of the buildings it covers.",
          "A CIP line is a reason to introduce yourself to the facilities team now and stay in touch as each year's money is approved.",
        ],
      },
      {
        heading: "3. Inspection and certificate records",
        paragraphs: [
          "Many states run an elevator safety program that registers each unit, inspects it and issues a certificate of operation. Some publish the active unit list, and some release inspection results on request. A unit that fails repeatedly, or a building where several units fail in the same year, is often a building where the owner is weighing repair against modernization.",
          "Be careful with what this shows. A failed inspection is a finding on a date. It does not tell you the cause, it does not mean the unit is unsafe today, and it does not tell you who services it. Use it as a reason to ask a good question, never as an accusation.",
        ],
      },
      {
        heading: "4. Building permits",
        paragraphs: [
          "When modernization work starts, a permit is usually pulled. Permit data tells you the project is real and moving, and it often names the owner, the contractor and the value of the work. By the permit stage the main contract is usually awarded, but permits are still useful: they show which buildings are being renovated, which owners are investing, and which competitors are winning.",
        ],
      },
      {
        heading: "5. Federal contract awards",
        paragraphs: [
          "Federal buildings and military installations award elevator work through federal contracts. USAspending.gov, the official source for federal spending data, publishes awards with the agency, the place of performance, the amount and the description. A signed award is not an open bid, but it shows which agencies buy this work, how they scope it and what it is worth. SAM.gov is where open federal opportunities are posted.",
        ],
      },
      {
        heading: "How to turn a record into a call",
        list: [
          "Write the reason in one sentence, with the date and the source, before anyone picks up the phone.",
          "Find the right role: facilities director, capital projects manager, or the consultant named in board minutes.",
          "Open with the fact, then ask a question: who is running that project, and where is it in the process?",
          "Log the answer and set the next date. A modernization cycle runs for months; the follow-up matters more than the first call.",
          "Check the same owner's other buildings. A system that funds one modernization often has more in its plan.",
        ],
        ordered: true,
      },
      {
        heading: "What this looks like when it runs every week",
        paragraphs: [
          "Reading budgets and plans once is useful. Reading them every week is what turns into a pipeline. Our team builds that for elevator companies: every funded or planned project in your territory, the building, the amount, the date and the source, on one short list your reps can work, with the next step in your CRM.",
        ],
      },
    ],
    faq: [
      { q: "Where do elevator modernization projects show up first?", a: "Usually in a capital budget or a capital improvement plan, then in a consultant hire, then in a bid. Inspection histories and permits show the same pattern for private buildings." },
      { q: "Is a failed elevator inspection a modernization lead?", a: "It can be a reason to start a conversation. A failed inspection is a dated finding, not a statement about safety or cause, so use it to ask a question rather than to make a claim." },
      { q: "Can a company find federal elevator contracts?", a: "Yes. USAspending.gov publishes awarded federal contracts and SAM.gov lists open federal opportunities, both searchable by agency, location and description." },
    ],
    sources: [],
  },
  {
    slug: "elevator-inspection-certificate-expiry-sales-signal",
    title: "Elevator inspections and certificate expiry dates as a sales signal for service companies",
    description: "How elevator service companies use annual inspections, periodic tests and certificate dates to time their calls, and what those records can and cannot tell you.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "Most states that regulate elevators issue a certificate of operation that has to be renewed on a cycle, commonly every year.",
      "ASME A17.1 sets periodic tests, including annual Category 1 tests and five-year Category 5 tests.",
      "A date that is coming due is a natural, polite reason to call a building manager.",
    ],
    blocks: [
      {
        paragraphs: [
          "Elevator inspection and certificate dates are one of the cleanest sales signals in building services. In most states that regulate elevators, every unit is registered, inspected on a cycle and given a certificate of operation with a date on it. A certificate that is about to lapse, a periodic test that is due, or a unit that has not passed since its last failed inspection gives an elevator service company a specific, timely reason to call the building.",
          "This works because the building manager already cares about the date. You are not inventing urgency. You are showing up at the moment the problem is on their desk.",
        ],
      },
      {
        heading: "The dates that matter",
        list: [
          "Certificate of operation: issued by the state or local authority after inspection; commonly renewed every year.",
          "Category 1 tests: the periodic tests ASME A17.1 calls for every year.",
          "Category 5 tests: the more involved periodic tests ASME A17.1 calls for every five years, which often need more planning and more coordination with the owner.",
          "Reinspection after a failure: the follow-up date after a failed inspection, when the owner has to show the findings are corrected.",
        ],
      },
      {
        heading: "What a service company can do with each date",
        paragraphs: [
          "An upcoming annual inspection is a reason to offer a pre-inspection visit. An upcoming five-year test is a reason to talk about scheduling and about the condition of older equipment. A unit that failed and has not passed since is a reason to offer help with the corrections. A building whose certificates lapsed is a reason to ask who is handling compliance there, gently.",
          "Each of these is a short, true sentence a rep can say in the first ten seconds of a call.",
        ],
      },
      {
        heading: "Where the data comes from",
        paragraphs: [
          "States handle this differently. Some publish an active elevator list with the registration number, the building and the county. Some publish inspection results. Some answer a public records request with the full inspection history. Large cities sometimes run their own program apart from the state.",
          "Before building anything on this data, read what the agency says about it: what each field means, how current it is, and what it does not include. The record shows dates and results. It does not show who services each unit, what the contract terms are, or why a unit failed.",
        ],
      },
      {
        heading: "Turning dates into a calendar your team can work",
        list: [
          "Load every unit in your territory with its building, its county and its dates.",
          "Group units by building, because you sell to buildings, not to single cars.",
          "Sort by what is due in the next 30, 60 and 90 days.",
          "Flag buildings with a failed inspection and no pass since, and buildings with several units due at once.",
          "Give each rep their own week of calls, with the reason written beside each building.",
          "Re-read the source on a schedule, because a date that passes or a unit that passes changes the reason.",
        ],
        ordered: true,
      },
      {
        heading: "What not to say",
        paragraphs: [
          "Never tell a building manager their elevators are unsafe because of a record. Never imply you know who services the unit or what they pay. Say what the record says, with its date, and ask a question. The tone that wins is helpful and specific, not alarming.",
        ],
      },
      {
        heading: "How our team runs this for you",
        paragraphs: [
          "We build an inspection calendar for elevator companies from the state's own records: every building in your territory with a date coming due, ranked by how ready it is, with the reason written out and the next step in your CRM. Your reps open it in the morning and call.",
        ],
      },
    ],
    faq: [
      { q: "How often are elevators inspected?", a: "It depends on the state or city, but many require an annual inspection and an annual certificate of operation. ASME A17.1 also sets periodic tests, including annual Category 1 tests and five-year Category 5 tests." },
      { q: "Can I see who services an elevator from the state record?", a: "Usually not. Most state records show the unit, the building, the dates and the results, not the service contractor or the contract terms." },
      { q: "Is an expiring certificate a good reason to call?", a: "Yes, when you lead with the date and offer help. It is a concern the building manager already has, so a short, specific call is welcome rather than intrusive." },
    ],
    sources: [],
  },
  {
    slug: "fire-alarm-sprinkler-inspection-records-sales-signals",
    title: "Fire alarm and sprinkler inspection records as sales signals for fire protection contractors",
    description: "How fire and life safety contractors find buildings that need inspection, testing, repairs or upgrades, using permits, ownership changes, inspection findings and new construction.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "Fire alarm and sprinkler systems are inspected and tested on fixed cycles set by NFPA 72 and NFPA 25 and enforced by the local authority having jurisdiction.",
      "New construction, ownership changes and deficiency findings are the three strongest public signals for a fire protection contractor.",
      "A deficiency that has not been corrected is a dated, specific reason to call.",
    ],
    blocks: [
      {
        paragraphs: [
          "Fire protection contractors win work from four kinds of public signal: new construction and filed plans, changes of ownership, inspection and deficiency findings where the jurisdiction publishes them, and occupancy or tenant changes that trigger new permits. Each tells you a building is about to need inspection, testing, repairs, monitoring or a system upgrade, and each comes with a date.",
          "Fire and life safety is a recurring-revenue business. The best accounts are not one job; they are years of inspections, testing and service. That makes timing everything: the contractor that is in the room when a building changes hands or opens its doors often keeps it for a long time.",
        ],
      },
      {
        heading: "1. New construction and filed plans",
        paragraphs: [
          "Every new commercial building needs fire alarm and sprinkler systems designed, installed, inspected and then maintained. Building permits and filed plans show these projects early. Even if a design-build firm wins the installation, the ongoing inspection and testing contract is often open once the building is occupied. Note the project, the owner and the expected completion, and plan the first call for when occupancy is near.",
        ],
      },
      {
        heading: "2. Changes of ownership",
        paragraphs: [
          "When a building sells, the new owner often reviews every service contract. Property transfer records and deeds are public in most counties. A new owner is a natural moment to introduce yourself, offer a baseline inspection and show what the building's systems need. The sale date gives you a clean, polite reason to call.",
        ],
      },
      {
        heading: "3. Inspection and deficiency findings",
        paragraphs: [
          "Some fire marshals and code enforcement offices publish inspection results or violations. Others release them on request. Many jurisdictions also require contractors to submit inspection reports to the authority, sometimes through a third-party reporting service. Where a deficiency is on record and not shown as corrected, the building has a specific problem it has to fix.",
          "As with any record, say only what it shows. A deficiency is a finding on a date, not a claim that the building is dangerous today.",
        ],
      },
      {
        heading: "4. Tenant improvements and change of use",
        paragraphs: [
          "When a space is renovated or its use changes, the fire alarm and sprinkler layout often has to change too. Tenant improvement permits are a steady stream of smaller jobs that lead to service relationships with property managers who run many buildings.",
        ],
      },
      {
        heading: "Building a weekly list from these signals",
        list: [
          "Pick the counties and cities you serve and the record types each one publishes.",
          "Pull new permits, transfers and findings every week.",
          "Match each record to a building and to the company that owns or manages it.",
          "Rank by strength: an open deficiency and a new owner rank above a routine permit.",
          "Write the reason in one sentence, with the date and the source, beside each building.",
          "Track every call and set the next step, so a new owner is followed up after the first month.",
        ],
        ordered: true,
      },
      {
        heading: "Where our team fits",
        paragraphs: [
          "We build this list for fire and life safety companies: the buildings in your territory with a fresh, dated reason to need you, the owner behind each one, and the reason written out, every morning. It sits next to your CRM, so the follow-up is never left to memory.",
        ],
      },
    ],
    faq: [
      { q: "What public records help fire protection contractors find work?", a: "Building permits and filed plans, property transfers, published inspection or violation findings, and tenant improvement permits are the most useful." },
      { q: "Who enforces fire alarm and sprinkler inspections?", a: "The local authority having jurisdiction, usually the fire marshal or code enforcement office, enforces the inspection and testing requirements adopted from codes such as NFPA 72 and NFPA 25." },
      { q: "Is a change of ownership a good time to call?", a: "Yes. New owners often review service contracts in their first months, so a dated, specific introduction is welcome." },
    ],
    sources: [],
  },
  {
    slug: "nfpa-72-nfpa-25-inspection-cycles-fire-contractors",
    title: "NFPA 72 and NFPA 25 inspection cycles: what they mean for fire contractors' sales and scheduling",
    description: "A plain guide to the recurring inspection, testing and maintenance cycles in NFPA 72 and NFPA 25, and how fire contractors turn them into a predictable calendar of work.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "audit",
    keyFacts: [
      "NFPA 72 is the National Fire Alarm and Signaling Code; NFPA 25 covers inspection, testing and maintenance of water-based fire protection systems.",
      "Both set recurring tasks on fixed intervals, from frequent visual checks to annual tests and multi-year assessments.",
      "Those intervals make fire protection one of the most predictable service businesses to schedule and sell.",
    ],
    blocks: [
      {
        paragraphs: [
          "NFPA 72, the National Fire Alarm and Signaling Code, and NFPA 25, the standard for inspection, testing and maintenance of water-based fire protection systems, both set recurring tasks on fixed intervals. Visual inspections, functional tests, annual tests and multi-year assessments come due on a known schedule. For a fire contractor, that schedule is a calendar of work you can see years ahead, and every due date is a reason to be in touch with the building.",
          "The exact intervals depend on the system, the component and the edition of the code your jurisdiction adopted, so always work from the edition in force where the building is. What matters for sales and scheduling is the shape: some tasks come around often, some once a year, and some only every several years, and each kind needs a different conversation.",
        ],
      },
      {
        heading: "The shape of the cycle",
        list: [
          "Frequent checks: visual inspections of gauges, valves and control equipment that owners or contractors perform on short intervals.",
          "Annual work: the yearly testing that most service agreements are built around, for alarm devices and many sprinkler components.",
          "Multi-year tasks: less frequent assessments and tests, such as the internal pipe assessments NFPA 25 calls for on a multi-year interval, which need planning and often reveal repair work.",
          "Corrections: deficiencies found during any of the above, which turn into quotes and repair jobs.",
        ],
      },
      {
        heading: "Why multi-year tasks are the best sales moment",
        paragraphs: [
          "The annual inspection keeps an account. The multi-year task is where accounts are often won or lost. It is a bigger, rarer job, the owner is more likely to get a second quote, and it often uncovers repairs. If you know which buildings in your territory are approaching a multi-year task, you can be the contractor who raises it first, explains it plainly and schedules it without drama.",
        ],
      },
      {
        heading: "Turning the cycle into a calendar",
        list: [
          "Record the last date of each task for every building you serve.",
          "Compute the next due date from the edition of the code the jurisdiction adopted.",
          "Send reminders to the building early enough to schedule, not on the day it lapses.",
          "Group visits by building and by route, so techs spend more time testing and less time driving.",
          "Turn every deficiency into a quote within days, while the owner still remembers the visit.",
        ],
        ordered: true,
      },
      {
        heading: "The paperwork problem",
        paragraphs: [
          "Every inspection ends in a report, and many jurisdictions require the report to reach the authority within a set time. For many fire companies, the reports are what eat the techs' evenings. A report drafted from the tech's photos and notes, ready for a person to check and send, gives those hours back and gets deficiency quotes out faster.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "For fire and life safety companies we build two things around these cycles: a renewal calendar that tracks every building's due dates with early reminders, and field report drafting that turns photos and notes into a finished report for a person to approve. Both run inside the tools you already use.",
        ],
      },
    ],
    faq: [
      { q: "What is NFPA 72?", a: "NFPA 72 is the National Fire Alarm and Signaling Code. It covers the design, installation, inspection, testing and maintenance of fire alarm and signaling systems." },
      { q: "What is NFPA 25?", a: "NFPA 25 is the standard for the inspection, testing and maintenance of water-based fire protection systems, such as sprinklers, standpipes and fire pumps." },
      { q: "Which edition of the code applies to a building?", a: "The edition adopted by the local authority having jurisdiction. Always confirm the adopted edition before setting intervals." },
    ],
    sources: [],
  },
  {
    slug: "senior-living-supplier-sales-cms-care-compare",
    title: "Selling to senior living communities: using CMS Care Compare, inspection citations and changes of ownership",
    description: "How suppliers and service companies that sell to senior living use federal nursing home data, health inspection citations, new communities and changes of ownership to time their outreach.",
    updated: "2026-12-07",
    readMinutes: 7,
    cta: "demo",
    keyFacts: [
      "CMS publishes nursing home health inspection results, staffing and quality data through Care Compare and its provider data catalog.",
      "Assisted living is licensed by the states, not by CMS, so its records live in state licensing databases.",
      "A new community, a change of ownership or a fresh citation is a dated reason for a supplier to reach out.",
    ],
    blocks: [
      {
        paragraphs: [
          "Suppliers and service companies that sell to senior living can time their outreach with three public signals: federal nursing home inspection results and citations published by CMS, changes of ownership, and new communities opening or being licensed. Together they tell you which communities are under pressure to fix something, which have new decision makers, and which are about to buy everything for the first time.",
          "Senior living buying is relationship-driven and slow, which is exactly why timing matters. The supplier who shows up with a specific, relevant reason gets a meeting; the one who shows up with a brochure gets a polite no.",
        ],
      },
      {
        heading: "Know which records cover which communities",
        paragraphs: [
          "Skilled nursing facilities that take Medicare or Medicaid are certified by CMS and inspected on its behalf, usually by the state survey agency. CMS publishes their health inspection results, staffing, quality measures and ownership through Care Compare and its provider data catalog.",
          "Assisted living, independent living and memory care communities that are not certified by CMS are licensed by each state. Their records, where public, live in state licensing systems, and each state publishes different fields. Many campuses combine both, so one address can appear in both kinds of record.",
        ],
      },
      {
        heading: "1. Health inspection citations",
        paragraphs: [
          "Federal health inspection citations are graded by scope and severity. A citation tied to the work you do, such as infection control, the physical environment, food service or call systems, is a reason to offer help with the correction. As with any record, describe the finding plainly and never suggest more than it says.",
        ],
      },
      {
        heading: "2. Changes of ownership",
        paragraphs: [
          "CMS publishes ownership information for certified facilities, including changes of ownership. A new owner or operator often brings new vendor standards, new group purchasing arrangements and a review of every contract. The first months after a change are the best window a supplier gets.",
        ],
      },
      {
        heading: "3. New communities",
        paragraphs: [
          "A community that is under construction or newly licensed buys furniture, equipment, technology, call systems, food service, laundry, signage and maintenance contracts all at once. Building permits, state licensing records and local planning approvals show these projects months before opening.",
        ],
      },
      {
        heading: "Do not count every record as an account",
        paragraphs: [
          "State licensing lists include many very small homes, sometimes with only a handful of beds. For most suppliers they are not real accounts, and counting them inflates a market that is really much smaller. Set a size threshold that fits what you sell, and keep it honest.",
        ],
      },
      {
        heading: "A weekly routine that works",
        list: [
          "Choose your states and the community types you serve.",
          "Set a minimum size so the list holds real accounts only.",
          "Pull new citations, ownership changes and new licenses every week.",
          "Group communities by operator, because one decision can cover many buildings.",
          "Write the reason in one plain sentence, with its date and source.",
          "Follow up on a schedule: senior living decisions often take several conversations.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build a senior living engine for suppliers: every community in your states above your size threshold, the operator behind it, the federal inspection history, ownership changes and new openings, with the reason to reach out written beside each one. It is the same system we run today across tens of thousands of communities.",
        ],
      },
    ],
    faq: [
      { q: "Where can I find nursing home inspection results?", a: "CMS publishes them on Care Compare and in its provider data catalog, including health inspection citations, staffing and quality measures for certified nursing homes." },
      { q: "Are assisted living communities in CMS data?", a: "Generally not. Assisted living is licensed by each state, so its records are in state licensing systems, which vary in what they publish." },
      { q: "Why does a change of ownership matter to a supplier?", a: "New owners and operators often review vendors and contracts in their first months, which gives a supplier a timely reason to introduce itself." },
    ],
    sources: [],
  },
  {
    slug: "property-owner-portfolios-account-expansion",
    title: "Account expansion for building service companies: find every building an owner or manager runs",
    description: "How to turn one won building into a list of the next ones, by linking buildings to owners, LLCs and property managers through public records.",
    updated: "2026-12-07",
    readMinutes: 5,
    cta: "demo",
    keyFacts: [
      "Owners often hold each building in its own LLC, so portfolios hide behind different names.",
      "Assessor records, state business registries and permits together reveal who really owns and manages a building.",
      "The cheapest new account is the next building of a customer who already trusts you.",
    ],
    blocks: [
      {
        paragraphs: [
          "Account expansion means finding every other building an owner, operator or property manager runs once you win one of them. For building service companies it is the fastest growth there is: the customer already trusts you, the contract terms are known, and one approval can cover several buildings. The work is linking buildings to the companies behind them, because ownership is often spread across many separate LLCs.",
        ],
      },
      {
        heading: "Why portfolios are hard to see",
        paragraphs: [
          "Many commercial owners hold each property in its own entity. A portfolio of twenty buildings can look like twenty unrelated owners in the assessor's file. Property managers add another layer: the manager makes the service decisions, but their name may not appear on the deed at all.",
        ],
      },
      {
        heading: "The records that connect them",
        list: [
          "Assessor and deed records: the owner of record and the mailing address for tax bills, which often repeats across a portfolio.",
          "State business entity registries: the registered agent, the principal office and sometimes the managers of each LLC.",
          "Permits and inspection registrations: the contact or management company listed for the building.",
          "Licensing records for regulated buildings, such as senior living, which name the operator.",
        ],
      },
      {
        heading: "How to build the portfolio view",
        list: [
          "Start with the buildings you already serve.",
          "Pull the owner of record and the tax mailing address for each one.",
          "Find every other property in your territory with the same mailing address or the same registered agent.",
          "Check permits and registrations for the management company on each building.",
          "Mark the buildings you already serve, so the gaps are obvious.",
          "Rank the gaps by any other reason to call: an inspection due, a funded project, a new owner.",
        ],
        ordered: true,
      },
      {
        heading: "How to ask for the next building",
        paragraphs: [
          "Lead with the work you are already doing well and the specific building you would like to quote next. A property manager who is happy with one site is often relieved to standardize vendors across several. Keep it specific: one building, one reason, one next step.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "Our account expansion view links buildings to the owners, operators and managers behind them, marks the ones you already serve and ranks the rest by how ready they are. It runs for clients today, so one won account becomes a list of the next calls.",
        ],
      },
    ],
    faq: [
      { q: "How do I find all the buildings a property owner owns?", a: "Match the owner's tax mailing address and registered agent across assessor and state business records, then confirm with permits and registrations that list the management company." },
      { q: "Who makes service decisions in a managed building?", a: "Usually the property manager or the owner's facilities team, which is why linking buildings to the management company matters as much as the deed." },
    ],
    sources: [],
  },
];
