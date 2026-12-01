import type { SiteFacts, Quote } from "./site-read";
import { catalogFor, TRADES, stateName, type CatalogRow, type TradeId } from "../os/report-catalog";
import { MD_BUDGET_LINES, MD_BUDGET_TOTAL, INSPECTION_FACTS, usd } from "../os/records";

/**
 * Turns this run's real data into the report's findings. Pure functions, no
 * fetching, so the same inputs always give the same report.
 *
 * THE ACCURACY RULE (Matt): never show a finding that cannot be verified from
 * real data. So every finding here is one of:
 *   - read from the scan or the homepage read in this run, with the quote or
 *     the file it came from;
 *   - an honest "we looked here and did not find it", saying exactly where we
 *     looked;
 *   - "we could not tell", when the data is not there to judge.
 * No scores, ranks, competitors, traffic or revenue estimates.
 *
 * Backend fields used (POST /scan/full, unchanged): response_time_ms,
 * ssl_valid, ssl_days_remaining, social_profiles, gbp_place_id, gbp_rating,
 * gbp_review_count, is_parked, is_placeholder. Everything else comes from our
 * own read of the homepage (site-read.ts), because a quote can be checked and a
 * heuristic cannot.
 */

export interface ScanData {
  url?: string;
  response_time_ms?: number | null;
  ssl_valid?: boolean;
  ssl_days_remaining?: number | null;
  social_profiles?: string[];
  gbp_place_id?: string | null;
  gbp_rating?: number | null;
  gbp_review_count?: number | null;
  is_parked?: boolean;
  is_placeholder?: boolean;
}

export type Status = "good" | "gap" | "unknown" | "info";

export interface Finding {
  id: string;
  status: Status;
  title: string;
  /** What we saw: quotes, numbers, file names. */
  evidence: string[];
  /** What to do about it, gain-framed. Only on gaps. */
  win?: string;
  /** Where this came from, said plainly. */
  source: string;
  link?: { href: string; label: string };
}

export interface Move {
  title: string;
  why: string;
}

const q = (x: Quote) => `"${x.quote}"`;
const tradeOf = (t: TradeId) => TRADES.find((x) => x.id === t)!;

/* ── Your business online ─────────────────────────────────────────────── */

