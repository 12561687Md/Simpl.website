// Opens every page of the built site in a real browser, in GitHub's cloud:
// full-page screenshots at desktop and phone widths, a click-through of every
// control, and a few hard checks (one H1, no sideways scroll, valid JSON-LD).
//
// Run by .github/workflows/check.yml after `next build` and `next start`.
// Output: ./site-check/ (screenshots) and ./site-check/report.json.
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = "site-check";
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
  ["faq", "/faq"],
  ["audit", "/audit"],
  ["demo", "/demo"],
  ["book", "/book"],
  ["old-blog-post", "/blog/how-to-rank-higher-on-google-maps"],
  ["old-service", "/services/local-seo"],
  ["old-privacy", "/privacy"],
];
const NEW = new Set(["home", "growth", "operations", "enterprise", "how-it-works", "why-simpl", "success-stories", "resources", "article", "faq", "audit", "demo", "book"]);

const report = { pages: [], checks: [] };
const flat = (s) => String(s).replace(/\s+/g, " ").trim();
const check = (name, ok, detail = "") => {
  report.checks.push({ name, ok: !!ok, detail: flat(detail).slice(0, 400) });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail !== "" ? "  | " + flat(detail).slice(0, 220) : ""}`);
};

const browser = await chromium.launch();

async function shoot(width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const consoleErrors = [];
  // The two Vercel analytics scripts only exist on Vercel. Off Vercel they 404
  // and the browser logs a generic "Failed to load resource" for each, so 404s
  // are tracked by URL here and those two are expected.
  const expected404 = (u) => u.includes("/_vercel/");
  page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("Failed to load resource")) consoleErrors.push(m.text()); });
  page.on("response", (r) => { if (r.status() >= 400 && !expected404(r.url())) consoleErrors.push(`${r.status()} ${r.url()}`); });
  page.on("pageerror", (e) => consoleErrors.push("pageerror: " + e.message));
  for (const [name, path] of PAGES) {
    consoleErrors.length = 0;
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => {
      const de = document.documentElement;
      const wide = [];
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > window.innerWidth + 1 && getComputedStyle(el).position !== "fixed") {
          wide.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} right=${Math.round(r.right)}`);
          if (wide.length >= 5) break;
        }
      }
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try { JSON.parse(s.textContent || ""); return true; } catch { return false; }
      });
      return {
        h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.replace(/\s+/g, " ").trim()),
        title: document.title,
        scrollW: de.scrollWidth,
        innerW: window.innerWidth,
        wide,
        ldOk: ld.every(Boolean),
        ldCount: ld.length,
      };
    });
    await page.screenshot({ path: `${OUT}/${tag}-${name}.png`, fullPage: true });
    report.pages.push({ tag, name, path, status: res ? res.status() : 0, ...info, consoleErrors: [...consoleErrors] });
    check(`${tag} ${name}: status 200`, res && res.status() === 200, res ? res.status() : "no response");
    check(`${tag} ${name}: no sideways scroll`, info.scrollW <= info.innerW + 1, `${info.scrollW} vs ${info.innerW} ${info.wide.join("; ")}`);
    if (NEW.has(name)) {
      check(`${tag} ${name}: exactly one h1`, info.h1.length === 1, info.h1.join(" || "));
      check(`${tag} ${name}: JSON-LD parses`, info.ldOk, info.ldCount);
      check(`${tag} ${name}: no console errors`, consoleErrors.length === 0, consoleErrors.join(" | "));
    }
  }
  await ctx.close();
}

await shoot(1366, 900, "desktop");
await shoot(390, 844, "phone");

