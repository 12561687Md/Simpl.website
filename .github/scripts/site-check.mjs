// Opens every page of the built site in a real browser: full-page screenshots
// at desktop and phone widths, hard checks at the laptop and tablet widths, a
// click-through of every control, and SEO checks (one H1, valid JSON-LD,
// title and description lengths, canonical, og:image, alt text).
//
// Run by .github/workflows/check.yml after `next build` and `next start`, and
// locally under the shared browser lock.
// Output: ./site-check/ (screenshots) and ./site-check/report.json.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = process.env.OUT_DIR || "site-check";
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["home", "/"],
  ["growth", "/growth"],
  ["operations", "/operations"],
  ["enterprise", "/enterprise"],
  ["how-it-works", "/how-it-works"],
  ["why-simpl", "/why-simpl"],
  ["success-stories", "/success-stories"],
  ["resources", "/resources"],
  ["article", "/resources/624-failed-elevators-montgomery-county"],
  ["article-records", "/resources/public-records-that-show-a-building-is-about-to-buy"],
  ["article-reps", "/resources/your-reps-need-a-reason-to-call"],
  ["article-15q", "/resources/15-questions-that-show-where-your-week-goes"],
  ["faq", "/faq"],
  ["get-started", "/get-started"],
  ["report", "/report"],
  ["archive-scan", "/archive/scan"],
  ["old-blog-post", "/blog/how-to-rank-higher-on-google-maps"],
  ["old-service", "/services/local-seo"],
  ["old-privacy", "/privacy"],
];
const NEW = new Set(["home", "growth", "operations", "enterprise", "how-it-works", "why-simpl", "success-stories", "resources", "article", "article-records", "article-reps", "article-15q", "faq", "get-started", "report"]);
// Names that must never render on the live site. The fixed two are ours.
// Every client name comes from the CLIENT_NAMES secret, the same private list
// tools/content_guard.py reads, because THIS REPO IS PUBLIC and a banned-name
// list written here would publish the client list it is meant to protect.
// Each entry is a regular expression source, case as written.
// Without the secret (a fork, or a local run) no client name is checked, the
// same documented gap the content guard has. The run says so below.
const BANNED_OURS = ["SIMPL\\s", "Discord"];
const CLIENT_PATTERNS = (process.env.CLIENT_NAMES || "")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l !== "" && !l.startsWith("#"))
  .map((l) => l.split(" :: "))
  .filter((b) => b[0] === "client" && b.length === 3)
  .map((b) => b[2]);
const BANNED = [...BANNED_OURS, ...CLIENT_PATTERNS];
if (CLIENT_PATTERNS.length === 0) console.log("NOTE  CLIENT_NAMES is not set: client names are not checked in this run.");

const report = { pages: [], checks: [] };
const flat = (s) => String(s).replace(/\s+/g, " ").trim();
const check = (name, ok, detail = "") => {
  report.checks.push({ name, ok: !!ok, detail: flat(detail).slice(0, 400) });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail !== "" ? "  | " + flat(detail).slice(0, 220) : ""}`);
};

const browser = await chromium.launch({ args: ["--mute-audio"] });

/** Runs inside the page: sideways scroll, things poking past their column, and SEO facts. */
function inspect(banned) {
  const de = document.documentElement;
  const wide = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > window.innerWidth + 1 && getComputedStyle(el).position !== "fixed") {
      // Scroll rails clip their own overflow on purpose.
      if (el.closest(".x-rail")) continue;
      wide.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} right=${Math.round(r.right)}`);
      if (wide.length >= 5) break;
    }
  }
  // Nothing pokes past its box: text and controls stay inside their .os-wrap column.
  const poke = [];
  for (const el of document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a, main button, footer a")) {
    const wrap = el.closest(".os-wrap");
    if (!wrap || el.closest(".x-rail")) continue;
    const r = el.getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    if (r.width > 0 && (r.right > w.right + 1 || r.left < w.left - 1)) {
      poke.push(`${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 30)}" ${Math.round(r.left)}-${Math.round(r.right)} vs ${Math.round(w.left)}-${Math.round(w.right)}`);
      if (poke.length >= 4) break;
    }
  }
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
    try { JSON.parse(s.textContent || ""); return true; } catch { return false; }
  });
  const meta = (sel) => document.querySelector(sel)?.getAttribute("content") || "";
  const body = document.body.innerText;
  return {
    h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.replace(/\s+/g, " ").trim()),
    title: document.title,
    scrollW: de.scrollWidth,
    innerW: window.innerWidth,
    wide,
    poke,
    ldOk: ld.every(Boolean),
    ldCount: ld.length,
    desc: meta('meta[name="description"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
    ogImage: meta('meta[property="og:image"]'),
    noAlt: [...document.querySelectorAll("main img")].filter((i) => !i.hasAttribute("alt")).length,
    dashes: (body.match(/[—–]/g) || []).length,
    banned: banned.filter((w) => new RegExp(w).test(body)),
  };
}

