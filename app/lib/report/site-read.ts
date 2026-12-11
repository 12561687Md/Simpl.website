import { safeFetch } from "./safe-fetch";
import { TRADE_WORDS, STATES, type TradeId } from "../os/report-catalog";

/**
 * Read one company's homepage the way a search engine first sees it (the HTML
 * the server sends, before any script runs), plus its robots.txt, sitemap and
 * llms.txt. Every fact returned is either a quote from that HTML or a plain
 * yes/no about something that was looked for, with where it was looked.
 *
 * Nothing here judges or scores. The report turns these facts into findings,
 * and every finding points back to a quote or to the file that was checked.
 *
 * The page's text is untrusted input. It is only ever matched against fixed
 * word lists and returned as quoted strings, which React escapes on render.
 *
 * SERVER ONLY.
 */

export interface Quote {
  /** What was looked for, in plain words ("property managers"). */
  label: string;
  /** The sentence from the page, trimmed. */
  quote: string;
}

export interface SiteFacts {
  ok: boolean;
  /** Why the read failed, safe to show. */
  reason?: string;
  url: string;
  status: number;
  title: string | null;
  metaDescription: string | null;
  h1: string[];
  h2: string[];
  /** The first lines of visible text, as a buyer reads them. */
  opening: string[];
  words: number;
  /** Under 120 words of server-sent text: the page builds itself with scripts. */
  thin: boolean;
  jsonLdTypes: string[];
  faqOnPage: boolean;
  ogImage: boolean;
  /** A viewport meta tag, so phones render at device width. */
  viewport: boolean;
  phones: string[];
  emails: number;
  forms: number;
  ctas: string[];
  trade: { inTitleOrH1: Quote[]; inText: Quote[] };
  audience: Quote[];
  /** When no named buyer is found: the closest general line ("businesses of all sizes"). */
  generic: string | null;
  places: Quote[];
  proof: Quote[];
  images: { total: number; noAlt: number };
  headers: { hsts: boolean; csp: boolean; frame: boolean; nosniff: boolean };
  robots: { found: boolean; blocksAll: boolean; aiBlocked: { bot: string; line: string }[]; sitemaps: string[] };
  sitemap: { found: boolean; url: string | null };
  llms: boolean;
  readAt: string;
}

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: "-", mdash: "-", hellip: "...", copy: "(c)", reg: "(R)", trade: "(TM)" };

function decode(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => { const c = Number(n); return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : " "; })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => { const c = parseInt(h, 16); return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : " "; })
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
}

/** Quotes are shown on a page with a no-dash rule; the company's own dashes become commas or hyphens. */
const TAG = /<[a-zA-Z/!?][^>"']*(?:(?:"[^"]*"|'[^']*')[^>"']*)*>/g;

function clean(s: string): string {
  return decode(s.replace(TAG, " ")).replace(/[\u2014\u2013]/g, "-").replace(/[\u00a0\s]+/g, " ").trim();
}

function attr(tag: string, name: string): string | null {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? "") : null;
}

function all(re: RegExp, s: string): RegExpExecArray[] {
  const out: RegExpExecArray[] = [];
  const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  let m: RegExpExecArray | null;
  while ((m = g.exec(s)) && out.length < 400) out.push(m);
  return out;
}

function trim(s: string, at: number, len = 200): string {
  if (s.length <= len) return s;
  const start = Math.max(0, Math.min(at - 60, s.length - len));
  return `${start > 0 ? "..." : ""}${s.slice(start, start + len).trim()}${start + len < s.length ? "..." : ""}`;
}

/** The first block that matches, preferring real sentences (six words or more)
 *  over menu items and bylines. */
function findQuote(blocks: string[], re: RegExp, minWords = 1, context = true): string | null {
  for (const pass of [Math.max(6, minWords), minWords]) {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const n = b.split(/\s+/).length;
      if (n < pass) continue;
      const m = re.exec(b);
      if (!m) continue;
      // A short match (a menu item, a heading) is shown with its neighbors, so
      // the reader sees the list it sits in, not one word on its own.
      if (context && n < 6 && blocks.length > 1) {
        const ctx = blocks.slice(Math.max(0, i - 2), i + 3).join(" · ");
        return trim(ctx, ctx.indexOf(b));
      }
      return trim(b, m.index);
    }
  }
  return null;
}