export function onlineFindings(scan: ScanData | null, facts: SiteFacts | null): { health: Finding[]; search: Finding[]; profile: Finding[] } {
  const health: Finding[] = [];
  const search: Finding[] = [];
  const profile: Finding[] = [];
  const SCAN = "Simpl's site scan, run when you asked for this report";
  const READ = "Our read of your homepage HTML, as a search engine first receives it";

  if (scan) {
    if (scan.is_parked || scan.is_placeholder) {
      health.push({ id: "parked", status: "gap", title: "The address you gave shows a placeholder or parked page, not a company website.", evidence: [scan.url || ""], source: SCAN, win: "A real homepage is the first thing a building owner checks before they return your call." });
    }
    if (typeof scan.response_time_ms === "number") {
      const ms = scan.response_time_ms;
      health.push({
        id: "speed",
        status: ms > 2000 ? "gap" : "good",
        title: ms > 2000 ? `Your server took ${ms.toLocaleString("en-US")} ms to answer.` : `Your server answered in ${ms.toLocaleString("en-US")} ms.`,
        evidence: ["One measurement of server response, from our scanner. It is not a full page-speed test."],
        source: SCAN,
        ...(ms > 2000 ? { win: "A faster first answer keeps a buyer on the page long enough to read why they should call you." } : {}),
      });
    }
    if (scan.ssl_valid === false) {
      health.push({ id: "ssl", status: "gap", title: "Your site's security certificate did not check out.", evidence: ["Browsers can show a \"Not secure\" warning to visitors."], source: SCAN, win: "A valid certificate removes the warning a facility manager sees before they ever read your page." });
    } else if (scan.ssl_valid && typeof scan.ssl_days_remaining === "number") {
      const d = scan.ssl_days_remaining;
      health.push({
        id: "ssl",
        status: d < 21 ? "gap" : "good",
        title: d < 21 ? `Your security certificate expires in ${d} days.` : `Your security certificate is valid, with ${d} days before it expires.`,
        evidence: [],
        source: SCAN,
        ...(d < 21 ? { win: "Renewing it now (or turning on auto-renewal) keeps the padlock in place for every visitor." } : {}),
      });
    }
  }

  if (facts && facts.ok) {
    const h = facts.headers;
    const have = [h.hsts && "HTTPS enforced (HSTS)", h.csp && "content security policy", h.frame && "framing protection", h.nosniff && "content-type protection"].filter(Boolean) as string[];
    const miss = [!h.hsts && "HSTS", !h.csp && "content security policy", !h.frame && "framing protection", !h.nosniff && "content-type protection"].filter(Boolean) as string[];
    health.push({
      id: "headers",
      status: miss.length >= 3 ? "gap" : "good",
      title: `Your homepage sends ${have.length} of 4 common security headers.`,
      evidence: [have.length ? `Sent: ${have.join(", ")}.` : "None of the four were sent.", ...(miss.length ? [`Not sent: ${miss.join(", ")}.`] : [])],
      source: READ,
      ...(miss.length >= 3 ? { win: "Buyers with an IT department sometimes check this. It is a small hosting setting, usually under an hour of work." } : {}),
    });

    // Search basics.
    if (facts.title) {
      const long = facts.title.length > 60;
      search.push({ id: "title", status: long ? "gap" : "good", title: long ? `Your page title is ${facts.title.length} characters, longer than the roughly 60 Google usually shows.` : `Your page title is ${facts.title.length} characters.`, evidence: [`"${facts.title}"`], source: READ, ...(long ? { win: "Lead the title with what you do and where, so the part Google shows is the part that sells." } : {}) });
    } else {
      search.push({ id: "title", status: "gap", title: "Your homepage has no page title.", evidence: [], source: READ, win: "A title naming your trade and territory is the line Google shows in results." });
    }
    search.push(facts.metaDescription
      ? { id: "meta", status: "good", title: "Your homepage has a meta description.", evidence: [`"${facts.metaDescription}"`], source: READ }
      : { id: "meta", status: "gap", title: "Your homepage has no meta description.", evidence: ["Without one, Google and answer engines pick their own snippet from the page."], source: READ, win: "Two sentences saying who you serve, where and why you, written once, show up under your name in search." });
    search.push(facts.h1.length === 1
      ? { id: "h1", status: "good", title: "Your homepage has one main heading (H1).", evidence: [`"${facts.h1[0]}"`], source: READ }
      : facts.h1.length === 0
        ? { id: "h1", status: "gap", title: "Your homepage has no main heading (H1) in its HTML.", evidence: facts.thin ? ["The page builds its text with scripts, so a heading may appear after it loads."] : [], source: READ, win: "One heading that names your trade tells search engines and buyers what the page is about." }
        : { id: "h1", status: "gap", title: `Your homepage has ${facts.h1.length} main headings (H1), where one is the convention.`, evidence: facts.h1.slice(0, 4).map((t) => `"${t}"`), source: READ, win: "One H1 that names your trade and territory gives search engines a single, clear topic." });
    search.push(facts.sitemap.found
      ? { id: "sitemap", status: "good", title: "Your site publishes a sitemap.", evidence: [facts.sitemap.url || ""], source: READ }
      : { id: "sitemap", status: "gap", title: "We did not find a sitemap.", evidence: [`Looked in robots.txt${facts.robots.found ? "" : " (none found)"}, /sitemap.xml and /sitemap_index.xml.`], source: READ, win: "A sitemap lists every page for search engines, so new service and project pages get found faster." });
    if (facts.robots.blocksAll) {
      search.push({ id: "robots", status: "gap", title: "Your robots.txt tells every search engine not to crawl the site.", evidence: ["User-agent: * / Disallow: /"], source: READ, win: "Removing that one line lets search engines list your pages again." });
    }
    if (facts.images.total > 0) {
      const n = facts.images.noAlt;
      search.push({ id: "alt", status: n > 0 ? "gap" : "good", title: n > 0 ? `${n} of ${facts.images.total} images on your homepage have no alt text.` : `All ${facts.images.total} images on your homepage have alt text.`, evidence: [], source: READ, ...(n > 0 ? { win: "Alt text describes each photo for search and for screen readers; project photos with real descriptions also show up in image search." } : {}) });
    }
    search.push({
      id: "mobile",
      status: facts.viewport ? "good" : "gap",
      title: facts.viewport ? "Your homepage is set up to fit phone screens (viewport tag)." : "Your homepage has no viewport tag, so phones may show it zoomed out.",
      evidence: [],
      source: READ,
      ...(facts.viewport ? {} : { win: "Owners and managers often open your link on a phone first." }),
    });
  }

  if (scan) {
    if (scan.gbp_place_id && typeof scan.gbp_rating === "number") {
      const n = scan.gbp_review_count ?? 0;
      profile.push({
        id: "gbp",
        status: "info",
        title: `The Google Business Profile our scan matched to your website shows ${scan.gbp_rating} stars from ${n.toLocaleString("en-US")} reviews.`,
        evidence: ["If you have more than one location, this is the one listing our scan matched, not all of them."],
        source: SCAN,
        link: { href: `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(scan.gbp_place_id)}`, label: "Open that listing on Google" },
      });
    } else {
      profile.push({
        id: "gbp",
        status: "unknown",
        title: "Our scan did not match a Google Business Profile to your website.",
        evidence: ["That does not mean you have none. A company with several locations, or a listing that links to a different address, often is not matched automatically. So we show no rating or review count here."],
        source: SCAN,
      });
    }
    const soc = (scan.social_profiles || []).filter((s) => s !== "Google Maps");
    const li = soc.includes("LinkedIn");
    profile.push({
      id: "social",
      status: li ? "good" : "gap",
      title: soc.length ? `Your website links to ${soc.join(", ")}.` : "We did not find links to any social profiles on your website.",
      evidence: li ? [] : ["LinkedIn is where building owners, property managers and facility directors check a vendor."],
      source: SCAN,
      ...(li ? {} : { win: "A LinkedIn company page linked from your site gives a buyer one more place to confirm you are real and active." }),
    });
  }

  return { health, search, profile };
}