async function shoot(width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const consoleErrors = [];
  // The two Vercel analytics scripts only exist on Vercel. Off Vercel they 404.
  const expected404 = (u) => u.includes("/_vercel/");
  page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("Failed to load resource")) consoleErrors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400 && !expected404(r.url())) consoleErrors.push(`${r.status()} ${r.url()}`); });
  page.on("pageerror", (e) => consoleErrors.push("pageerror: " + e.message));
  for (const [name, path] of PAGES) {
    consoleErrors.length = 0;
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    // Lazy images load as they come into view: walk the page once first.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    const info = await page.evaluate(inspect, BANNED);
    await page.screenshot({ path: `${OUT}/${tag}-${name}.png`, fullPage: true });
    report.pages.push({ tag, name, path, status: res ? res.status() : 0, ...info, consoleErrors: [...consoleErrors] });
    check(`${tag} ${name}: status 200`, res && res.status() === 200, res ? res.status() : "no response");
    check(`${tag} ${name}: no sideways scroll`, info.scrollW <= info.innerW + 1, `${info.scrollW} vs ${info.innerW} ${info.wide.join("; ")}`);
    if (NEW.has(name)) {
      check(`${tag} ${name}: exactly one h1`, info.h1.length === 1, info.h1.join(" || "));
      check(`${tag} ${name}: JSON-LD parses`, info.ldOk, info.ldCount);
      check(`${tag} ${name}: no console errors`, consoleErrors.length === 0, consoleErrors.join(" | "));
      check(`${tag} ${name}: nothing pokes past its box`, info.poke.length === 0, info.poke.join("; "));
      check(`${tag} ${name}: no em or en dashes, no banned names`, info.dashes === 0 && info.banned.length === 0, `${info.dashes} ${info.banned.join(",")}`);
      if (tag === "desktop") {
        // The homepage title is Matt's category line (77 characters, his call).
        const tl = info.title.length;
        check(`seo ${name}: title length`, name === "home" || (tl >= 25 && tl <= 72), `${tl}: ${info.title}`);
        check(`seo ${name}: description 70 to 170 characters`, info.desc.length >= 70 && info.desc.length <= 170, `${info.desc.length}`);
        check(`seo ${name}: canonical and og:image`, info.canonical.startsWith("https://www.simpl.pro") && !!info.ogImage, `${info.canonical} | ${info.ogImage}`);
        check(`seo ${name}: every image has alt`, info.noAlt === 0, info.noAlt);
      }
    }
  }
  await ctx.close();
}

await shoot(1366, 900, "desktop");
await shoot(390, 844, "phone");

// Laptop and tablet widths: the same hard checks on every new page, no screenshots.
for (const [w, h] of [[768, 1024], [1280, 800], [1440, 900], [1536, 864]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const [name, path] of PAGES) {
    if (!NEW.has(name)) continue;
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const r = await page.evaluate(inspect, BANNED);
    check(`w${w} ${name}: no sideways scroll, nothing past its box`, r.scrollW <= r.innerW + 1 && r.poke.length === 0, `${r.scrollW}/${r.innerW} ${r.wide.join("; ")} ${r.poke.join("; ")}`);
  }
  await ctx.close();
}