const AUDIENCE: [string, RegExp][] = [
  // People and organizations only. "Facilities management" is often a service a
  // vendor sells, not a buyer, so it does not count (found on a live test).
  ["property managers", /\bproperty managers?\b|\bproperty management\b/i],
  ["building owners", /\bbuilding owners?\b/i],
  ["facility managers", /\bfacilit(y|ies) (managers?|directors?|teams)\b/i],
  ["general contractors", /\bgeneral contractors?\b/i],
  ["commercial buildings and businesses", /\bcommercial\b/i],
  ["hospitals and healthcare", /\b(hospitals?|healthcare|health care|medical (facilities|centers?|offices?))\b/i],
  ["senior living", /\b(senior living|assisted living|nursing homes?|long-term care|retirement communit(y|ies))\b/i],
  ["multifamily and condominiums", /\b(multi-?family|apartment (buildings?|communities)|condominiums?|condo associations?|HOAs?)\b/i],
  ["office buildings", /\boffice (buildings?|parks?|towers?|space)\b/i],
  ["schools and universities", /\b(schools?|universit(y|ies)|colleges?|K-12|campuses)\b/i],
  ["government", /\b(government|municipal|municipalities|federal agencies)\b/i],
  ["hotels and hospitality", /\b(hotels?|hospitality)\b/i],
  ["industrial and warehouse", /\b(industrial|warehouses?|manufacturing (plants?|facilities)|distribution centers?)\b/i],
  ["data centers", /\bdata cent(er|ers|re|res)\b/i],
];

const PROOF: [string, RegExp][] = [
  ["client testimonials", /\b(testimonials?|what (our )?(clients|customers) (are saying|say)|client stories|customer stories)\b/i],
  ["case studies or projects", /\b(case stud(y|ies)|featured projects?|recent projects?|our projects|project gallery|portfolio)\b/i],
  ["years in business", /\b(since (18|19|20)\d\d|founded in (18|19|20)\d\d|established (in )?(18|19|20)\d\d|\d{1,3}\+? years (of experience|in business|of service|serving))\b/i],
  ["certifications and licenses", /\b(certified|certifications?|licensed|accredited|NICET|BICSI|NAEC|NAESA|QEI|NFPA|UL[- ]listed|ISO 9001)\b/i],
  ["awards", /\b(award-winning|awards?|ranked)\b/i],
  ["named clients or partners", /\b(our clients include|clients include|authorized (dealer|partner|distributor)|preferred (vendor|partner))\b/i],
  ["scale", /\b\d[\d,]*\+?\s+(buildings|elevators|projects|customers|clients|technicians|employees|locations|offices|branches|sites|units)\b/i],
];

const REGIONS = /\b(nationwide|across the (U\.S\.|US|country|United States)|Mid-Atlantic|Southeast|Northeast|Midwest|Southwest|Pacific Northwest|New England|Gulf Coast|Tri-State|DMV|Delmarva)\b/i;
// A place phrase must be followed by a capitalized name ("Serving Maryland"),
// so "serving all aspects of the industry" does not count as a territory.
const SERVE = /\b([Ss]erving|[Ww]e serve|[Ss]ervice areas?:?|[Oo]ffices in|[Ll]ocations in|[Hh]eadquartered in|[Bb]ased in)\s+(the\s+)?[A-Z][a-z]+/;
const CTA = /\b(contact|quote|estimate|request|schedule|book|call (us|now|today)|get started|talk to|consult|proposal|service call|demo|get in touch)\b/i;
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot"];

function wordRe(w: string): RegExp {
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s-]+");
  // Short all-caps words (IT, GPR, HVAC) only count in capitals, so "it" in a
  // sentence is not read as "IT".
  return new RegExp(`\\b${esc}\\b`, /^[A-Z]{2,5}$/.test(w) ? "" : "i");
}

function looksLikeHtml(s: string): boolean {
  return /^\s*</.test(s);
}