/* ── Positioning and marketing audit ──────────────────────────────────── */

export function positioningFindings(facts: SiteFacts, trade: TradeId): Finding[] {
  const out: Finding[] = [];
  const READ = "Your homepage, as served";
  const thinNote = `Your homepage sends ${facts.words} words of text before any script runs. Search engines and answer engines may see the same small amount, so we did not judge the wording.`;
  const judge = !facts.thin;

  // 1. Who you serve.
  out.push(!judge ? { id: "who", status: "unknown", title: "Who you serve", evidence: [thinNote], source: READ }
    : facts.audience.length
      ? { id: "who", status: "good", title: "Who you serve: your homepage names buyers.", evidence: facts.audience.slice(0, 3).map((a) => `${a.label}: ${q(a)}`), source: READ }
      : { id: "who", status: "gap", title: "Who you serve: your homepage does not name a specific buyer.", evidence: [...(facts.generic ? [`The closest line we found: "${facts.generic}"`] : []), "We looked for property managers, building owners, facility managers, general contractors, commercial, healthcare, senior living, schools, government and similar words."], source: READ, win: "One line on the first screen that names your buyers (for example, \"for property managers and building owners\") tells the right visitor they are in the right place." });

  // 2. What you do, named up top.
  if (trade !== "other") {
    const t = facts.trade;
    out.push(t.inTitleOrH1.length
      ? { id: "what", status: "good", title: "What you do: your trade is named in your title or main heading.", evidence: t.inTitleOrH1.slice(0, 2).map(q), source: READ }
      : t.inText.length
        ? { id: "what", status: "gap", title: "What you do: your trade appears on the page, but not in the title or main heading.", evidence: t.inText.slice(0, 2).map(q), source: READ, win: "Putting the trade in the title and H1 is the strongest single signal of what you do, for buyers and for search." }
        : !judge
          ? { id: "what", status: "unknown", title: "What you do", evidence: [thinNote], source: READ }
          : { id: "what", status: "gap", title: `What you do: we did not find ${tradeOf(trade).short} words on your homepage.`, evidence: [`We looked for words such as ${tradeOf(trade).short === "building services" ? "your services" : tradeOf(trade).label.toLowerCase()}.`], source: READ, win: "Name the work in the words your buyers search with, in the first heading they read." });
  }

  // 3. Where you work.
  out.push(!judge ? { id: "where", status: "unknown", title: "Where you work", evidence: [thinNote], source: READ }
    : facts.places.length
      ? { id: "where", status: "good", title: "Where you work: your homepage says where.", evidence: facts.places.slice(0, 2).map((p) => `${p.label}: ${q(p)}`), source: READ }
      : { id: "where", status: "gap", title: "Where you work: we did not find a state, region or service area on your homepage.", evidence: ["We looked for state names, a street address, regions (such as Mid-Atlantic) and phrases like \"serving\" or \"based in\"."], source: READ, win: "Naming your territory helps the buyer and every local search. \"Serving Maryland, Virginia and DC\" is enough." });

  // 4. Why you: credentials, years, scale, named clients.
  const why = facts.proof.filter((p) => ["years in business", "certifications and licenses", "awards", "named clients or partners", "scale"].includes(p.label));
  out.push(!judge ? { id: "why", status: "unknown", title: "Why you are the pick", evidence: [thinNote], source: READ }
    : why.length
      ? { id: "why", status: "good", title: "Why you are the pick: your homepage gives reasons.", evidence: why.slice(0, 3).map((p) => `${p.label}: ${q(p)}`), source: READ }
      : { id: "why", status: "gap", title: "Why you are the pick: we did not find years in business, certifications, scale or named clients on your homepage.", evidence: [], source: READ, win: "Three short facts (years, certifications, how many buildings you service) answer \"why you\" before a buyer has to ask." });

  // 5. Proof: testimonials, case studies, projects.
  const proof = facts.proof.filter((p) => ["client testimonials", "case studies or projects"].includes(p.label));
  out.push(!judge ? { id: "proof", status: "unknown", title: "Proof", evidence: [thinNote], source: READ }
    : proof.length
      ? { id: "proof", status: "good", title: "Proof: your homepage points to testimonials or projects.", evidence: proof.map((p) => `${p.label}: ${q(p)}`), source: READ }
      : { id: "proof", status: "gap", title: "Proof: we did not find testimonials, case studies or projects on your homepage.", evidence: ["They may live on other pages; we read the homepage only."], source: READ, win: "One named project with a building type and a result does more selling than a page of adjectives." });

  // 6. One clear next step.
  const asks = facts.ctas;
  const contact = [facts.phones.length ? `${facts.phones.length} tap-to-call phone link${facts.phones.length === 1 ? "" : "s"}` : null, facts.forms ? `${facts.forms} form${facts.forms === 1 ? "" : "s"}` : null].filter(Boolean).join(" and ");
  out.push(asks.length === 0 && !facts.phones.length && !facts.forms
    ? { id: "next", status: judge ? "gap" : "unknown", title: judge ? "One clear next step: we did not find a button, link, phone link or form asking a buyer to act." : "One clear next step", evidence: judge ? [] : [thinNote], source: READ, ...(judge ? { win: "One button that says what happens next (\"Request a service visit\") turns a reader into a call." } : {}) }
    : asks.length > 5
      ? { id: "next", status: "gap", title: `One clear next step: your homepage asks for ${asks.length} different actions.`, evidence: [asks.map((a) => `"${a}"`).join(", ") + (contact ? `, plus ${contact}.` : ".")], source: READ, win: "Pick the one action that matters most and repeat it. Fewer choices, more calls." }
      : { id: "next", status: "good", title: "One clear next step: your homepage asks the buyer to act.", evidence: [[asks.length ? asks.map((a) => `"${a}"`).join(", ") : "", contact].filter(Boolean).join("; ") + "."], source: READ });

  // 7. Can an answer engine quote you.
  const org = facts.jsonLdTypes.filter((t) => /Organization|LocalBusiness|Corporation|Service|Contractor|Electrician|Plumber|HVAC|Business/i.test(t));
  const ai = facts.robots.aiBlocked;
  const good = !!facts.metaDescription && org.length > 0 && ai.length === 0;
  out.push({
    id: "answer",
    status: ai.length ? "gap" : good ? "good" : "gap",
    title: ai.length
      ? `Answer engines: your robots.txt blocks ${ai.map((a) => a.bot).join(", ")}.`
      : good ? "Answer engines: your homepage gives them a description and structured company data to quote." : "Answer engines: your homepage gives ChatGPT, Perplexity and Google's AI answers less to quote than it could.",
    evidence: [
      facts.metaDescription ? "Meta description: present." : "Meta description: missing.",
      org.length ? `Structured data: ${org.slice(0, 4).join(", ")}.` : facts.jsonLdTypes.length ? `Structured data present (${facts.jsonLdTypes.slice(0, 3).join(", ")}), but no company or business type.` : "Structured data (JSON-LD): none found.",
      facts.faqOnPage ? "Questions and answers: found on the page." : "Questions and answers: none found on the homepage.",
      ai.length ? `robots.txt: ${ai.map((a) => a.line).join("; ")}` : facts.robots.found ? "robots.txt: no AI crawler blocked." : "robots.txt: none found, so nothing is blocked.",
      facts.llms ? "llms.txt: found." : "llms.txt: not found (optional, still new).",
    ],
    source: READ,
    ...(!good || ai.length ? { win: "A clear description, Organization data and a few real questions answered on the page make you the company an answer engine names when a buyer asks for one." } : {}),
  });

  return out;
}

