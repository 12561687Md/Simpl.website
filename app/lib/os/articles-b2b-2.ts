import type { Article } from "./articles";

/**
 * Round 4 articles (2026-12-07), part 2: network and low voltage, government
 * money, and concrete scanning. Same rules as articles.ts.
 */
export const B2B_ARTICLES_2: Article[] = [
  {
    slug: "low-voltage-structured-cabling-leads-from-permits",
    title: "Low-voltage and structured cabling leads: how integrators find projects in building permits",
    description: "Which permits signal structured cabling, security, access control and AV work, how to read them, and how network integrators turn permit data into a weekly call list.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "Commercial permits for new buildings, tenant improvements and electrical or low-voltage work show cabling projects before move-in.",
      "Many jurisdictions publish permit data with the address, the work description, the value and the contractor.",
      "The best window is between permit issue and occupancy, when the tenant is choosing vendors.",
    ],
    blocks: [
      {
        paragraphs: [
          "Low-voltage and structured cabling projects show up first in commercial building permits: new construction, tenant improvements, electrical permits and, in jurisdictions that issue them, separate low-voltage or limited-energy permits. Reading those permits every week tells a network integrator which spaces are being built out, who the owner and general contractor are, and roughly when the tenant will move in and need cabling, Wi-Fi, security, access control and AV.",
          "Permits are the most practical signal for this trade because every build-out needs one. The trick is reading the description field well and acting in the right window.",
        ],
      },
      {
        heading: "The permits worth reading",
        list: [
          "New commercial construction: every new building needs a full low-voltage package.",
          "Tenant improvements and interior alterations: the steady, high-volume source of cabling jobs.",
          "Electrical permits: often list data, fire alarm, security or AV scope in the description.",
          "Low-voltage or limited-energy permits, where a jurisdiction issues them: direct evidence of the work itself.",
          "Change of use or occupancy permits: a new kind of tenant usually means a new network.",
        ],
      },
      {
        heading: "How to read the description field",
        paragraphs: [
          "Permit descriptions are free text written by applicants and clerks, so the same work is described many ways. Search for words such as data, cabling, low voltage, telecom, IT room, server, access control, security, cameras, AV and Wi-Fi, and for tenant names that suggest offices, clinics, schools or labs. Then read the value: a large interior alteration in an office building is a better lead than a small one in a retail bay.",
        ],
      },
      {
        heading: "Timing the call",
        paragraphs: [
          "If the electrical contractor carries the low-voltage scope, the cabling decision may already be made at permit time. But many tenants buy their network, security and AV separately, and they decide close to move-in. Call the general contractor early to ask how low-voltage is being bought, and call the tenant or the owner's project manager as the build-out nears completion.",
        ],
      },
      {
        heading: "A weekly permit routine",
        list: [
          "List the jurisdictions you serve and where each one publishes permits.",
          "Pull new commercial permits every week.",
          "Filter by keywords and by value so only real low-voltage opportunities remain.",
          "Match each permit to the building, the owner, the tenant and the general contractor.",
          "Write the reason: the scope, the value and the expected completion.",
          "Call in the right order, general contractor first, tenant near move-in, and log every answer.",
        ],
        ordered: true,
      },
      {
        heading: "Other reasons to call the same buildings",
        paragraphs: [
          "Permits are one signal among several. E-Rate filings show schools and libraries buying network equipment. Carrier notices about copper line retirement show buildings whose alarm and elevator phone lines need a new path. Contracts ending show accounts that are about to be re-bid. Combine them and the list gets shorter and stronger.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We read permits and the other signals for network integrators every week, match them to buildings and owners, and put the strongest ones on a short morning list with the reason written out. It is the kind of system we built and run for a network integrator today.",
        ],
      },
    ],
    faq: [
      { q: "Do building permits show structured cabling work?", a: "Often, yes. New construction, tenant improvement, electrical and low-voltage permits frequently describe data, security or AV scope, with the address, value and contractor." },
      { q: "When should an integrator call about a permit?", a: "Ask the general contractor early how low-voltage is being bought, then reach the tenant or owner's project manager as the build-out nears completion." },
      { q: "Which keywords find low-voltage permits?", a: "Data, cabling, low voltage, telecom, IT room, server, access control, security, cameras, AV and Wi-Fi are good starting terms." },
    ],
    sources: [],
  },
  {
    slug: "e-rate-form-470-leads-network-integrators",
    title: "E-Rate leads for network integrators: reading USAC Form 470 and Form 471 filings",
    description: "How the E-Rate program works, what Form 470 and Form 471 tell a network integrator, and how to build a pipeline of schools and libraries buying network equipment and services.",
    updated: "2026-12-07",
    readMinutes: 7,
    cta: "demo",
    keyFacts: [
      "E-Rate is the FCC's Schools and Libraries Universal Service Support program, administered by USAC.",
      "Applicants post an FCC Form 470 to open competitive bidding and must wait at least 28 days before choosing a vendor.",
      "Category Two covers internal connections such as switches, wireless access points and cabling inside the building.",
    ],
    blocks: [
      {
        paragraphs: [
          "E-Rate is the FCC's Schools and Libraries Universal Service Support program, administered by the Universal Service Administrative Company, USAC. It discounts internet access and internal network equipment for eligible schools and libraries. Every applicant that wants discounted services must post an FCC Form 470 to open competitive bidding, and later files an FCC Form 471 to request funding. Both filings are public, which makes E-Rate one of the clearest sales signals a network integrator can read.",
        ],
      },
      {
        heading: "The basics an integrator needs",
        list: [
          "Category One covers data transmission and internet access.",
          "Category Two covers internal connections, managed internal broadband services and basic maintenance of internal connections, such as switches, routers, wireless access points and the cabling that connects them.",
          "The funding year runs from July 1 to June 30.",
          "Discounts depend on the applicant's poverty level and whether it is rural, so the share the school pays varies widely.",
          "Service providers need a Service Provider Identification Number, a SPIN, to take part.",
        ],
      },
      {
        heading: "Form 470: the open door",
        paragraphs: [
          "The Form 470 describes what the school or library wants to buy and opens a competitive bidding window. The applicant must wait at least 28 days after posting before choosing a vendor. Many applicants also attach a request for proposals with more detail. For an integrator, a new Form 470 in your territory is an invitation to bid, with a clock attached.",
          "Read the services requested, the attached documents, the contact named and the bid deadline. Respond on time, follow the applicant's instructions exactly, and remember that E-Rate rules require a fair and open competitive process, so keep every contact appropriate to the bidding rules.",
        ],
      },
      {
        heading: "Form 471: what was chosen",
        paragraphs: [
          "The Form 471 is the funding request, filed during a filing window after the vendor is chosen. It shows what the applicant decided to buy, from whom and for how much. Even when you did not win, 471 data tells you which districts buy what, which competitors win them, and when their contracts may come up again.",
        ],
      },
      {
        heading: "Finding the data",
        paragraphs: [
          "USAC makes E-Rate data available through its public tools and open data, including Form 470 and Form 471 information. You can filter by state, by applicant and by category of service. The data is detailed enough to build a weekly list of new 470s in your territory, and a yearly view of what every district bought.",
        ],
      },
      {
        heading: "A pipeline routine",
        list: [
          "Register for a SPIN and learn the program rules before you bid.",
          "Every week, pull new Form 470s in your states and read the attached RFPs.",
          "Note each bid deadline and the 28-day window, and put them on the calendar.",
          "Each funding year, read 471 data to see who bought what and from whom.",
          "Track multi-year contracts, so you know when each district will re-bid.",
          "Pair E-Rate with permits and building projects for the same districts to find non-E-Rate work.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build E-Rate into a network integrator's daily list: new Form 470s in your territory with their deadlines, last year's 471 decisions for each district, and contracts coming up for re-bid, next to the permits and other signals for the same buildings.",
        ],
      },
    ],
    faq: [
      { q: "What is FCC Form 470?", a: "It is the form a school or library posts to open competitive bidding for E-Rate services. The applicant must wait at least 28 days after posting before selecting a vendor." },
      { q: "What is FCC Form 471?", a: "It is the funding request an applicant files after choosing its vendor, showing the services, the provider and the amounts requested." },
      { q: "What does E-Rate Category Two cover?", a: "Internal connections, managed internal broadband services and basic maintenance of internal connections, such as switches, routers, wireless access points and cabling inside the building." },
    ],
    sources: [],
  },
  {
    slug: "copper-pots-line-retirement-sales-reason",
    title: "Copper and POTS line retirement: a timely sales reason for alarm, elevator and network companies",
    description: "Why carrier copper retirements and POTS line changes affect fire alarm communicators, elevator emergency phones and other building lines, and how service companies turn the notices into calls.",
    updated: "2026-12-07",
    readMinutes: 5,
    cta: "demo",
    keyFacts: [
      "Carriers must give public notice of certain network changes, including copper retirement, under FCC rules.",
      "Many buildings still run fire alarm communicators, elevator emergency phones and other critical lines on copper.",
      "A retirement notice covering a building's area is a concrete reason to talk about replacing those lines.",
    ],
    blocks: [
      {
        paragraphs: [
          "Carriers across the country are retiring copper networks and moving away from traditional analog phone lines, often called POTS lines. Under FCC rules, incumbent carriers must give public notice of certain network changes, including planned copper retirements, and those notices are published. Many commercial buildings still depend on copper for fire alarm communicators, elevator emergency phones, security panels, fax lines and building automation. That makes a retirement notice a concrete, dated reason for alarm, elevator and network companies to call the buildings in the affected area.",
        ],
      },
      {
        heading: "Which building lines are at stake",
        list: [
          "Fire alarm communicators that report to a monitoring center.",
          "Elevator emergency phones in each car.",
          "Security and access control panels with dial-out reporting.",
          "Fax lines, gate and door entry phones, and older building automation links.",
        ],
      },
      {
        heading: "Why owners need help",
        paragraphs: [
          "When a copper line goes away, the device on the end of it still has to work and, for life safety equipment, still has to meet code. The replacement path, whether cellular, radio, a managed line replacement service or an IP connection, has to be chosen, installed and tested. Many owners do not know which of their devices sit on copper until something stops working. A service company that brings a clear inventory and a plan is solving a real problem.",
        ],
      },
      {
        heading: "Turning notices into a list",
        list: [
          "Track network change notices for the carriers and areas you serve.",
          "Map each notice to the buildings in its wire centers or service areas.",
          "Prioritize buildings with life safety lines: fire alarm panels and elevators.",
          "Call with the notice, its date and a simple offer: an inventory of every copper line in the building.",
          "Quote replacements by device, and schedule the cutovers before the carrier's date.",
        ],
        ordered: true,
      },
      {
        heading: "What to say",
        paragraphs: [
          "Keep it plain and accurate. Say which carrier filed which notice and when, and that some building lines may be affected. Offer to check. Never claim a specific building will lose service unless you have confirmed it.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We match carrier retirement notices to the buildings in your territory and put those with alarm and elevator lines at the top of your list, with the notice and its date written beside each one.",
        ],
      },
    ],
    faq: [
      { q: "Do carriers have to announce copper retirements?", a: "Yes. FCC rules require incumbent carriers to give public notice of certain network changes, including copper retirement." },
      { q: "Why does POTS retirement matter for elevators?", a: "Many elevator emergency phones still use analog copper lines. When the line goes away, the phone needs a new connection that still meets the applicable code." },
    ],
    sources: [],
  },
  {
    slug: "usaspending-sam-gov-federal-contracts-building-services",
    title: "USAspending.gov and SAM.gov for building service companies: finding federal contract work",
    description: "How elevator, fire, low-voltage and facility service companies use USAspending.gov award data and SAM.gov opportunities to find federal buyers, past awards and upcoming re-competes.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "USAspending.gov is the official source for federal spending data, including contract awards.",
      "SAM.gov is where federal contract opportunities are posted and where vendors register.",
      "Past awards show which agencies buy your work, how they scope it and when contracts may be re-competed.",
    ],
    blocks: [
      {
        paragraphs: [
          "Building service companies can find federal work in two public places. USAspending.gov, the official source for federal spending data, shows contracts that have already been awarded: the agency, the vendor, the place of performance, the amount and the description. SAM.gov is where federal contract opportunities are posted and where vendors register to do business with the government. Read together, they tell you who buys elevator, fire, low-voltage and facility services near you, what they paid, and when the next opportunity is likely.",
        ],
      },
      {
        heading: "What USAspending.gov tells you",
        list: [
          "Which agencies and installations buy your kind of work in your territory.",
          "Who won each award and for how much.",
          "The period of performance, which hints at when a service contract may be re-competed.",
          "The industry codes used, such as NAICS 238290 for other building equipment contractors, which includes elevator installation, and NAICS 238210 for electrical and other wiring installation.",
        ],
      },
      {
        heading: "What SAM.gov tells you",
        paragraphs: [
          "SAM.gov lists contract opportunities, including presolicitation notices, sources sought notices and solicitations. A sources sought notice is especially useful: the agency is still learning about the market and planning how to buy, which is the federal equivalent of being early. To bid, your company needs an active registration in SAM.gov.",
        ],
      },
      {
        heading: "How to search well",
        list: [
          "Search awards by place of performance in your states, not only by keyword.",
          "Try several descriptions: elevator maintenance, elevator modernization, fire alarm, sprinkler inspection, structured cabling, access control.",
          "Filter by the NAICS codes your competitors use, then read the descriptions.",
          "Note the period of performance end dates and work back to when planning will start.",
          "Watch SAM.gov for sources sought and presolicitation notices from the same offices.",
        ],
        ordered: true,
      },
      {
        heading: "What an award does not show",
        paragraphs: [
          "A signed award is not an open bid. It shows past demand and price, not a current opportunity. Descriptions can be short or vague, and one award can cover many buildings. Use awards to learn the buyer, then watch for the next opportunity.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We read federal awards and opportunities for your trade and territory on a schedule and add them to the same daily list as your state and local signals, with end dates turned into re-compete reminders.",
        ],
      },
    ],
    faq: [
      { q: "What is USAspending.gov?", a: "It is the official source for federal spending data, including contract awards, searchable by agency, recipient, location and description." },
      { q: "What is SAM.gov used for?", a: "SAM.gov is where federal contract opportunities are posted and where companies register to do business with the federal government." },
      { q: "Which NAICS code covers elevator work?", a: "Elevator installation falls under NAICS 238290, other building equipment contractors." },
    ],
    sources: [],
  },
  {
    slug: "capital-budgets-cip-leads-building-services",
    title: "State and county capital budgets and CIPs: a lead source building service companies overlook",
    description: "How to read capital budgets and capital improvement programs for elevator, fire, low-voltage, roofing and mechanical projects, and how early each line lets you start the conversation.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "Capital budgets fund specific projects for a fiscal year; capital improvement programs plan them several years ahead.",
      "Each line names the building or program, the amount and the year.",
      "Design money signals a consultant hire; construction money signals a bid.",
    ],
    blocks: [
      {
        paragraphs: [
          "State capital budgets and county or city capital improvement programs list public building projects by name, amount and year, often long before a bid appears. A capital budget funds specific projects for one fiscal year. A capital improvement program, usually covering six years, plans them ahead. For building service companies these documents are a free, early, reliable lead source: every line is a public owner saying in writing that it will spend money on a building.",
          "For an example of what one looks like, Maryland's enacted FY2027 capital budget names 8 elevator projects across state buildings, and Montgomery County's approved capital program sets aside money to modernize its own elevators across six fiscal years.",
        ],
      },
      {
        heading: "What to look for",
        list: [
          "Elevator modernization or replacement lines.",
          "Fire alarm, sprinkler and life safety upgrades.",
          "Building systems renewal, which often bundles mechanical, electrical, roofing and elevators.",
          "School construction programs, which fund additions and renovations school by school.",
          "Technology and network infrastructure lines for public buildings.",
        ],
      },
      {
        heading: "Read the stage, not only the amount",
        paragraphs: [
          "Many budgets split projects into planning, design and construction. Planning money means the owner is defining the need. Design money means an architect or engineer is being hired, and the specification will be written soon. Construction money means a bid is near. The earlier the stage, the more a conversation can shape the outcome.",
        ],
      },
      {
        heading: "Who to call",
        paragraphs: [
          "For state projects, the agency that owns the building or the state's general services or facilities department usually runs the work. For counties, it is the facilities or capital projects office. For schools, it is the district's facilities or construction office. Board and council minutes often name the consultant hired for a project, who is worth knowing too.",
        ],
      },
      {
        heading: "A yearly and weekly rhythm",
        list: [
          "Each budget season, read the proposed and enacted capital budgets for your states.",
          "Read the CIP for every county, city and school system in your territory.",
          "Pull every line that touches your trade, with the building, amount, year and stage.",
          "Put each one on a calendar by the stage you expect next.",
          "Watch board agendas and procurement sites weekly for the consultant hire and the bid.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We read capital budgets and CIPs for your trade and territory, turn every relevant line into a dated reason to call, and keep it on your team's list until the bid is out and decided.",
        ],
      },
    ],
    faq: [
      { q: "What is a CIP?", a: "A capital improvement program is a multi-year plan, often six years, listing a government's planned capital projects with their costs and timing." },
      { q: "Are capital budgets public?", a: "Yes. State capital budgets and local capital programs are public documents, usually posted by the budget office." },
      { q: "When should I call about a budget line?", a: "As early as the planning or design stage, when the owner is still defining the scope." },
    ],
    sources: [],
  },
  {
    slug: "gpr-concrete-scanning-leads-permits-filed-plans",
    title: "GPR and concrete scanning leads: finding projects in permits and filed plans before coring starts",
    description: "How ground penetrating radar and concrete scanning companies find work early, using building permits, filed plans, tenant improvements and utility projects, and why private locating is a separate need.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "demo",
    keyFacts: [
      "Concrete scanning is needed before cutting, coring or anchoring into slabs and walls, to locate rebar, post-tension cables and conduit.",
      "The national 811 call-before-you-dig system covers public utilities, not private lines on the property.",
      "Permits for renovations, tenant improvements and new trades work are the earliest public sign scanning will be needed.",
    ],
    blocks: [
      {
        paragraphs: [
          "Ground penetrating radar and concrete scanning companies find their best leads in building permits and filed plans. Any project that cuts, cores, saws or anchors into existing concrete needs to know where rebar, post-tension cables, conduit and other embedded objects are before the work starts. Renovation permits, tenant improvements, new mechanical, plumbing and electrical work, and site projects all point to scanning or private utility locating work, weeks before the first core is drilled.",
        ],
      },
      {
        heading: "Who actually buys scanning",
        paragraphs: [
          "Scanning is usually bought by the trade that has to cut or drill: the plumber running a new line through a slab, the electrician coring for conduit, the mechanical contractor anchoring equipment, or the general contractor on a renovation. That means the lead is the project, but the buyer is often a subcontractor. Read the permit for the project, then reach the contractors on it.",
        ],
      },
      {
        heading: "Permits that point to scanning work",
        list: [
          "Interior alterations and tenant improvements in existing concrete buildings.",
          "Plumbing permits for new lines, restrooms or kitchens on upper floors.",
          "Electrical permits that add circuits, panels or equipment.",
          "Mechanical permits for rooftop or floor-mounted equipment.",
          "Site and civil work, where private utility locating is needed alongside public 811 locates.",
          "Structural repairs and post-tension slab work in parking garages.",
        ],
      },
      {
        heading: "Private locating is a separate need",
        paragraphs: [
          "The national 811 system notifies public utility owners to mark their lines. It does not cover private lines on the property, such as lines between buildings, to parking lot lighting or to outbuildings. That gap is where private utility locating companies work. Site projects on campuses, hospitals, schools and industrial properties are strong leads for this reason.",
        ],
      },
      {
        heading: "Turning permits into steady work",
        list: [
          "Pull new permits in your counties every week, filtered for work in existing concrete buildings.",
          "Note the address, the scope and the contractors named on each permit.",
          "Call the contractors who will cut or drill, not only the owner.",
          "Keep a list of contractors who use scanning often, and stay in touch with them.",
          "Send a clear report after every job: a fast, professional report wins the next call.",
        ],
        ordered: true,
      },
      {
        heading: "The report is part of the product",
        paragraphs: [
          "For scanning companies, the field report matters almost as much as the scan. Contractors want a clear, marked-up report quickly. A report drafted from the tech's photos, scans and notes, ready for a person to check and send the same day, wins repeat work and gives evenings back.",
        ],
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build two things for scanning and locating companies: a weekly list of permits and projects that will need scanning, matched to the contractors on each, and field report drafting that turns photos and notes into a finished report for a person to approve.",
        ],
      },
    ],
    faq: [
      { q: "Does 811 locate private utilities?", a: "No. The 811 system notifies public utility owners. Private lines on a property need a private locating service." },
      { q: "Which permits lead to concrete scanning work?", a: "Interior alterations, tenant improvements, plumbing, electrical and mechanical permits in existing concrete buildings, plus structural and garage repairs." },
      { q: "Who usually hires a concrete scanning company?", a: "The trade that will cut or drill, such as a plumber, electrician or mechanical contractor, or the general contractor on the project." },
    ],
    sources: [],
  },
];