function parseRobots(txt: string) {
  const groups: { agents: string[]; lines: string[] }[] = [];
  let cur: { agents: string[]; lines: string[] } | null = null;
  const sitemaps: string[] = [];
  for (const raw of txt.split(/\r?\n/).slice(0, 2000)) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const [k, ...rest] = line.split(":");
    const key = k.trim().toLowerCase();
    const val = rest.join(":").trim();
    if (key === "sitemap") { if (/^https?:\/\//i.test(val)) sitemaps.push(val.slice(0, 300)); continue; }
    if (key === "user-agent") {
      if (!cur || cur.lines.length) { cur = { agents: [], lines: [] }; groups.push(cur); }
      cur.agents.push(val.toLowerCase());
    } else if (cur && (key === "disallow" || key === "allow")) {
      cur.lines.push(`${key === "disallow" ? "Disallow" : "Allow"}: ${val}`);
    }
  }
  const groupFor = (bot: string) => groups.find((g) => g.agents.includes(bot.toLowerCase())) || groups.find((g) => g.agents.includes("*"));
  const blocksRoot = (g?: { lines: string[] }) => !!g && g.lines.includes("Disallow: /") && !g.lines.includes("Allow: /");
  const star = groups.find((g) => g.agents.includes("*"));
  const aiBlocked = AI_BOTS.filter((b) => blocksRoot(groupFor(b))).map((bot) => {
    const own = groups.find((g) => g.agents.includes(bot.toLowerCase()));
    return { bot, line: own ? `User-agent: ${bot} / Disallow: /` : "User-agent: * / Disallow: /" };
  });
  return { blocksAll: blocksRoot(star), aiBlocked, sitemaps };
}

export async function readSite(url: string, trade: TradeId, company = ""): Promise<SiteFacts> {
  const readAt = new Date().toISOString();
  const empty: SiteFacts = {
    ok: false, url, status: 0, title: null, metaDescription: null, h1: [], h2: [], opening: [], words: 0, thin: true,
    jsonLdTypes: [], faqOnPage: false, ogImage: false, viewport: false, phones: [], emails: 0, forms: 0, ctas: [],
    trade: { inTitleOrH1: [], inText: [] }, audience: [], generic: null, places: [], proof: [], images: { total: 0, noAlt: 0 },
    headers: { hsts: false, csp: false, frame: false, nosniff: false },
    robots: { found: false, blocksAll: false, aiBlocked: [], sitemaps: [] }, sitemap: { found: false, url: null }, llms: false, readAt,
  };

  let home = await safeFetch(url);
  // Some servers only answer on http, or refuse a bare apex over https.
  if (!home.ok && (home.error === "network" || home.error === "timeout")) {
    const alt = url.startsWith("https://") ? url.replace("https://", "https://www.") : url;
    if (alt !== url && !/^https:\/\/www\.www\./.test(alt)) home = await safeFetch(alt);
  }
  if (!home.ok) {
    const reason = home.error === "timeout" ? "Your homepage did not answer within 8 seconds."
      : home.error === "blocked" ? "That address points somewhere we do not read."
      : home.error === "too-large" ? "Your homepage is larger than the 1.5 MB we read."
      : home.status ? `Your homepage answered with an error (HTTP ${home.status}) when we asked for it.` : "We could not connect to your homepage.";
    return { ...empty, url: home.url, status: home.status, reason };
  }
  const ct = home.headers["content-type"] || "";
  if (ct && !/html/i.test(ct)) return { ...empty, url: home.url, status: home.status, reason: "Your homepage did not come back as a web page." };

  const html = home.body;
  const origin = new URL(home.url).origin;

  // JSON-LD before scripts are stripped.
  const types = new Set<string>();
  for (const m of all(/<script[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/i, html)) {
    try {
      const walk = (n: unknown, depth = 0): void => {
        if (!n || depth > 6) return;
        if (Array.isArray(n)) { n.forEach((x) => walk(x, depth + 1)); return; }
        if (typeof n === "object") {
          const o = n as Record<string, unknown>;
          const t = o["@type"];
          if (typeof t === "string") types.add(t.slice(0, 60));
          if (Array.isArray(t)) t.forEach((x) => typeof x === "string" && types.add(x.slice(0, 60)));
          if (o["@graph"]) walk(o["@graph"], depth + 1);
          if (o.mainEntity) walk(o.mainEntity, depth + 1);
        }
      };
      walk(JSON.parse(m[1].trim()));
    } catch { /* malformed JSON-LD is simply not counted */ }
  }

  const title = (() => { const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i); return m ? clean(m[1]).slice(0, 300) || null : null; })();
  let metaDescription: string | null = null;
  let ogImage = false;
  let viewport = false;
  for (const m of all(/<meta\b[^>]*>/i, html)) {
    const tag = m[0];
    const name = (attr(tag, "name") || attr(tag, "property") || "").toLowerCase();
    if (name === "description" && !metaDescription) metaDescription = clean(attr(tag, "content") || "").slice(0, 400) || null;
    if (name === "og:image" && (attr(tag, "content") || "").trim()) ogImage = true;
    if (name === "viewport" && /width/i.test(attr(tag, "content") || "")) viewport = true;
  }

  const body = (html.match(/<body[\s\S]*$/i)?.[0] ?? html)
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|template|iframe)\b[\s\S]*?<\/\1>/gi, " ");
  // Menus repeat every page's links; reading them as copy would quote a menu
  // item as if it were a sentence. Text is read with <nav> removed.
  const content = body.replace(/<nav\b[\s\S]*?<\/nav>/gi, " ");

  const heads = (lvl: number) => all(new RegExp(`<h${lvl}\\b[^>]*>([\\s\\S]*?)<\\/h${lvl}>`, "i"), body).map((m) => clean(m[1])).filter(Boolean).map((s) => s.slice(0, 200));
  const h1 = heads(1).slice(0, 8);
  const h2 = heads(2).slice(0, 12);

  // Tags can span lines, so whitespace is collapsed first and block
  // boundaries are added after; splitting on the page's own newlines would cut
  // a tag in half and leak its attributes into a quote.
  const toBlocks = (src: string) =>
    src
      .replace(/\s+/g, " ")
      .replace(/<(br|hr)\b[^>]*>/gi, "\n")
      .replace(/<\/(p|li|h[1-6]|div|section|article|header|footer|td|th|tr|blockquote|figcaption|dt|dd|button|nav|ul|ol)>/gi, "\n")
      .split(/\n+/)
      .map((b) => clean(b).replace(/^skip to (main )?content\s*/i, ""))
      .filter((b) => b.length >= 3)
      .flatMap((b) => (b.length > 240 ? b.split(/(?<=[.!?])\s+(?=[A-Z0-9"])/) : [b]))
      .map((b) => b.trim())
      .filter((b) => b.length >= 3)
      .slice(0, 2000);
  // Searches run over the whole page, menus included: a menu that lists
  // "Industries: Healthcare, Property Management" does say who the company
  // serves (found on a live test). Only the "first lines" use the page without
  // its menus.
  const blocks = toBlocks(body);
  const mainBlocks = toBlocks(content);
  const words = mainBlocks.join(" ").split(/\s+/).filter(Boolean).length;
  const searchable = [title || "", metaDescription || "", ...blocks];

  const opening = mainBlocks.filter((b) => b.split(/\s+/).length >= 4).slice(0, 3).map((b) => trim(b, 0, 220));

  // Contact paths.
  const phones = new Set<string>();
  let emails = 0;
  const ctas = new Map<string, string>();
  for (const m of all(/<a\b([^>]*)>([\s\S]*?)<\/a>/i, body)) {
    const href = attr(`<a ${m[1]}>`, "href") || "";
    if (/^tel:/i.test(href)) { const d = href.replace(/\D/g, ""); if (d.length >= 10) phones.add(d.slice(-10)); }
    if (/^mailto:/i.test(href)) emails += 1;
    const t = clean(m[2]);
    if (t && t.length <= 40 && CTA.test(t) && !/^tel:|^mailto:/i.test(href)) ctas.set(t.toLowerCase(), t);
  }
  for (const m of all(/<button\b[^>]*>([\s\S]*?)<\/button>/i, body)) {
    const t = clean(m[1]);
    if (t && t.length <= 40 && CTA.test(t)) ctas.set(t.toLowerCase(), t);
  }
  const forms = all(/<form\b/i, body).length;

  const imgs = all(/<img\b[^>]*>/i, body).map((m) => m[0]);
  // Missing or empty alt both mean a search engine reads no description.
  const images = { total: imgs.length, noAlt: imgs.filter((t) => !(attr(t, "alt") || "").trim()).length };

  // Trade words: named in the title or H1, or only lower down.
  const words_ = TRADE_WORDS[trade] || [];
  const topText = [title || "", ...h1];
  const inTitleOrH1: Quote[] = [];
  const inText: Quote[] = [];
  for (const w of words_) {
    const re = wordRe(w);
    const top = findQuote(topText, re, 1, false);
    if (top) { if (!inTitleOrH1.some((x) => x.quote === top)) inTitleOrH1.push({ label: w, quote: top }); continue; }
    const q = findQuote(searchable, re);
    if (q && !inText.some((x) => x.quote === q)) inText.push({ label: w, quote: q });
  }

  const audience = AUDIENCE.map(([label, re]) => { const q = findQuote(searchable, re); return q ? { label, quote: q } : null; }).filter((x): x is Quote => !!x);
  const generic = audience.length ? null : findQuote(searchable, /\b(businesses|companies|organizations|customers|clients)\b/i, 6);
  const proof = PROOF.map(([label, re]) => { const q = findQuote(blocks, re); return q ? { label, quote: q } : null; }).filter((x): x is Quote => !!x);

  const places: Quote[] = [];
  // A state inside the company's own name ("Delaware Elevator") says nothing
  // about where it works, so those names are left out of this search.
  const co = company.toLowerCase();
  const stateNames = STATES.map(([, n]) => n).filter((n) => !co.includes(n.toLowerCase()));
  const stateRe = new RegExp(`\\b(${stateNames.join("|")})\\b`);
  // A state name only counts inside a real sentence (eight words or more), so a
  // road such as "Capital of Texas Hwy" is not read as a territory.
  const s1 = findQuote(searchable, stateRe, 8);
  if (s1) places.push({ label: "a state named", quote: s1 });
  const addr = findQuote(blocks, /,\s*[A-Z]{2}\s+\d{5}\b/);
  if (addr && addr !== s1) places.push({ label: "a street address", quote: addr });
  const reg = findQuote(searchable, REGIONS);
  if (reg && reg !== s1) places.push({ label: "a region", quote: reg });
  const serve = findQuote(searchable, SERVE);
  if (serve && !places.some((p) => p.quote === serve)) places.push({ label: "where you work", quote: serve });

  const faqOnPage = types.has("FAQPage") || blocks.some((b) => /\b(frequently asked questions|FAQs?)\b/i.test(b));

  const h = home.headers;
  const headers = {
    hsts: !!h["strict-transport-security"],
    csp: !!h["content-security-policy"],
    frame: !!h["x-frame-options"] || /frame-ancestors/i.test(h["content-security-policy"] || ""),
    nosniff: /nosniff/i.test(h["x-content-type-options"] || ""),
  };

  // robots.txt, sitemap and llms.txt, in parallel.
  const [robotsRes, llmsRes] = await Promise.all([
    safeFetch(`${origin}/robots.txt`, { maxBytes: 300_000, timeoutMs: 6000, accept: "text/plain,*/*;q=0.5" }),
    safeFetch(`${origin}/llms.txt`, { maxBytes: 300_000, timeoutMs: 6000, accept: "text/plain,text/markdown,*/*;q=0.5" }),
  ]);
  const robotsOk = robotsRes.ok && !looksLikeHtml(robotsRes.body) && /user-agent|sitemap|disallow|allow/i.test(robotsRes.body);
  const robotsParsed = robotsOk ? parseRobots(robotsRes.body) : { blocksAll: false, aiBlocked: [], sitemaps: [] as string[] };
  const llms = llmsRes.ok && !looksLikeHtml(llmsRes.body) && llmsRes.body.trim().length > 20;

  const candidates = [...robotsParsed.sitemaps.filter((s) => { try { return new URL(s).hostname.endsWith(new URL(origin).hostname.replace(/^www\./, "")); } catch { return false; } }).slice(0, 1), `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`];
  let sitemap: { found: boolean; url: string | null } = { found: false, url: null };
  for (const c of [...new Set(candidates)].slice(0, 3)) {
    const r = await safeFetch(c, { maxBytes: 1_500_000, timeoutMs: 6000, accept: "application/xml,text/xml,*/*;q=0.5" });
    if (r.ok && /<(urlset|sitemapindex)\b/i.test(r.body)) { sitemap = { found: true, url: r.url }; break; }
  }

  return {
    ok: true,
    url: home.url,
    status: home.status,
    title,
    metaDescription,
    h1,
    h2,
    opening,
    words,
    thin: words < 120,
    jsonLdTypes: [...types].slice(0, 20),
    faqOnPage,
    ogImage,
    viewport,
    phones: [...phones].slice(0, 4),
    emails,
    forms,
    ctas: [...ctas.values()].slice(0, 10),
    trade: { inTitleOrH1, inText: inText.slice(0, 4) },
    audience: audience.slice(0, 8),
    generic,
    places: places.slice(0, 4),
    proof,
    images,
    headers,
    robots: { found: robotsOk, ...robotsParsed, sitemaps: robotsParsed.sitemaps.slice(0, 5) },
    sitemap,
    llms,
    readAt,
  };
}
