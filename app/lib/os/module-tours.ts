/**
 * The module pages, round 12-16 (Matt: "unboring these pages"). One entry per
 * module in lib/os/modules.ts:
 *
 *   hero    the About-page hero pattern (photo, crumbs, H1, H2), with its own
 *           photo, crop, alignment, shade and entrance so no two look stamped.
 *   tour    a step-through the visitor clicks: one real moment, start to
 *           finish. Screens are SAMPLES and say so; no client names, no
 *           results, no prices.
 *   before  what the work looks like without the module (the "Today" side of
 *           the toggle). The "With Simpl" side is the module's own gets.
 *   close   the question the closing band asks.
 *
 * Every sentence here restates what modules.ts and faq.ts already promise.
 * Nothing new is claimed. No status badges in this copy.
 */
import type { ImgKey } from "./images";

export type ScreenIcon =
  | "phone" | "notes" | "ticket" | "bell" | "mail" | "map" | "gauge" | "file"
  | "calendar" | "building" | "list" | "check" | "camera" | "printer" | "users" | "sun";

export interface TourScreen {
  icon: ScreenIcon;
  title: string;
  /** A short state pill on the card, e.g. "Urgent". */
  tag?: string;
  rows: [string, string][];
}

export interface TourStep {
  /** Short label on the step button (a time or a word). */
  label: string;
  title: string;
  text: string;
  screen: TourScreen;
}

export interface ModuleTour {
  /** "What we ___ for your ___": the section right under the hero. */
  verb: string;
  team: string;
  hero: {
    k: ImgKey;
    /** CSS object-position for the photo crop. */
    pos?: string;
    align: "left" | "center" | "right";
    shade: "left" | "right" | "bottom" | "center";
    size?: "xl" | "lg";
    motion: "zoom" | "pan" | "drift";
    h1: string;
    hl: string;
    lede: string;
  };
  /** Portrait photo beside the "what we do" copy (defaults to the module photo). */
  photo?: ImgKey;
  tourTitle: string;
  tourHl: string;
  tourLede: string;
  steps: TourStep[];
  before: { title: string; text: string }[];
  close: { title: string; text: string };
}

