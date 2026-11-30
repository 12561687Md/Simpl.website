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
  ["get-started", "/get-started"],
  ["old-blog-post", "/blog/how-to-rank-higher-on-google-maps"],
  ["old-service", "/services/local-seo"],
  ["old-privacy", "/privacy"],
];
const NEW = new Set(["home", "growth", "operations", "enterprise", "how-it-works", "why-simpl", "success-stories", "resources", "article", "faq", "get-started"]);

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
    check("home: floating audit button appears after scrolling", (await f.count()) === 1 && (await f.getAttribute("href")) === "/get-started?want=audit");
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
    check("operations: picker assembles a system and hands picks to the audit", out.includes("2 pieces") && out.includes("Enterprise") && href.startsWith("/get-started?want=audit&picks=who-to-call%2Creports"), `${href} | ${out.slice(0, 140)}`);
    await page.locator(".os-picker").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${OUT}/click-operations-picker.png` });
  });

  await step("the old demo, audit and book addresses all open the one form", async () => {
    const got = [];
    for (const from of ["/demo", "/book", "/audit"]) {
      await page.goto(BASE + from, { waitUntil: "domcontentloaded" });
      const u = new URL(page.url());
      got.push(`${from}->${u.pathname}${u.search}`);
    }
    check(
      "the old demo, audit and book addresses all open the one form",
      got.join(" ") === "/demo->/get-started?want=demo /book->/get-started?want=call /audit->/get-started?want=audit",
      got.join(" "),
    );
    const legacy = await page.goto(BASE + "/audit?place=test", { waitUntil: "domcontentloaded" });
    check("the older scan report address still answers", legacy.status() === 200 && new URL(page.url()).pathname === "/audit", `${legacy.status()} ${page.url()}`);
  });

  await step("no public page links to or embeds the demo", async () => {
    const bad = [];
    for (const p of ["/", "/growth", "/operations", "/enterprise", "/how-it-works", "/why-simpl", "/resources", "/faq", "/get-started"]) {
      await page.goto(BASE + p, { waitUntil: "domcontentloaded" });
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      for (const h of hrefs) if (h === "/demo" || h === "/book" || h === "/audit") bad.push(`${p} -> ${h}`);
      if ((await page.locator("iframe").count()) > 0) bad.push(`${p} has an iframe`);
    }
    check("no public page links to or embeds the demo", bad.length === 0, bad.join("; "));
  });

  await step("the one form", async () => {
    await page.goto(BASE + "/get-started?want=demo&picks=reports,bogus", { waitUntil: "networkidle" });
    const pressed = await page.locator(".os-wants-grid .os-pick[aria-pressed='true']").count();
    check("form: a button that asked for the demo ticks only the demo", pressed === 1 && (await page.locator(".os-wants-grid .os-pick[aria-pressed='true']").innerText()).includes("demo"), pressed);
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

    // A TEST send against the real endpoint. This environment has no database,
    // so the honest error is the expected result, and no lead is created.
    await form.locator('input[type="email"]').fill("site-check-test@example.com");
    await page.getByRole("button", { name: "The free efficiency audit" }).click();
    await page.locator('main button[type="submit"]').click();
    await page.waitForSelector(".os-start-form .os-notice", { timeout: 20000 });
    const notice = flat(await page.locator(".os-start-form .os-notice").innerText());
    check("form: a failed send says so plainly and offers the team email (expected here: no database)", notice.includes("team@simpl.pro") && !notice.includes("Localhost only"), notice);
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
      "next steps: thanks by first name, demo link on its way, the audit questions offered",
      next.includes("Thanks, Site.") && next.includes("Your demo link is on its way") && next.includes("six questions") && !next.includes("Book your call"),
      next.slice(0, 260),
    );
    check("form: what was sent is what was typed", lastBody && lastBody.company === "TEST, not a lead" && lastBody.industry === "Elevator service and modernization" && lastBody.wants.join(",") === "demo,audit" && lastBody.sourcePage === "/get-started", JSON.stringify(lastBody));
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
      posts === 2 && lastBody.followUp === true && lastBody.email === "site-check-test@example.com" && String(lastBody.message).includes("20 hours a week") && String(lastBody.message).includes("Every job turns into a report"),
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
    check("next steps: a call request shows how the call gets booked", t.includes("Book your call") && (t.includes("Pick a time") || t.includes("We will email you two times")) && !t.includes("demo link"), t.slice(0, 220));
    await page.screenshot({ path: `${OUT}/click-form-call.png`, fullPage: true });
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