/* ── Records summary and moves ────────────────────────────────────────── */

export function marketRows(trade: TradeId, state: string) {
  const { local, national } = catalogFor(trade, state);
  const verifiedMd = state === "MD" && trade === "elevator";
  return { local, national, verifiedMd };
}

export function moves(trade: TradeId, state: string, positioning: Finding[] | null, online: ReturnType<typeof onlineFindings> | null): Move[] {
  const out: Move[] = [];
  const { local, national, verifiedMd } = marketRows(trade, state);
  const st = stateName(state);

  if (verifiedMd) {
    out.push({
      title: `Call the ${MD_BUDGET_LINES.length} Maryland buildings with elevator work funded this fiscal year.`,
      why: `The state's enacted FY2027 capital budget sets aside ${usd(MD_BUDGET_TOTAL)} across those ${MD_BUDGET_LINES.length} lines, and ${INSPECTION_FACTS.montgomery[1].value} Montgomery County elevators ${INSPECTION_FACTS.montgomery[1].label}. Every one is listed above with its record.`,
    });
  } else {
    const dl = local.find((r) => r.access === "download") || local.find((r) => r.access === "lookup");
    const rq = local.find((r) => r.access === "request");
    const pick: CatalogRow | undefined = dl || rq;
    if (pick) {
      out.push({
        title: pick.access === "request" ? `Ask ${pick.agency} for ${pick.dataset}.` : `Start reading ${pick.dataset} from ${pick.agency}.`,
        why: `${pick.signal} ${pick.access === "request" ? "It is not published, so the companies that ask for it see a list most of your competitors never will." : "It is public today, so the win goes to the team that reads it every week."}`,
      });
    } else if (national[0]) {
      out.push({
        title: `Watch ${national[0].dataset} for ${tradeOf(trade).short} work, and map ${st}'s own records.`,
        why: `${national[0].signal} Simpl has not catalogued ${st} records for your trade yet; that mapping is the first step of a build.`,
      });
    }
  }

  const gaps: Finding[] = [];
  const byId = (id: string) => positioning?.find((f) => f.id === id && f.status === "gap");
  for (const id of ["who", "next", "proof", "what", "why", "where", "answer"]) { const f = byId(id); if (f) gaps.push(f); }
  const prof = online?.profile.find((f) => f.id === "social" && f.status === "gap");
  const sitemap = online?.search.find((f) => f.id === "sitemap" && f.status === "gap");
  const title = online?.search.find((f) => f.id === "title" && f.status === "gap");
  const meta = online?.search.find((f) => f.id === "meta" && f.status === "gap");
  for (const f of [meta, sitemap, prof, title]) if (f) gaps.push(f);

  const MOVE_TITLE: Record<string, string> = {
    who: "Say who you serve on the first screen.",
    next: "Give every visitor one clear next step.",
    proof: "Put one real project on the homepage.",
    what: "Name your trade in the title and main heading.",
    why: "Answer \"why you\" with three facts.",
    where: "Name your territory.",
    answer: "Make your homepage easy for answer engines to quote.",
    meta: "Write the two sentences Google shows under your name.",
    sitemap: "Publish a sitemap.",
    social: "Link a LinkedIn company page from your site.",
    title: "Tighten your page title.",
  };
  for (const g of gaps) {
    if (out.length >= 3) break;
    out.push({ title: MOVE_TITLE[g.id] || g.title, why: `${g.win || ""} (From: ${g.title.replace(/\.$/, "")}.)`.trim() });
  }

  // Fewer than three gaps: the rest of the moves come from the records.
  const rest = [...local, ...national].filter((r) => !out.some((m) => m.title.includes(r.dataset)));
  for (const r of rest) {
    if (out.length >= 3) break;
    out.push({ title: r.access === "request" ? `Ask ${r.agency} for ${r.dataset}.` : `Add ${r.dataset} to your weekly reading.`, why: r.signal });
  }
  return out.slice(0, 3);
}