// Above-the-fold shots of the homepage at other widths, with motion ON.
for (const [w, h] of [[360, 780], [768, 1024], [1280, 800], [1536, 864], [1920, 1080]]) {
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
  if (w === 1280) {
    await page.waitForTimeout(3600);
    await page.screenshot({ path: `${OUT}/fold-${w}-home-rotated.png` });
  }
  // The older service pages reveal their content with scripted motion, so a
  // still, full-page capture shows them half empty. Look at one the way a
  // visitor does: motion on, at the top, then scrolled.
  if (w === 1366 || w === 1280) {
    await page.goto(BASE + "/services/local-seo", { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${OUT}/fold-${w}-old-service-top.png` });
    const heroText = await page.evaluate(() => {
      const h = document.querySelector("h1");
      if (!h) return "NO H1";
      const cs = getComputedStyle(h);
      return `${h.textContent.trim().slice(0, 40)} | opacity ${cs.opacity} visibility ${cs.visibility}`;
    });
    check(`fold ${w}: old service page headline is visible with motion on`, !heroText.includes("opacity 0 ") && !heroText.includes("hidden"), heroText);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/fold-${w}-old-service-scrolled.png` });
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

  await step("home: call list row opens its source", async () => {
    await page.locator(".os-hero .os-row-btn").nth(1).click();
    const link = page.locator(".os-hero .os-row-detail a");
    const href = await link.getAttribute("href");
    check("home: call list row opens its source", (await link.count()) === 1 && href.startsWith("https://"), href);
  });

  await step("home: problem 4 shows the ticket screen", async () => {
    await page.locator(".os-switch-list button").nth(3).click();
    await page.waitForTimeout(300);
    const txt = await page.locator(".os-switch-stage").innerText();
    check("home: problem 4 shows the ticket screen", txt.includes("Ticket 2087"), txt.slice(0, 80));
    await page.locator(".os-switch-stage").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${OUT}/click-home-problem4.png` });
    await page.locator(".os-switch-list button").nth(3).press("ArrowDown");
    const txt2 = await page.locator(".os-switch-stage").innerText();
    check("home: arrow key moves to problem 5", txt2.includes("Sent to your CRM"), txt2.slice(0, 80));
  });

  await step("home: faq opens", async () => {
    const d = page.locator(".os-faq details").first();
    await d.locator("summary").click();
    check("home: faq opens", await d.evaluate((el) => el.open));
  });

  await step("home: floating audit button appears after scrolling", async () => {
    await page.evaluate(() => window.scrollTo(0, 2400));
    await page.waitForTimeout(600);
    const f = page.locator(".os-float");
    check("home: floating audit button appears after scrolling", (await f.count()) === 1 && (await f.getAttribute("href")) === "/audit");
  });

  await step("nav links go where they say", async () => {
    const want = { Growth: "/growth", Operations: "/operations", Enterprise: "/enterprise", "How it works": "/how-it-works", Stories: "/success-stories", Resources: "/resources" };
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

  await step("operations: picker", async () => {
    await page.goto(BASE + "/operations", { waitUntil: "networkidle" });
    await page.locator(".os-picker .os-pick").nth(0).click();
    await page.locator(".os-picker .os-pick").nth(2).click();
    const out = await page.locator(".os-picker-out").innerText();
    const href = await page.locator(".os-picker-out a.os-btn").getAttribute("href");
    check("operations: picker assembles a system and hands picks to the audit", out.includes("2 pieces") && out.includes("Enterprise") && href.includes("picks=who-to-call%2Creports"), `${href} | ${out.slice(0, 140)}`);
    await page.locator(".os-picker").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${OUT}/click-operations-picker.png` });
  });

  await step("demo filters", async () => {
    await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Montgomery", exact: true }).click();
    const one = await page.locator(".os-demo-grid").innerText();
    check("demo: county filter narrows the list", one.includes("Showing 1 of 10") && one.includes("$11,800,000"), one.slice(0, 160));
    await page.getByRole("button", { name: "All counties", exact: true }).click();
    await page.getByRole("button", { name: "Contract signed", exact: true }).click();
    const two = await page.locator(".os-demo-grid").innerText();
    check("demo: reason filter narrows the list", two.includes("Showing 1 of 10") && two.includes("Fort Detrick"), two.slice(0, 160));
    await page.getByRole("button", { name: "Every reason", exact: true }).click();
    const all = await page.locator(".os-demo-grid").innerText();
    check("demo: all ten records, total matches the sum of the rows", all.includes("Showing 10 of 10") && all.includes("$38,864,824.05"), all.slice(0, 160));
    const rows = await page.locator(".os-demo-grid .os-row-btn").count();
    check("demo: ten rows render", rows === 10, rows);
    await page.screenshot({ path: `${OUT}/click-demo-all.png`, fullPage: true });
    await page.getByRole("button", { name: "Network and low voltage", exact: true }).click();
    const none = await page.locator(".os-demo-grid").innerText();
    check("demo: an unbuilt trade says so and shows no rows", none.includes("We have not built a public sample") && (await page.locator(".os-row-btn").count()) === 0, none.slice(0, 120));
    await page.screenshot({ path: `${OUT}/click-demo-unbuilt-trade.png`, fullPage: true });
  });

  await step("audit end to end", async () => {
    await page.goto(BASE + "/audit?picks=reports,bogus", { waitUntil: "networkidle" });
    const next = page.locator(".os-audit-nav .os-btn");
    check("audit: Next is disabled until an answer is picked", await next.isDisabled());
    await page.getByRole("radio", { name: "From memory and old lists" }).click();
    await next.click();
    await page.getByRole("radio", { name: "Writing reports after jobs" }).click();
    await page.fill("#au-people", "4");
    await page.fill("#au-hours", "5");
    await next.click();
    await page.getByRole("button", { name: "Job notes into reports" }).click();
    await next.click();
    await page.fill("#au-reports", "8");
    await page.fill("#au-rhours", "1.5");
    await next.click();
    await page.getByRole("button", { name: "FieldBoss" }).click();
    await next.click();
    await page.getByRole("radio", { name: "Follow-ups that never happen" }).click();
    await next.click();
    const read = flat(await page.locator(".os-audit-card").innerText());
    check(
      "audit: first read uses the visitor's own math",
      read.includes("4 people x 5 hours a week = 20 hours a week") && read.includes("8 reports a week x 1.5 hours each = 12 hours a week") && read.includes("Field reports") && read.includes("FieldBoss"),
      read.slice(0, 300),
    );
    await page.screenshot({ path: `${OUT}/click-audit-first-read.png`, fullPage: true });
    // A TEST submission. There is no database in this environment, so the
    // honest error state is the expected result.
    const card = page.locator(".os-audit-card");
    await card.locator('input[autocomplete="name"]').fill("Site Check TEST");
    await card.locator('input[autocomplete="organization"]').fill("TEST, not a lead");
    await card.locator('input[type="email"]').fill("not-an-email");
    await card.locator('button[type="submit"]').click();
    check("audit: a bad email is caught before sending", (await card.locator(".os-error").first().innerText()).includes("valid email"));
    await card.locator('input[type="email"]').fill("site-check-test@example.com");
    await card.locator('button[type="submit"]').click();
    await page.waitForSelector(".os-audit-card .os-notice", { timeout: 20000 });
    const notice = await card.locator(".os-notice").last().innerText();
    check("audit: submit shows a clear result (an error is expected here: no database in this environment)", notice.length > 10, notice);
    await page.screenshot({ path: `${OUT}/click-audit-submit-result.png`, fullPage: true });
  });

  await step("book form validates", async () => {
    await page.goto(BASE + "/book", { waitUntil: "networkidle" });
    await page.locator('main button[type="submit"]').click();
    const n = await page.locator(".os-error").count();
    check("book: empty form shows field errors and does not send", n >= 2, n);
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
    check("phone: menu opens with every link", links === 8, links);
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