// Above-the-fold shots of the homepage at every width, with motion ON.
for (const [w, h] of [[360, 780], [768, 1024], [1280, 800], [1366, 768], [1440, 900], [1536, 864], [1920, 1080]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/fold-${w}-home.png` });
  const header = await page.evaluate(() => {
    const el = document.querySelector(".os-header-inner");
    return el ? { scrollW: el.scrollWidth, clientW: el.clientWidth, height: Math.round(el.getBoundingClientRect().height) } : null;
  });
  check(`fold ${w}: header fits on one line`, header && header.scrollW <= header.clientW + 1 && header.height <= 80, JSON.stringify(header));
  const cta = await page.evaluate(() => {
    const b = document.querySelector(".x-hero .os-btn");
    if (!b) return null;
    const r = b.getBoundingClientRect();
    return { bottom: Math.round(r.bottom), vh: window.innerHeight, h: Math.round(r.height) };
  });
  check(`fold ${w}: the report button is on the first screen and on one line`, cta && cta.bottom <= cta.vh && cta.h <= 64, JSON.stringify(cta));
  if (w === 1280) {
    await page.waitForTimeout(3600);
    await page.screenshot({ path: `${OUT}/fold-${w}-home-rotated.png` });
  }
  // The older service pages reveal their content with scripted motion.
  if (w === 1366) {
    await page.goto(BASE + "/services/local-seo", { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    const heroText = await page.evaluate(() => {
      const h = document.querySelector("h1");
      if (!h) return "NO H1";
      const cs = getComputedStyle(h);
      return `${h.textContent.trim().slice(0, 40)} | opacity ${cs.opacity} visibility ${cs.visibility}`;
    });
    check(`fold ${w}: old service page headline is visible with motion on`, !heroText.includes("opacity 0 ") && !heroText.includes("hidden"), heroText);
  }
  await ctx.close();
}

// Click every control.
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  const step = async (name, fn) => {
    try { await fn(); } catch (e) { check(name, false, "threw: " + String(e.message).split("\n")[0]); }
  };

  await step("home h1 holds all three phrases", async () => {
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const t = await page.locator("h1").textContent();
    check("home h1 holds all three phrases", ["Grow Sales", "Run Efficiently", "Scale Cleanly", "#1", "Platform"].every((p) => t.includes(p)), t);
  });

  await step("home: main button asks for the market report", async () => {
    const b = page.locator(".x-hero .os-btn").first();
    check("home: main button asks for the market report", (await b.textContent()).includes("Get my market report") && (await b.getAttribute("href")) === "/report");
  });

  await step("home: public-record numbers are gone, our own work is in their place", async () => {
    // The film keeps its own numbers (not ours to change); read everything else.
    const body = await page.evaluate(() => [...document.querySelectorAll("main > section:not(#film), main > div")].map((e) => e.textContent).join(" "));
    const banned = ["$18,587,410", "$8,477,414.05", "Not partners", "Records checked", "records checked", "Montgomery County elevators"];
    const found = banned.filter((w) => body.includes(w));
    check("home: the old record proof band and source strip are gone", found.length === 0 && (await page.locator(".x-proof, .x-sources, .x-bignum").count()) === 0, found.join(" | "));
    const results = await page.locator(".t-results-num").allTextContents();
    check("home: the results band shows our work (17,509 / 55,000+ / 352 of 352)", results.join(" ") === "17,509 55,000+ 352 of 352", results.join(" "));
    check("home: hero has a moving background with a still poster", (await page.locator(".x-hero-still").count()) === 1 && (await page.locator(".x-hero-video").count()) <= 1);
    const order = await page.evaluate(() => [...document.querySelectorAll("main > section, main > div")].map((e) => e.id || e.className).join(" | "));
    const filmAt = await page.evaluate(() => [...document.querySelectorAll("main > section")].findIndex((s) => s.id === "film"));
    check("home: the film is the third or fourth section, right after the services", filmAt >= 0 && filmAt <= 3, `${filmAt}: ${order.slice(0, 200)}`);
    check("home: Built on strip shows seven tool marks", (await page.locator(".t-built li img").count()) === 7);
    check("home: no testimonials or review stars render while switched off", (await page.locator(".t-quotes, .t-google").count()) === 0);
  });

  await step("home: offer cards, trades and hover", async () => {
    const offers = await page.locator(".t-service").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    check("home: service cards go to Growth, Operations and Enterprise", offers.join(" ") === "/growth /operations /enterprise", offers.join(" "));
    const trades = await page.locator(".x-rail .x-trade").count();
    check("home: five trades, each with a photo", trades === 5 && (await page.locator(".x-rail img").count()) === 5, trades);
    await page.locator(".t-services").scrollIntoViewIfNeeded();
    const card = page.locator(".t-service").first();
    const before = await card.boundingBox();
    await card.hover();
    await page.waitForTimeout(700);
    const after = await card.boundingBox();
    check("home: hovering a service card lifts it", after.y < before.y, `${before.y} -> ${after.y}`);
    await page.screenshot({ path: `${OUT}/click-home-service-hover.png` });
    // The template's devices are present: process boxes with the first filled, ghost words, the marquee with a pause.
    const filled = await page.locator(".t-boxes > li").first().evaluate((el) => getComputedStyle(el).backgroundColor);
    check("home: process boxes, first one accent-filled", (await page.locator(".t-boxes > li").count()) >= 4 && filled === "rgb(137, 207, 240)", filled);
    const mq = page.locator(".x-marquee-btn");
    await mq.click();
    check("home: the marquee has a working pause button", (await page.locator(".x-marquee").getAttribute("data-paused")) === "true");
  });

  await step("home: no mock software anywhere", async () => {
    const mock = await page.locator(".os-shell, .os-panel, .os-row-btn, .os-switch, .os-picker").count();
    const body = await page.locator("main").innerText();
    check("home: no mock software anywhere", mock === 0 && !/Ticket \d{4}|Report #|Today's call list/.test(body), mock);
  });

  await step("home: faq opens", async () => {
    const d = page.locator(".os-faq details").first();
    await d.locator("summary").click();
    check("home: faq opens", await d.evaluate((el) => el.open));
  });

  await step("home: floating report button appears after scrolling", async () => {
    // Past the film: the button steps aside while the film is on screen.
    await page.evaluate(() => document.querySelector("#how-h").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(600);
    const f = page.locator(".os-float");
    check("home: floating report button appears after scrolling", (await f.count()) === 1 && (await f.getAttribute("href")) === "/report");
  });

  await step("nav links go where they say", async () => {
    const want = { Growth: "/growth", Operations: "/operations", "How it works": "/how-it-works", "Success story": "/success-stories" };
    let ok = true;
    const seen = [];
    for (const [label, href] of Object.entries(want)) {
      await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
      await page.locator(".os-nav a", { hasText: label }).first().click();
      await page.waitForURL("**" + href);
      const at = new URL(page.url()).pathname;
      seen.push(at);
      if (at !== href) ok = false;
    }
    check("nav links go where they say", ok, seen.join(" "));
    check("Enterprise is not in the header", (await page.locator(".os-nav a", { hasText: "Enterprise" }).count()) === 0);
  });

  await step("header: Blog and FAQ menus", async () => {
    await page.goto(BASE + "/growth", { waitUntil: "networkidle" });
    const blog = page.locator(".x-dd-trigger", { hasText: "Blog" });
    await blog.click();
    check("header: Blog opens on click", (await blog.getAttribute("aria-expanded")) === "true" && (await page.locator("#x-dd-blog .x-dd-link").count()) === 5);
    await page.waitForTimeout(350);
    const overlap = await page.evaluate(() => {
      const list = document.querySelector("#x-dd-blog .x-dd-list").getBoundingClientRect();
      const card = document.querySelector("#x-dd-blog .x-dd-feature").getBoundingClientRect();
      const r = getComputedStyle(document.querySelector("#x-dd-blog .x-dd-feature")).borderTopLeftRadius;
      return { listRight: Math.round(list.right), cardLeft: Math.round(card.left), radius: r, w: Math.round(list.width) };
    });
    check("header: the menu's photo card sits beside the links, not on them", overlap.listRight <= overlap.cardLeft + 1 && overlap.w >= 240 && overlap.radius === "0px", JSON.stringify(overlap));
    await page.screenshot({ path: `${OUT}/click-header-blog.png` });
    await page.keyboard.press("Escape");
    check("header: Escape closes it", (await page.locator("#x-dd-blog").count()) === 0);
    await page.locator(".x-dd-trigger", { hasText: "FAQ" }).hover();
    await page.waitForTimeout(250);
    check("header: FAQ opens on hover", (await page.locator("#x-dd-faq .x-dd-link").count()) === 5);
    await page.screenshot({ path: `${OUT}/click-header-faq.png` });
    await page.locator("#x-dd-faq .x-dd-link").nth(1).click();
    await page.waitForURL("**/faq#data-and-proof");
    check("header: a FAQ topic opens its group", (await page.locator("#data-and-proof details").count()) >= 4, page.url());
    await page.locator(".x-dd-trigger", { hasText: "Blog" }).click();
    await page.locator("#x-dd-blog .x-dd-link").first().click();
    await page.waitForURL("**/resources/**");
    check("header: a Blog link opens the article", (await page.locator("h1").count()) === 1, page.url());
  });

  await step("faq: links under answers resolve", async () => {
    await page.goto(BASE + "/faq", { waitUntil: "networkidle" });
    const hrefs = [...new Set(await page.locator(".x-faq-links a").evaluateAll((as) => as.map((a) => a.getAttribute("href"))))];
    const bad = [];
    for (const h of hrefs) {
      const r = await page.goto(BASE + h, { waitUntil: "domcontentloaded" });
      if (!r || r.status() !== 200) bad.push(`${h} ${r ? r.status() : 0}`);
    }
    check("faq: every link under an answer resolves", hrefs.length >= 8 && bad.length === 0, `${hrefs.length} links ${bad.join(" ")}`);
  });

  // 2026-12-31: the story went anonymous. The check that used to require the
  // client's name now requires the opposite: a real, indexable story that names
  // nobody.
  await step("success story: real, anonymous, indexable, with Article schema", async () => {
    await page.goto(BASE + "/success-stories/network-integrator", { waitUntil: "networkidle" });
    const robots = await page.locator('meta[name="robots"]').first().getAttribute("content");
    const ld = await page.locator('script[type="application/ld+json"]').evaluateAll((ss) => ss.map((s) => s.textContent).join(" "));
    const body = await page.locator("main").innerText();
    const named = BANNED.filter((w) => new RegExp(w).test(body) || new RegExp(w).test(ld));
    check(
      "success story: is indexable, has Article schema, names no client, no sample label",
      body.includes("Maryland network integrator") && !String(robots).includes("noindex") && ld.includes('"Article"') && named.length === 0 && !body.includes("Sample scope"),
      `${robots} ${named.join(",")}`
    );
  });

  await step("every internal link on the new pages answers", async () => {
    const seen = new Set();
    for (const [name, p] of PAGES) {
      if (!NEW.has(name)) continue;
      await page.goto(BASE + p, { waitUntil: "domcontentloaded" });
      for (const h of await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")))) seen.add(h.split("#")[0]);
    }
    const bad = [];
    for (const h of seen) {
      const r = await page.request.get(BASE + h, { maxRedirects: 5 });
      if (r.status() >= 400) bad.push(`${h} ${r.status()}`);
    }
    check("every internal link on the new pages answers", bad.length === 0, `${seen.size} links ${bad.join(" ")}`);
  });

  await step("redirects", async () => {
    const pairs = [["/about", "/why-simpl"], ["/blog", "/resources"], ["/start", "/enterprise"]];
    const got = [];
    for (const [from] of pairs) {
      await page.goto(BASE + from, { waitUntil: "domcontentloaded" });
      got.push(`${from}->${new URL(page.url()).pathname}`);
    }
    check("redirects", got.join(" ") === pairs.map(([a, b]) => `${a}->${b}`).join(" "), got.join(" "));
  });

  await step("operations: honest status chips", async () => {
    await page.goto(BASE + "/operations", { waitUntil: "networkidle" });
    const chips = await page.locator(".x-chip").allInnerTexts();
    check("operations: every workflow says whether it exists today", chips.length >= 6 && chips.some((c) => c.includes("Built with you")) && chips.some((c) => c.includes("Ready now")), chips.join(" | "));
  });

  await step("the old demo, audit and book addresses all open the one form", async () => {
    const got = [];
    for (const from of ["/demo", "/book", "/audit", "/scan", "/results", "/get-started?want=report"]) {
      await page.goto(BASE + from, { waitUntil: "domcontentloaded" });
      const u = new URL(page.url());
      got.push(`${from}->${u.pathname}${u.search}`);
    }
    check(
      "the old demo, audit and book addresses all open the one form",
      got.join(" ") === "/demo->/report /book->/get-started?want=call /audit->/get-started?want=audit /scan->/report /results->/report /get-started?want=report->/report",
      got.join(" "),
    );
    const legacy = await page.goto(BASE + "/audit?place=test", { waitUntil: "domcontentloaded" });
    check("the older scan report address still answers", legacy.status() === 200 && new URL(page.url()).pathname === "/audit", `${legacy.status()} ${page.url()}`);
    const arch = await page.goto(BASE + "/archive/scan", { waitUntil: "domcontentloaded" });
    const archRobots = await page.locator('meta[name="robots"]').first().getAttribute("content");
    check("archive: the old scanner still answers at /archive/scan and is noindex", arch.status() === 200 && String(archRobots).includes("noindex"), `${arch.status()} ${archRobots}`);
  });

  await step("no public page links to or embeds the demo", async () => {
    const bad = [];
    for (const p of ["/", "/growth", "/operations", "/enterprise", "/how-it-works", "/why-simpl", "/success-stories", "/resources", "/faq", "/get-started", "/report"]) {
      await page.goto(BASE + p, { waitUntil: "domcontentloaded" });
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      for (const h of hrefs) if (h === "/demo" || h === "/book" || h === "/audit" || h === "/scan" || h === "/results" || String(h).startsWith("/archive")) bad.push(`${p} -> ${h}`);
      if ((await page.locator("iframe").count()) > 0) bad.push(`${p} has an iframe`);
    }
    check("no public page links to or embeds the demo", bad.length === 0, bad.join("; "));
  });

  await step("the one form", async () => {
    await page.goto(BASE + "/get-started?want=audit&picks=reports,bogus", { waitUntil: "networkidle" });
    const pressed = await page.locator(".os-wants-grid .os-pick[aria-pressed='true']").count();
    check("form: ?want=audit ticks only the efficiency audit", pressed === 1 && (await page.locator(".os-wants-grid .os-pick[aria-pressed='true']").innerText()).includes("efficiency audit"), pressed);
    await page.screenshot({ path: `${OUT}/click-form-step1.png`, fullPage: true });

    await page.locator('main button[type="submit"]').click();
    const empties = await page.locator(".os-error").count();
    check("form: an empty form shows field errors and does not send", empties >= 4, empties);

    const form = page.locator(".os-start-form");
    await form.locator('input[autocomplete="name"]').fill("Site Check TEST");
    await form.locator('input[autocomplete="organization"]').fill("TEST, not a lead");
    await form.locator('input[type="email"]').fill("not-an-email");
    await form.locator("select").selectOption({ label: "Elevator service and modernization" });
    await page.locator('main button[type="submit"]').click();
    check("form: a bad email is caught before sending", flat(await page.locator(".os-error").first().innerText()).includes("valid work email"));

    // A TEST send against the real endpoint. Without a database the honest
    // error is the expected result, and no lead is created.
    await form.locator('input[type="email"]').fill("site-check-test@example.com");
    await page.getByRole("button", { name: "A call" }).click();
    await page.locator('main button[type="submit"]').click();
    await page.waitForSelector(".os-start-form .os-notice", { timeout: 20000 });
    const notice = flat(await page.locator(".os-start-form .os-notice").innerText());
    check("form: a failed send says so plainly and offers the team email (expected here: no database)", notice.includes("team@simpl.pro"), notice);
    await page.screenshot({ path: `${OUT}/click-form-send-failed.png`, fullPage: true });

    // The same send with the endpoint answering "saved", to see the next steps.
    let posts = 0;
    let lastBody = null;
    await page.route("**/api/contact", async (route) => {
      posts += 1;
      lastBody = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
    });
    await page.locator('main button[type="submit"]').click();
    await page.waitForSelector(".os-next", { timeout: 20000 });
    const next = flat(await page.locator(".os-start").innerText());
    check(
      "next steps: thanks by first name, the call step and the audit questions, no report link promised",
      next.includes("Thanks, Site.") && next.includes("Book your call") && next.includes("six questions") && !next.includes("report link"),
      next.slice(0, 260),
    );
    check("form: what was sent is what was typed", lastBody && lastBody.company === "TEST, not a lead" && lastBody.industry === "Elevator service and modernization" && lastBody.wants.join(",") === "audit,call" && lastBody.sourcePage === "/get-started", JSON.stringify(lastBody));
    check("next steps: still exactly one h1", (await page.locator("h1").count()) === 1);
    await page.screenshot({ path: `${OUT}/click-form-next-steps.png`, fullPage: true });

    // The six optional questions, answered right there.
    const nextBtn = page.locator(".os-audit-nav .os-btn");
    check("audit: Next is disabled until an answer is picked", await nextBtn.isDisabled());
    await page.getByRole("radio", { name: "From memory and old lists" }).click();
    await nextBtn.click();
    await page.getByRole("radio", { name: "Writing reports after jobs" }).click();
    await page.fill("#au-people", "4");
    await page.fill("#au-hours", "5");
    await nextBtn.click();
    await page.getByRole("button", { name: "Job notes into reports" }).click();
    await nextBtn.click();
    await page.fill("#au-reports", "8");
    await page.fill("#au-rhours", "1.5");
    await nextBtn.click();
    await page.getByRole("button", { name: "FieldBoss" }).click();
    await nextBtn.click();
    await page.getByRole("radio", { name: "Follow-ups that never happen" }).click();
    await nextBtn.click();
    const read = flat(await page.locator(".os-audit-card").innerText());
    check(
      "audit: first read uses the visitor's own math",
      read.includes("4 people x 5 hours a week = 20 hours a week") && read.includes("8 reports a week x 1.5 hours each = 12 hours a week") && read.includes("Field reports") && read.includes("FieldBoss"),
      read.slice(0, 300),
    );
    check("audit: it does not ask for name or email a second time", (await page.locator(".os-audit-card input[type='email']").count()) === 0);
    await page.getByRole("button", { name: "Send my answers" }).click();
    await page.waitForSelector(".os-audit-card .os-notice--ok", { timeout: 20000 });
    check(
      "audit: answers go out with the step 1 details and are marked as a follow-up",
      posts === 2 && lastBody.followUp === true && lastBody.email === "site-check-test@example.com" && String(lastBody.message).includes("20 hours a week"),
      JSON.stringify(lastBody).slice(0, 300),
    );
    await page.screenshot({ path: `${OUT}/click-audit-sent.png`, fullPage: true });
    await page.unroute("**/api/contact");
  });

  await step("a call request shows the booking step", async () => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) }));
    await page.goto(BASE + "/get-started?want=call", { waitUntil: "networkidle" });
    const form = page.locator(".os-start-form");
    await form.locator('input[autocomplete="name"]').fill("Site Check TEST");
    await form.locator('input[autocomplete="organization"]').fill("TEST, not a lead");
    await form.locator('input[type="email"]').fill("site-check-test@example.com");
    await form.locator("select").selectOption({ index: 2 });
    await page.locator('main button[type="submit"]').click();
    await page.waitForSelector(".os-next", { timeout: 20000 });
    const t = flat(await page.locator(".os-next").innerText());
    check("next steps: a call request shows how the call gets booked", t.includes("Book your call") && (t.includes("Pick a time") || t.includes("We will email you two times")) && !t.includes("report link"), t.slice(0, 220));
    await page.screenshot({ path: `${OUT}/click-form-call.png`, fullPage: true });
    await page.unroute("**/api/contact");
  });

  await step("the market report: gate, report, booking step", async () => {
    // Every network answer is mocked here, so the check never spends a scan
    // and never fetches a real company's website. The live flow was checked by
    // hand on three real companies.
    let posted = null;
    await page.route("**/api/contact", async (route) => {
      posted = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, reportToken: "test-token" }) });
    });
    await page.route("**/scan/full", (route) => route.fulfill({
      status: 200, contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "POST, OPTIONS" },
      body: JSON.stringify({ url: "https://example-test.com/", response_time_ms: 240, ssl_valid: true, ssl_days_remaining: 60, social_profiles: ["Facebook"], gbp_place_id: null, gbp_rating: null, gbp_review_count: null }),
    }));
    const facts = {
      ok: true, url: "https://example-test.com/", status: 200, title: "Test Elevator Co | Elevator service", metaDescription: null,
      h1: ["Elevator service"], h2: [], opening: ["We service elevators."], words: 400, thin: false, jsonLdTypes: [], faqOnPage: false,
      ogImage: false, viewport: true, phones: [], emails: 0, forms: 0, ctas: [], trade: { inTitleOrH1: [{ label: "elevator", quote: "Test Elevator Co | Elevator service" }], inText: [] },
      audience: [], generic: null, places: [], proof: [], images: { total: 2, noAlt: 1 }, headers: { hsts: true, csp: false, frame: false, nosniff: true },
      robots: { found: true, blocksAll: false, aiBlocked: [], sitemaps: [] }, sitemap: { found: false, url: null }, llms: false, readAt: new Date().toISOString(),
    };
    await page.route("**/api/report/site", (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, facts }) }));

    await page.goto(BASE + "/report", { waitUntil: "networkidle" });
    check("report page: one h1 and the gate form", (await page.locator("h1").count()) === 1 && (await page.locator("form.rp-form").count()) === 1);
    const ld = await page.locator('script[type="application/ld+json"]').evaluateAll((ss) => ss.map((s) => s.textContent).join(" "));
    check("report page: FAQPage, Service and WebPage schema", ld.includes('"FAQPage"') && ld.includes('"Service"') && ld.includes('"WebPage"'));
    const faqQs = await page.locator(".os-faq summary").count();
    check("report page: FAQ shows the same questions the schema lists", faqQs >= 5 && (ld.match(/"Question"/g) || []).length === faqQs, `${faqQs}`);

    await page.locator("form.rp-form button[type='submit']").click();
    const empties = await page.locator("form.rp-form .os-error").count();
    check("report gate: an empty form shows every field error and does not send", empties >= 9 && posted === null, empties);

    const f = page.locator("form.rp-form");
    await f.locator('input[autocomplete="name"]').fill("Site Check TEST");
    await f.locator('input[autocomplete="organization-title"]').fill("Sales lead");
    await f.locator('input[type="email"]').fill("site-check-test@example.com");
    await f.locator('input[type="tel"]').fill("919 555 0100");
    await f.locator('input[autocomplete="organization"]').fill("TEST, not a lead");
    await f.locator('input[autocomplete="url"]').fill("example-test.com");
    await f.locator("select").nth(0).selectOption("sales");
    await f.locator("select").nth(1).selectOption("elevator");
    await f.locator("select").nth(2).selectOption("MD");
    await page.screenshot({ path: `${OUT}/click-report-gate.png`, fullPage: true });
    await f.locator("button[type='submit']").click();
    await page.waitForSelector("article.rp", { timeout: 20000 });
    await page.waitForFunction(() => !document.querySelector(".rp-pending"), null, { timeout: 30000 });
    check(
      "report gate: every field goes to the lead route, tagged as a report lead",
      posted && posted.sourcePage === "/report" && posted.phone === "919 555 0100" && posted.role === "Sales lead" && posted.relation === "sales" && posted.trade === "elevator" && posted.state === "MD" && posted.website === "example-test.com" && posted.hp === "",
      JSON.stringify(posted),
    );
    const body = flat(await page.locator("article.rp").innerText());
    check("report: opens at once with one h1 and all five sections", (await page.locator("h1").count()) === 1 && ["Your market on the public record", "Your business online", "Positioning and marketing audit", "What Simpl would do first", "Sales audit"].every((t) => body.includes(t)), body.slice(0, 200));
    check("report: Maryland elevator shows the verified records with their links", body.includes("$18,587,410") && (await page.locator("article.rp .x-records a[href^='https://']").count()) === 10);
    check("report: three moves", (await page.locator(".rp-moves > li").count()) === 3);
    check("report: findings come from this run (title quoted, alt count, no Google profile claimed)", body.includes('"Test Elevator Co | Elevator service"') && body.includes("1 of 2 images") && body.includes("did not match a Google Business Profile"));
    check("report: no scores, no banned names, no dashes", !/\b\d{1,3}\/100\b|grade [A-F]\b/i.test(body) && !/[—–]/.test(body) && !BANNED.some((w) => new RegExp(w).test(body)));
    check("report: print button and booking step", (await page.locator("article.rp button", { hasText: "Print or save as PDF" }).count()) === 1 && /Pick a time for my walkthrough|We will email you two times/.test(body));
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    check("report: no sideways scroll", sideways);
    await page.locator("#rp-book").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${OUT}/click-report-booking.png` });
    await page.getByRole("button", { name: "Answer the six questions" }).click();
    check("report: the sales audit opens, labeled as their own answers", (await page.locator(".rp-audit .os-audit-card").count()) === 1 && (await page.locator(".rp-audit .rp-label").innerText()).toLowerCase().includes("your own answers"));
    await page.screenshot({ path: `${OUT}/click-report-full.png`, fullPage: true });

    // A failed scan and a failed homepage read are said plainly, and the rest stands.
    await page.unroute("**/scan/full");
    await page.unroute("**/api/report/site");
    await page.route("**/scan/full", (route) => route.fulfill({ status: 500, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "POST, OPTIONS" }, body: "{}" }));
    await page.route("**/api/report/site", (route) => route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ ok: false, error: "We could not read that website." }) }));
    await page.goto(BASE + "/report", { waitUntil: "networkidle" });
    for (const [sel, val] of [['input[autocomplete="name"]', "Site Check TEST"], ['input[autocomplete="organization-title"]', "Owner"], ['input[type="email"]', "site-check-test@example.com"], ['input[type="tel"]', "919 555 0100"], ['input[autocomplete="organization"]', "TEST, not a lead"], ['input[autocomplete="url"]', "example-test.com"]]) await page.locator(`form.rp-form ${sel}`).fill(val);
    await page.locator("form.rp-form select").nth(0).selectOption("owner");
    await page.locator("form.rp-form select").nth(1).selectOption("fire");
    await page.locator("form.rp-form select").nth(2).selectOption("IN");
    await page.locator("form.rp-form button[type='submit']").click();
    await page.waitForSelector("article.rp", { timeout: 20000 });
    await page.waitForFunction(() => !document.querySelector(".rp-pending"), null, { timeout: 30000 });
    const failed = flat(await page.locator("article.rp").innerText());
    check("report: failures are stated per section and the records still show", failed.includes("The site scan did not finish") && failed.includes("We could not read your homepage") && failed.includes("has not catalogued Indiana") && failed.includes("SAM.gov"), failed.slice(0, 300));
    await page.unroute("**/scan/full");
    await page.unroute("**/api/report/site");
    await page.unroute("**/api/contact");
  });

  check("no uncaught page errors during the click-through", errs.length === 0, errs.join(" | "));
  await ctx.close();
}

// Phone menu.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.locator(".os-menu-btn").click();
    const links = await page.locator(".os-mobile .os-mobile-link").count();
    const groups = await page.locator(".os-mobile .os-mobile-group a").count();
    check("phone: menu opens with every link", links === 4 && groups === 11, `${links} + ${groups}`);
    await page.screenshot({ path: `${OUT}/click-phone-menu.png` });
    await page.locator(".os-mobile .os-mobile-link", { hasText: "Operations" }).click();
    await page.waitForURL("**/operations");
    await page.waitForTimeout(300);
    check("phone: menu link navigates and the menu closes", (await page.locator(".os-mobile").count()) === 0);
  } catch (e) {
    check("phone: menu", false, "threw: " + String(e.message).split("\n")[0]);
  }
  await ctx.close();
}

await browser.close();
const failed = report.checks.filter((c) => !c.ok);
report.summary = { total: report.checks.length, failed: failed.length };
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(`\n${report.checks.length - failed.length} of ${report.checks.length} checks passed`);
