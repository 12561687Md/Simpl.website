import type { Article } from "./articles";

/**
 * Round 4 articles (2026-12-07), part 3: renewals, being found, and how the
 * work is done. Same rules as articles.ts.
 */
export const B2B_ARTICLES_3: Article[] = [
  {
    slug: "service-contract-renewal-calendar",
    title: "Service contract renewal calendars: how building service companies stop losing renewals",
    description: "Why renewals slip, which dates to track for every customer, and how to set reminders early enough to renew, re-price or re-bid on your terms.",
    updated: "2026-12-14",
    readMinutes: 5,
    cta: "audit",
    keyFacts: [
      "Most lost renewals are not lost on price; they are lost because nobody called early enough.",
      "Track contract end dates, notice windows, inspection dates and certificate dates in one place.",
      "A reminder is only useful if it arrives before the notice window opens.",
    ],
    blocks: [
      {
        paragraphs: [
          "A service contract renewal calendar tracks every contract end date, notice window, inspection and certificate date your company depends on, and reminds the right person early enough to act. For elevator, fire, low-voltage and facility service companies, renewals are the base of the business. Most lost renewals are not lost on price. They are lost because the date passed quietly, a competitor called first, or the customer's notice window closed before anyone noticed.",
        ],
      },
      {
        heading: "The dates worth tracking",
        list: [
          "Contract end date for every service agreement.",
          "Notice window: how many days before the end either side must give notice to cancel or change terms.",
          "Automatic renewal terms and any price escalation dates.",
          "Inspection, test and certificate dates tied to the equipment you service.",
          "Warranty end dates on installations, which often open a service conversation.",
          "Public contract end dates for government accounts, which lead to a re-bid.",
        ],
      },
      {
        heading: "Why spreadsheets fail",
        paragraphs: [
          "Most companies start with a spreadsheet. It works until the person who owns it is busy, out or gone. Dates sit in contract PDFs nobody opens, the reminder never fires, and renewals depend on memory. A calendar that reads the dates once, reminds people on its own and shows what is coming each month removes that risk.",
        ],
      },
      {
        heading: "How early is early enough",
        paragraphs: [
          "Work back from the notice window, not from the end date. If a contract needs 90 days' notice, the conversation should start well before that, so there is time to review the service history, propose changes and agree terms. For public contracts, start when the agency begins planning the next procurement, which is often months before the end date.",
        ],
      },
      {
        heading: "Setting it up",
        list: [
          "Gather every active contract and pull the dates above from each one.",
          "Agree who owns each account and who gets each reminder.",
          "Set reminders at fixed points before each notice window.",
          "Attach the service history, so the renewal conversation starts with proof of good work.",
          "Review the next quarter's renewals in one short meeting every month.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build renewal calendars for service companies: every contract, inspection and certificate date gathered from your contracts and your systems in one place, with reminders early enough to act. It is what we build for you, set up around how your team already works.",
        ],
      },
    ],
    faq: [
      { q: "What is a notice window in a service contract?", a: "It is the period before the end date by which either side must give notice to cancel or change terms. Missing it can trigger an automatic renewal or lose the chance to renegotiate." },
      { q: "How far ahead should renewal reminders go out?", a: "Well before the notice window opens, so there is time to review the account and agree terms." },
    ],
    sources: [],
  },
  {
    slug: "answer-engines-geo-aeo-building-service-companies",
    title: "How answer engines choose building service companies: GEO and AEO for commercial contractors",
    description: "What generative engine optimization and answer engine optimization mean for elevator, fire, low-voltage and facility service companies, and the practical steps that make your company the one an answer engine names.",
    updated: "2026-12-07",
    readMinutes: 7,
    cta: "audit",
    keyFacts: [
      "Answer engines such as ChatGPT, Perplexity, Gemini and Google's AI Overviews answer questions directly and name a few companies.",
      "They lean on clear, specific, consistent information about a company across its site, its profiles and the wider web.",
      "Answer-first pages, structured data and consistent business details make a company easier to cite.",
    ],
    blocks: [
      {
        paragraphs: [
          "Answer engines, the assistants and search features that answer a question directly instead of listing links, now shape how buyers find commercial service companies. When a facilities director asks one for an elevator modernization contractor in their region, it names a few companies. Generative engine optimization, GEO, and answer engine optimization, AEO, are the work of making your company one of those names: clear pages that answer real questions, consistent business details everywhere, structured data, and a reputation the wider web confirms.",
          "None of this replaces good search engine optimization. It builds on it. The same clarity that helps a buyer read your site helps an answer engine describe you correctly.",
        ],
      },
      {
        heading: "What answer engines appear to rely on",
        list: [
          "Your own website: what you do, for whom, where, in plain words.",
          "Your business profiles, such as Google Business Profile, LinkedIn and industry directories.",
          "Mentions of your company on other sites: associations, news, project announcements, partners.",
          "Reviews and ratings where they exist.",
          "Structured data that states your organization, services and answers in a machine-readable way.",
        ],
      },
      {
        heading: "1. Write answer-first pages",
        paragraphs: [
          "Every service page should answer one clear question in its first paragraph: what the service is, who it is for, and where you provide it. Follow with specifics: the equipment you service, the codes you work to, the building types you serve and the areas you cover. Vague pages are hard to quote. Specific ones are easy.",
        ],
      },
      {
        heading: "2. Build pages around real buyer questions",
        paragraphs: [
          "Facilities directors and property managers ask concrete questions: how often elevators must be inspected, what NFPA 25 requires, when to start a contract renewal, what to do when copper lines are retired. A useful article that answers each one well, with your company's experience behind it, is the kind of page answer engines cite.",
        ],
      },
      {
        heading: "3. Keep your details identical everywhere",
        paragraphs: [
          "Your company name, phone, service area and services should read the same on your site, your profiles and directories. Inconsistent details make it harder for any system to be confident about who you are.",
        ],
      },
      {
        heading: "4. Add structured data",
        paragraphs: [
          "Schema.org markup for your Organization, each Service, FAQ pages and articles states the facts in a form machines read directly. It does not guarantee a mention, but it removes guesswork.",
        ],
      },
      {
        heading: "5. Earn mentions that confirm you",
        paragraphs: [
          "Association memberships, project announcements, manufacturer partner listings and local business coverage all confirm your company exists and does what it says. Each is a signal from outside your own site.",
        ],
      },
      {
        heading: "A checklist to start this month",
        list: [
          "Rewrite your top five service pages so the first paragraph answers the main question.",
          "Add an FAQ to each page with the questions customers really ask.",
          "Check that your name, phone and service area match everywhere.",
          "Add Organization, Service, FAQPage and Article structured data.",
          "Publish one useful article a week on a real buyer question in your trade.",
          "Ask satisfied customers for reviews on the profiles buyers use.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build and run the pages, profiles and structured data behind this for commercial service companies, and we write the articles your buyers are already asking about, so your company is easier to find and easier to recommend.",
        ],
      },
    ],
    faq: [
      { q: "What is GEO?", a: "Generative engine optimization is the work of making a company clear and credible enough that answer engines describe and recommend it correctly." },
      { q: "What is AEO?", a: "Answer engine optimization is writing and structuring content so it directly answers the questions buyers ask, making it easy for answer engines and search features to quote." },
      { q: "Does structured data help answer engines?", a: "It states facts about your company, services and answers in a machine-readable way. It does not guarantee a mention, but it removes guesswork." },
    ],
    sources: [],
  },
  {
    slug: "local-seo-commercial-building-service-companies",
    title: "Local SEO for commercial building service companies: how B2B contractors get found by facilities buyers",
    description: "A practical local SEO plan for elevator, fire protection, low-voltage and facility service companies that sell to property managers, owners and facilities directors, not homeowners.",
    updated: "2026-12-07",
    readMinutes: 6,
    cta: "audit",
    keyFacts: [
      "Commercial buyers search by service, building type and region, not only by city.",
      "Service-area pages, trade-specific service pages and a complete Google Business Profile do most of the work.",
      "Proof of commercial work, such as project pages and building types served, matters more than generic reviews.",
    ],
    blocks: [
      {
        paragraphs: [
          "Local SEO for commercial building service companies is about being found by facilities directors, property managers and owners when they search for a specific service in their region. That means service pages for each trade and building type, pages for the areas you actually cover, a complete Google Business Profile, consistent business details, and proof of commercial work. It is a different job from residential local SEO, because the buyer, the search terms and the decision process are different.",
        ],
      },
      {
        heading: "How commercial buyers search",
        list: [
          "By service and building type: elevator maintenance for office buildings, fire sprinkler inspection for warehouses.",
          "By region more than by town: a metro area, a county or a state.",
          "By compliance need: annual inspection, five-year test, code upgrade.",
          "By urgency: emergency service, after-hours support.",
        ],
      },
      {
        heading: "1. One page per service",
        paragraphs: [
          "Give every service its own page: maintenance, repair, modernization, inspection and testing, monitoring, installation. Each page should say what the service is, the equipment and codes involved, the building types you serve and the areas you cover. A single services page that lists everything ranks for nothing in particular.",
        ],
      },
      {
        heading: "2. Service-area pages that are real",
        paragraphs: [
          "Create pages for the regions you really serve, with something specific to each: the building types common there, the local code authority, the response times you offer. Thin pages that swap only the city name do little and can hurt.",
        ],
      },
      {
        heading: "3. A complete Google Business Profile",
        paragraphs: [
          "Choose the most accurate primary category, add secondary categories for each service, set your service area, list your services, add real photos of commercial work and keep hours current. Many commercial service companies are service-area businesses without a public storefront, which Google supports.",
        ],
      },
      {
        heading: "4. Show commercial proof",
        paragraphs: [
          "Project pages, building types served, certifications, manufacturer relationships and association memberships matter to commercial buyers. Describe the work and the result where you can, with permission.",
        ],
      },
      {
        heading: "5. Make it easy to act",
        paragraphs: [
          "Put a clear phone number and a short form on every page, and say what happens next. Commercial buyers are busy; a clear next step converts better than a clever one.",
        ],
      },
      {
        heading: "A 30-day starting plan",
        list: [
          "Audit your current pages and list every service and region you really cover.",
          "Write one page per service, answer-first, with an FAQ.",
          "Complete your Google Business Profile and match your details everywhere.",
          "Add three project pages with real commercial work.",
          "Add structured data for your organization, services and FAQs.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build and run the service pages, profiles and content commercial buyers search for, alongside the market intelligence that finds the buildings about to buy, so your company is found and your team is already calling.",
        ],
      },
    ],
    faq: [
      { q: "Is local SEO different for commercial contractors?", a: "Yes. Commercial buyers search by service, building type and region, and they weigh proof of commercial work, so pages need to be organized around those terms." },
      { q: "Can a service-area business have a Google Business Profile?", a: "Yes. Google supports service-area businesses that serve customers at their locations, with the address hidden and a service area set instead." },
    ],
    sources: [],
  },
  {
    slug: "public-records-call-list-vs-bought-lead-list",
    title: "Public-records call list vs a bought lead list: which one builds a commercial sales pipeline",
    description: "The difference between a list of contacts and a list of reasons, and why building service sales teams book more meetings from a short list built on dated public records.",
    updated: "2026-12-07",
    readMinutes: 5,
    cta: "demo",
    keyFacts: [
      "A bought lead list tells you who exists; a public-records list tells you who has a reason to buy now.",
      "A short list with a dated reason on every row is easier to finish and easier to defend.",
      "The reason, not the contact, is what earns the first ten seconds of a call.",
    ],
    blocks: [
      {
        paragraphs: [
          "A bought lead list gives you contacts: names, titles, emails and phone numbers for companies that fit a filter. A call list built from public records gives you reasons: one dated fact per building that says why it may need you now, such as a failed inspection, a funded project, a permit, a contract ending or a new owner. For commercial building service sales, the reason is what earns the first ten seconds of a call, which is why a short list of reasons usually builds a better pipeline than a long list of contacts.",
        ],
      },
      {
        heading: "What a lead list is good for",
        paragraphs: [
          "Lead lists are fast and broad. They are useful for awareness campaigns, for mapping a new market and for finding a contact once you know which building matters. They are weak at telling you when to call. Every company on the list looks equally ready, so reps either call everyone or call no one.",
        ],
      },
      {
        heading: "What a public-records list adds",
        list: [
          "A date: the reason happened at a known time, so you know it is fresh.",
          "A source: the rep can say where the fact comes from.",
          "A rank: buildings with stronger or newer reasons go to the top.",
          "A conversation: the first line of the call writes itself.",
        ],
      },
      {
        heading: "Why shorter wins",
        paragraphs: [
          "A list of a few dozen buildings with real reasons gets finished. A list of thousands with no reasons gets sampled and abandoned. Finishing the list matters because follow-up is where commercial deals are won. A short list also keeps your team's credibility: every call is about something true.",
        ],
      },
      {
        heading: "Use both, in the right order",
        list: [
          "Start from the reason: the public record that says a building may need you.",
          "Find the right company and role behind the building.",
          "Only then find the contact details, from a list or a lookup.",
          "Call with the reason, then follow up on a schedule.",
        ],
        ordered: true,
      },
      {
        heading: "How our team helps",
        paragraphs: [
          "We build and run the short list for you: the buildings in your territory with a dated reason to buy, ranked by readiness, with the reason and the record behind it written out every morning.",
        ],
      },
    ],
    faq: [
      { q: "Is buying a lead list a waste of money?", a: "Not always. Lead lists help map a market and find contacts. They are weak at timing, which is what public records add." },
      { q: "What is a reason to call?", a: "One dated, sourced fact about one building that suggests it may need your service now, such as an inspection result, a funded project or a new owner." },
    ],
    sources: [],
  },
  {
    slug: "what-a-market-intelligence-partner-does",
    title: "What a market intelligence partner does for a commercial building service company",
    description: "A plain explanation of market intelligence for building service companies: what it watches for, what your team gets every morning, how it connects to your CRM, and what it does not do.",
    updated: "2026-12-14",
    readMinutes: 5,
    cta: "demo",
    keyFacts: [
      "A market intelligence partner finds the buildings in your trade and territory with a dated reason to buy, and ranks them.",
      "The output is a short daily list with the reason, the date and an account brief behind each building.",
      "The partner builds, runs and improves the system; your team calls.",
    ],
    blocks: [
      {
        paragraphs: [
          "A market intelligence partner for a commercial building service company watches for the moments that start a buying cycle in your trade and territory, such as inspections coming due, funded projects, new construction, contracts ending and ownership changes, and turns them into a short, ranked list of buildings with a dated reason to buy from you. It builds and runs the system, keeps the list current, and hands your sales team the list every morning, along with a brief on each account and the next step in your CRM.",
        ],
      },
      {
        heading: "What it watches for",
        list: [
          "Equipment inspections and certificates that failed or are coming due.",
          "Capital projects that just got funded.",
          "New construction and renovations, before the work starts.",
          "Government contracts ending and open bids.",
          "Buildings that changed hands.",
          "Moments specific to your trade, such as a school network contract ending for an integrator, or a senior living community cited for fire safety for a life safety supplier.",
        ],
      },
      {
        heading: "What your team gets",
        list: [
          "A short list every morning, ranked by how ready each building is.",
          "The reason written in one sentence, with its date and the proof behind it.",
          "A one-page brief per account: what the building has, who runs it, what else that owner runs.",
          "Notes, outcomes and next steps kept with the account in your CRM.",
        ],
      },
      {
        heading: "What it does not do",
        paragraphs: [
          "It does not invent leads, estimate facts or pad the list to look bigger. It does not close the deal; your team does. And it does not replace your relationships. It tells your reps where to spend their time and gives them something true to say.",
        ],
      },
      {
        heading: "How it gets set up",
        list: [
          "One call to agree your trade, your territory and the signals that start a buying cycle for you.",
          "Our team builds your market and checks a sample by hand.",
          "Your team signs in to a private portal under your name.",
          "Every week the system gets better, with plain notes on what changed.",
        ],
        ordered: true,
      },
      {
        heading: "Who it is for",
        paragraphs: [
          "Elevator service and modernization companies, fire and life safety contractors, network and low-voltage integrators, concrete scanning and locating companies, and suppliers to senior living: any company that sells to commercial buildings and wins more when it calls first.",
        ],
      },
    ],
    faq: [
      { q: "Is market intelligence the same as a lead list?", a: "No. A lead list gives contacts. Market intelligence gives dated, checked reasons a building may need you now, ranked by readiness." },
      { q: "Do we have to change our CRM?", a: "No. The list and its notes connect to the CRM you already use." },
      { q: "How current is the data?", a: "We refresh it on a schedule, so reasons that stop being true come off and new ones go on with their date." },
    ],
    sources: [],
  },
];