export const TOURS: Record<string, ModuleTour> = {
  /* ── GROWTH ─────────────────────────────────────────────────────────── */
  "market-intelligence": {
    verb: "map", team: "sales team",
    hero: {
      k: "stepMap", pos: "center 60%", align: "left", shade: "left", size: "xl", motion: "zoom",
      h1: "Market intelligence for building service companies:",
      hl: "every building that could buy from you, on one map.",
      lede: "Your whole territory, built for your trade and your state, with the owner behind every building. We build it, keep it current and run it for you.",
    },
    tourTitle: "From a blank territory to", tourHl: "your whole market",
    tourLede: "Click through how we build it. Every screen is a sample.",
    steps: [
      { label: "Your trade", title: "We start with your trade and your state", text: "On the first call we agree which moments move sales in your trade and your state.", screen: { icon: "notes", title: "Your setup", rows: [["Trade", "Elevator service"], ["State", "Your state"], ["Signals", "Inspections, permits, contracts"]] } },
      { label: "Every building", title: "We load every building that fits", text: "Every building that fits your trade, by county and ZIP code, with the owner or operator behind it.", screen: { icon: "map", title: "Your market", rows: [["View", "By county and ZIP code"], ["Each pin", "A building that fits your trade"], ["Behind it", "The owner or operator"]] } },
      { label: "Checked", title: "A person checks it first", text: "Our team loads, matches and cleans every building, then checks a sample by hand before you see it.", screen: { icon: "check", title: "Quality check", tag: "Checked", rows: [["Match", "Building to owner"], ["Checked by", "Our team, by hand"], ["Shown to you", "Only after it passes"]] } },
      { label: "This week", title: "It stays this week's market", text: "It refreshes on a schedule, so the market you see is this week's, not last year's.", screen: { icon: "calendar", title: "Kept current", rows: [["Refresh", "On a schedule"], ["New buildings", "Added as they appear"], ["Old facts", "Taken off"]] } },
    ],
    before: [
      { title: "A list from years ago", text: "Bought or exported once, full of buildings that closed and owners who sold." },
      { title: "Every rep's own spreadsheet", text: "Nobody sees the whole market, and the same building gets called twice." },
      { title: "Territory by feel", text: "Where to look gets decided on habit, not on the buildings actually there." },
    ],
    close: { title: "How many buildings in your territory fit your trade?", text: "On one 30 minute call we open your market and show you where the work is." },
  },

  "buying-signals": {
    verb: "watch", team: "sales team",
    hero: {
      k: "stepSpot", pos: "center 35%", align: "right", shade: "right", size: "lg", motion: "pan",
      h1: "Buying signals for building service sales teams:",
      hl: "know which buildings are about to buy, and why.",
      lede: "A failed inspection, a funded project, a permit, a contract ending or a new owner. We find the dated reason and put the most ready buildings at the top of your list.",
    },
    tourTitle: "One signal, from the building to", tourHl: "your rep's first line",
    tourLede: "Step through one buying signal. The screens are samples.",
    steps: [
      { label: "The event", title: "Something changes at a building", text: "A failed inspection, a funded project, a permit, a contract ending or a new owner. Each one starts a buying cycle.", screen: { icon: "building", title: "New event", tag: "New", rows: [["Building", "Sample office tower"], ["Event", "Failed inspection"], ["Date", "Dated, never guessed"]] } },
      { label: "The proof", title: "The reason is written out", text: "Each building carries the reason in plain words with the proof attached, so nobody has to take it on faith.", screen: { icon: "file", title: "Reason to call", rows: [["Reason", "One plain sentence"], ["Proof", "Attached to the account"], ["Checked", "By our team"]] } },
      { label: "The score", title: "It gets a readiness score", text: "Every building is scored 0 to 100, so the most ready ones sit at the top of the list.", screen: { icon: "gauge", title: "Readiness", tag: "Top of list", rows: [["Scale", "0 to 100"], ["Ranked by", "How ready it is"], ["Updated", "When something changes"]] } },
      { label: "The call", title: "Your rep opens with a fact", text: "New signals land on your team's list every morning, ranked, so your rep opens with a fact instead of a pitch.", screen: { icon: "phone", title: "This morning's list", rows: [["First call", "The most ready building"], ["Opening line", "The reason, with its date"], ["Pitch", "Not needed"]] } },
      { label: "Kept honest", title: "It comes off when it stops being true", text: "A signal that stops being true comes off the list. We never pad it to look bigger.", screen: { icon: "check", title: "List cleanup", rows: [["Old signal", "Taken off"], ["Your list", "Only what is true"], ["Padding", "Never"]] } },
    ],
    before: [
      { title: "Hearing about it last", text: "By the time word reaches you, the building already has three quotes." },
      { title: "Calls with no reason", text: "Reps open with a pitch, and the building manager is gone in a minute." },
      { title: "A list that only grows", text: "Old leads never leave, so nobody trusts the list." },
    ],
    close: { title: "Which buildings in your territory have a reason to call you this month?", text: "On one 30 minute call our team shows you the buildings in your market with a dated reason to buy." },
  },

  "call-lists": {
    verb: "prepare", team: "sales team",
    hero: {
      k: "stepCall", pos: "center 40%", align: "center", shade: "center", size: "lg", motion: "drift",
      h1: "Daily call lists for building service sales reps:",
      hl: "a short list every morning, with what to say.",
      lede: "Ranked by how ready each account is, with a one-page brief on every building: why now, what it has and who runs it.",
    },
    tourTitle: "One rep's morning,", tourHl: "call by call",
    tourLede: "Click through a rep's morning. The screens are samples.",
    steps: [
      { label: "First thing", title: "The list is waiting", text: "Short enough to work through before lunch, ranked by how ready each account is.", screen: { icon: "list", title: "Today's calls", rows: [["Length", "Short enough to finish"], ["Order", "Most ready first"], ["Territory", "Your branch only"]] } },
      { label: "The brief", title: "One page per account", text: "Why now, what is in the building and who runs it, on one page your rep can read in a minute.", screen: { icon: "file", title: "Account brief", rows: [["Why now", "The dated reason"], ["The building", "What it has"], ["Who decides", "Who runs it"]] } },
      { label: "The call", title: "Open with the reason", text: "Your rep leads with the fact on the brief, not a pitch, and knows the next move before dialing.", screen: { icon: "phone", title: "On the call", tag: "Live call", rows: [["Open with", "The reason to call"], ["Ask for", "The next step"], ["Time to prep", "About a minute"]] } },
      { label: "The notes", title: "Notes stay with the account", text: "Notes and outcomes stay with the account, so whoever calls next picks up where the last call ended.", screen: { icon: "notes", title: "Call notes", rows: [["Outcome", "Saved to the account"], ["Next step", "On the record"], ["Lost in an inbox", "Never"]] } },
      { label: "Print it", title: "Branded for your company", text: "Print or export any brief to Word under your company's name, ready for a site visit.", screen: { icon: "printer", title: "Export", rows: [["Format", "Print or Word"], ["Branding", "Your company's name"], ["Use", "Visits and meetings"]] } },
    ],
    before: [
      { title: "Mornings spent hunting", text: "Reps build their own list before they can make a single call." },
      { title: "Calls with nothing to say", text: "No reason and no context, so the call ends in under a minute." },
      { title: "Notes nobody can find", text: "What the last rep learned lives in an inbox or a notebook." },
    ],
    close: { title: "What would your reps call on tomorrow morning?", text: "On one 30 minute call we show you the list your team would start with." },
  },

  "crm-follow-up": {
    verb: "build", team: "sales team",
    hero: {
      k: "stepRun", pos: "center 30%", align: "left", shade: "bottom", size: "lg", motion: "zoom",
      h1: "CRM follow-up for building service sales teams:",
      hl: "every call logged, every next step on the calendar.",
      lede: "We connect your call list to the CRM you already use, so accounts, notes and follow-ups land on their own and no account goes quiet.",
    },
    tourTitle: "What it looks like", tourHl: "once we build it",
    tourLede: "Step through one account after a call. The screens are samples.",
    steps: [
      { label: "After the call", title: "The account is already there", text: "New accounts and their reasons land in your CRM with the proof attached.", screen: { icon: "building", title: "New account", rows: [["Source", "Your call list"], ["Reason", "Attached"], ["Typed in by hand", "No"]] } },
      { label: "Next step", title: "The follow-up sets itself", text: "After a call, the next step goes on the rep's calendar with a due date.", screen: { icon: "calendar", title: "Follow-up", tag: "Scheduled", rows: [["Task", "Call back with a quote"], ["Owner", "The rep who called"], ["Due", "A set date"]] } },
      { label: "Watched", title: "Nothing goes quiet", text: "Accounts with no next step are flagged before they slip.", screen: { icon: "bell", title: "Needs a next step", tag: "Flagged", rows: [["Account", "Sample property group"], ["Next step", "None set"], ["Flagged to", "The rep and the manager"]] } },
      { label: "Every week", title: "We keep it running", text: "Your stages, your fields, your reps. We watch it, fix it and improve it every week.", screen: { icon: "check", title: "Weekly check", rows: [["Your CRM", "The one you use now"], ["Your process", "Unchanged"], ["Upkeep", "Ours"]] } },
    ],
    before: [
      { title: "Typing it in later", text: "Or not at all. The CRM is only as good as Friday afternoon." },
      { title: "Follow-ups from memory", text: "The next step lives in a rep's head until it does not." },
      { title: "Deals that go quiet", text: "Nobody notices an account stalled until a competitor has it." },
    ],
    close: { title: "How many accounts in your CRM have no next step today?", text: "On one 30 minute call we look at how your team follows up and what we would connect first." },
  },

  "account-expansion": {
    verb: "find", team: "sales team",
    hero: {
      k: "heroFacade", pos: "center 50%", align: "right", shade: "right", size: "xl", motion: "drift",
      h1: "Account expansion for building service companies:",
      hl: "win one building, see every building that owner runs.",
      lede: "Every building an owner, operator or manager runs in your territory, on one screen, so one won account becomes your next list of calls.",
    },
    tourTitle: "From one win to", tourHl: "the next list of calls",
    tourLede: "Click through one account opening up. The screens are samples.",
    steps: [
      { label: "The win", title: "You win a building", text: "A new service contract, a repair, a first job. One building, one customer.", screen: { icon: "check", title: "New customer", tag: "Won", rows: [["Building", "Sample medical office"], ["Work", "Service contract"], ["Owner", "Sample property group"]] } },
      { label: "The owner", title: "We show who owns and runs it", text: "Buildings are tied to the companies that own and run them.", screen: { icon: "users", title: "Owner", rows: [["Company", "Sample property group"], ["Runs", "Buildings across your territory"], ["Linked", "By our team"]] } },
      { label: "The portfolio", title: "Every building they run, on one screen", text: "Every building that owner or operator runs, on one screen.", screen: { icon: "map", title: "Portfolio", rows: [["Buildings", "Every one they run"], ["Where", "On your map"], ["Detail", "One click each"]] } },
      { label: "The gaps", title: "Where you already work is marked", text: "Your current customers are matched in, so you see what is left to win.", screen: { icon: "building", title: "Your coverage", rows: [["Already yours", "Marked"], ["Not yet", "Your gap"], ["Next", "The best one to call"]] } },
      { label: "Next call", title: "The best next building rises to the top", text: "The buildings in that portfolio with a reason to buy rise to the top.", screen: { icon: "phone", title: "Next call", tag: "Warm", rows: [["Building", "Same owner, new site"], ["Reason", "Dated and written out"], ["Opening", "You already work for them"]] } },
    ],
    before: [
      { title: "One building at a time", text: "Each win is treated as a single job, not a door into a portfolio." },
      { title: "Owners you cannot see", text: "Nobody knows which other buildings that manager runs." },
      { title: "The warmest calls, never made", text: "Customers who already trust you are the last ones anyone calls." },
    ],
    close: { title: "Which of your customers run buildings you have never been inside?", text: "On one 30 minute call we show you the portfolios behind the accounts you already have." },
  },

  /* ── OPERATIONS ─────────────────────────────────────────────────────── */
  "morning-briefs": {
    verb: "write", team: "management team",
    hero: {
      k: "growthRepCall", pos: "center 30%", align: "center", shade: "center", size: "xl", motion: "pan",
      h1: "Morning briefs for owners and managers:",
      hl: "yesterday, today and what needs you, before 7.",
      lede: "One short email each morning with what moved yesterday, what is due today and what needs a decision, pulled from the tools you already use.",
    },
    tourTitle: "Your morning,", tourHl: "once it is built",
    tourLede: "Open the sample brief and step through it.",
    steps: [
      { label: "Before 7", title: "One email lands", text: "Yesterday's numbers, today's due dates and anything stuck, in plain words.", screen: { icon: "mail", title: "Your morning brief", tag: "New", rows: [["From", "Your own systems"], ["Length", "One short read"], ["Built by hand", "Never"]] } },
      { label: "Yesterday", title: "What moved", text: "Jobs closed, calls taken and money in, pulled from the tools you already use.", screen: { icon: "check", title: "Yesterday", rows: [["Jobs", "Closed and opened"], ["Calls", "Taken and missed"], ["Money", "In and owed"]] } },
      { label: "Today", title: "What is due", text: "Today's due dates and appointments, so nothing surprises you at noon.", screen: { icon: "calendar", title: "Due today", rows: [["Visits", "Scheduled"], ["Deadlines", "Coming due"], ["Follow-ups", "Owed to customers"]] } },
      { label: "Decide", title: "What needs you", text: "Anything stuck or waiting on a decision, at the top where you cannot miss it.", screen: { icon: "bell", title: "Needs a decision", tag: "Waiting on you", rows: [["Stuck", "A job on hold"], ["Approve", "A quote to send"], ["Call back", "A customer waiting"]] } },
      { label: "Per manager", title: "Each branch gets its own", text: "Each branch or department can get its own version, with only what that manager runs.", screen: { icon: "users", title: "Who gets what", rows: [["Owner", "The whole company"], ["Branch manager", "Their branch"], ["Service lead", "Their desk"]] } },
    ],
    before: [
      { title: "Building the report yourself", text: "Four logins before coffee to piece the day together." },
      { title: "Surprises at noon", text: "The stuck job or the overdue invoice shows up after it is already a problem." },
      { title: "One report for everyone", text: "Every manager gets the same report, or none at all." },
    ],
    close: { title: "What would you want to know before 7 every morning?", text: "Answer six questions and we send back a one-page plan for your brief." },
  },

  "field-reports": {
    verb: "draft", team: "field team",
    hero: {
      k: "surveyorLevel", pos: "center 40%", align: "left", shade: "bottom", size: "lg", motion: "drift",
      h1: "Field report automation for service crews:",
      hl: "photos and notes in, a finished report out.",
      lede: "Crews send photos, scans and notes the way they already do. A numbered report in your template is drafted in Word and PDF, ready for a person to approve.",
    },
    photo: "techTablet",
    tourTitle: "One job, from the site to", tourHl: "a signed report",
    tourLede: "Step through one report. The screens are samples.",
    steps: [
      { label: "On site", title: "The crew sends what they have", text: "Photos, scans and notes from the job, sent the way they already do.", screen: { icon: "camera", title: "From the field", rows: [["Photos", "From the crew's phone"], ["Notes", "Typed or spoken"], ["New app to learn", "None"]] } },
      { label: "Drafted", title: "A numbered report is drafted", text: "Numbered the way you number them, in your template and your colors, in Word and PDF.", screen: { icon: "file", title: "Draft report", tag: "Draft", rows: [["Number", "Your numbering"], ["Template", "Yours"], ["Formats", "Word and PDF"]] } },
      { label: "Review", title: "A person approves", text: "Nothing goes to a customer until someone on your team signs off. Anything unsure is flagged, not guessed.", screen: { icon: "check", title: "Approval", tag: "Needs sign-off", rows: [["Reviewer", "Someone on your team"], ["Unsure items", "Flagged"], ["Sent without approval", "Never"]] } },
      { label: "Sent", title: "The customer gets it", text: "The approved report goes out under your brand, and the crew already has its evening back.", screen: { icon: "mail", title: "Report sent", rows: [["To", "Your customer"], ["Branding", "Yours"], ["Typed after hours", "None"]] } },
    ],
    before: [
      { title: "Reports typed at night", text: "Crews finish the job, then lose the evening to the write-up." },
      { title: "Every report looks different", text: "Formats drift by tech, and the numbering falls apart." },
      { title: "Customers kept waiting", text: "The report sits on a laptop until someone has time." },
    ],
    close: { title: "How many evenings does your crew spend on reports each week?", text: "Answer six questions and we send back a one-page plan for your reports." },
  },

  "support-line": {
    verb: "answer", team: "service team",
    hero: {
      k: "opsAfterHours", pos: "70% 50%", align: "left", shade: "left", size: "xl", motion: "zoom",
      h1: "A 24/7 support line for service companies:",
      hl: "every call answered, every call a ticket.",
      lede: "Nights, weekends and holidays, your customers reach a calm, clear voice under your company's name, and your team starts the day with numbered tickets instead of voicemail.",
    },
    tourTitle: "A call at 2 a.m.,", tourHl: "start to finish",
    tourLede: "Click through one after-hours call. The ticket and the building are samples.",
    steps: [
      { label: "2:07 a.m.", title: "A customer calls after hours", text: "Your office is dark. The line picks up under your company's name, in a calm, clear voice.", screen: { icon: "phone", title: "Incoming call", tag: "Answered", rows: [["Line", "Your company, after hours"], ["Caller", "A building manager"], ["Wait", "No hold music"]] } },
      { label: "2:08 a.m.", title: "The line takes it down", text: "Who is calling, which building, what is wrong and how to reach them, written out while they talk.", screen: { icon: "notes", title: "Call notes", rows: [["Caller", "Sample property manager"], ["Building", "Sample office tower"], ["Problem", "Elevator stopped between floors"], ["Callback", "Number confirmed"]] } },
      { label: "2:09 a.m.", title: "Ticket #1023 opens", text: "Every call becomes a numbered ticket with the caller, the building and the problem written out, in your ticket system.", screen: { icon: "ticket", title: "Ticket #1023", tag: "Urgent", rows: [["Opened", "During the call"], ["Building", "Sample office tower"], ["Problem", "Elevator stopped between floors"], ["Rule", "Wake the on-call tech"]] } },
      { label: "2:10 a.m.", title: "Urgent goes to a person", text: "Your rules say this one cannot wait, so your on-call tech gets the call and the ticket. Everything else waits for the morning.", screen: { icon: "bell", title: "On-call tech", tag: "Notified", rows: [["Sent to", "Your on-call tech"], ["With", "Ticket #1023"], ["Who decided", "Your rules"]] } },
      { label: "Morning", title: "Fixed, and the customer hears it", text: "When your tech closes the ticket, the customer gets a short note that it is fixed. Your team sees the whole night in one list.", screen: { icon: "mail", title: "Ticket #1023", tag: "Fixed", rows: [["Status", "Closed by your tech"], ["Customer", "Told it is fixed"], ["Your morning", "Every call, already a ticket"]] } },
    ],
    before: [
      { title: "Voicemail at 2 a.m.", text: "The customer hangs up and calls the next company on the list." },
      { title: "Half the problem on a napkin", text: "Whoever had the phone that night wrote down what they could." },
      { title: "Everyone woken up, or no one", text: "There is no rule for what is truly urgent, so it depends on the night." },
    ],
    close: { title: "What would your customers hear if they called tonight?", text: "Answer six questions and we send back a one-page plan for your line: your common calls, your urgent rules and your number." },
  },

  "renewal-calendars": {
    verb: "track", team: "office team",
    hero: {
      k: "firePumpPanel", pos: "center 45%", align: "right", shade: "right", size: "lg", motion: "zoom",
      h1: "Renewal calendars for service companies:",
      hl: "every contract and inspection date, with a reminder in time.",
      lede: "Every contract end date, inspection and certificate your company and your customers depend on, in one calendar, with reminders early enough to act.",
    },
    tourTitle: "One contract, from signed to", tourHl: "renewed on time",
    tourLede: "Step through one renewal. The screens are samples.",
    steps: [
      { label: "Gathered", title: "Every date in one place", text: "Contracts, inspections, certificates and warranties, by customer and by building.", screen: { icon: "calendar", title: "Your calendar", rows: [["Contracts", "End dates"], ["Inspections", "Due dates"], ["Certificates", "Expiry dates"]] } },
      { label: "Your rules", title: "You decide who hears and when", text: "Who gets reminded, how early, and what happens next.", screen: { icon: "users", title: "Reminder rules", rows: [["Who", "The account owner"], ["When", "Early enough to act"], ["Then", "Renew, re-bid or schedule"]] } },
      { label: "The reminder", title: "The reminder comes early", text: "Far enough ahead to renew, re-bid or schedule, not the day it lapses.", screen: { icon: "bell", title: "Coming up", tag: "Reminder", rows: [["Contract", "Sample service agreement"], ["Customer", "Sample property group"], ["Next step", "Send the renewal"]] } },
      { label: "Renewed", title: "The revenue stays", text: "Renewals that used to slip get handled on time, and we keep the dates current.", screen: { icon: "check", title: "Renewed", tag: "Done", rows: [["Contract", "Renewed on time"], ["Next date", "Already on the calendar"], ["Slipped", "None"]] } },
    ],
    before: [
      { title: "Dates in five places", text: "Contracts in a drawer, inspections in a spreadsheet, certificates in an inbox." },
      { title: "Finding out late", text: "The reminder is the customer asking why something lapsed." },
      { title: "Renewals that slip", text: "Contracts roll off quietly while a competitor re-bids them." },
    ],
    close: { title: "Which contracts of yours come up for renewal this year?", text: "Answer six questions and we send back a one-page plan for your calendar." },
  },
};

/** Example after-hours calls for the support line's rule builder. Examples only: the client sets its own. */
export const URGENT_EXAMPLES: { call: string; urgent: boolean }[] = [
  { call: "Someone is stuck in an elevator", urgent: true },
  { call: "The fire alarm panel shows a trouble signal", urgent: true },
  { call: "No heat in a building in January", urgent: true },
  { call: "The front door card reader is down", urgent: false },
  { call: "A question about an invoice", urgent: false },
  { call: "A request for a quote", urgent: false },
];
