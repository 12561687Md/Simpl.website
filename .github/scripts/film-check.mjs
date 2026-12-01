// Watches the homepage film the way a visitor meets it, at two laptop sizes
// and a phone: poster first, no layout shift, the right cut for the width,
// muted and inline, controls inside the screen, a text version, and frames of
// the film at its embedded size to read by eye. Also photographs the real
// product screens on the home, Growth and Enterprise pages.
//
// Audio is muted at the browser level; nothing here can make a sound.
// Run under the shared browser lock. Output: ./site-check/film-*.png + film.json
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = process.env.OUT_DIR || "site-check";
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok: !!ok, detail: String(detail).slice(0, 300) });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail !== "" ? "  | " + String(detail).slice(0, 220) : ""}`);
};

const SIZES = [
  { tag: "1366", width: 1366, height: 768, phone: false },
  { tag: "1440", width: 1440, height: 900, phone: false },
  { tag: "390", width: 390, height: 844, phone: true },
];
// Moments worth reading at the embedded size: the hook, the bars, small type
// over footage, a product screen, the end card.
const MOMENTS = [0.5, 8, 16.5, 22, 41, 47, 57, 63];

// The film is H.264, which Playwright's own Chromium build cannot decode. Use
// an installed browser: PW_CHANNEL=msedge (Windows) or PW_CHANNEL=chrome.
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge", args: ["--mute-audio"] });

for (const s of SIZES) {
  const ctx = await browser.newContext({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: s.phone ? 2 : 1,
    isMobile: s.phone,
    hasTouch: s.phone,
  });
  const page = await ctx.newPage();
  const requests = [];
  page.on("request", (r) => { if (/\/video\//.test(r.url())) requests.push(r.url().replace(BASE, "")); });
  await page.addInitScript(() => {
    window.__cls = 0;
    try {
      new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    } catch { /* not supported */ }
  });

  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const early = [...requests];
  check(`${s.tag}: no film file is fetched before the film is near the screen`, !early.some((u) => u.endsWith(".mp4")), early.join(" "));

  // The shape of the box before any script decision, straight from CSS.
  const first = await page.evaluate(() => {
    const b = document.querySelector("#film .os-video").getBoundingClientRect();
    return { w: Math.round(b.width), h: Math.round(b.height) };
  });
  const ratio = first.w / first.h;
  check(`${s.tag}: the box has its final shape on first paint (${s.phone ? "9:16" : "16:9"})`, s.phone ? Math.abs(ratio - 9 / 16) < 0.02 : Math.abs(ratio - 16 / 9) < 0.02, `${first.w}x${first.h}`);

  // Go to the film the way the hero invites: its "Watch the film" link.
  await page.locator(".x-hero a[href='#film-player']").click();
  await page.waitForTimeout(900);
  const land = await page.evaluate(() => { const r = document.querySelector("#film-player").getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), ih: window.innerHeight }; });
  check(`${s.tag}: "Watch the film" lands with the whole frame on screen`, land.top >= 0 && land.bottom <= land.ih, JSON.stringify(land));
  const posterSrc = await page.evaluate(() => document.querySelector("#film .os-video img").currentSrc);
  check(`${s.tag}: the poster is the ${s.phone ? "vertical" : "wide"} frame, with alt text`, posterSrc.endsWith(s.phone ? "brand-poster-vertical.jpg" : "brand-poster.jpg") && (await page.locator("#film .os-video img").getAttribute("alt")).length > 20, posterSrc);
  await page.screenshot({ path: `${OUT}/film-${s.tag}-1-arrive.png` });

  await page.waitForFunction(() => { const v = document.querySelector("#film video"); return v && v.readyState >= 2; }, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => {
    const v = document.querySelector("#film video");
    if (!v) return null;
    const b = document.querySelector("#film .os-video").getBoundingClientRect();
    const btnEl = document.querySelector("#film .os-video-restart");
    const btn = btnEl ? btnEl.getBoundingClientRect() : { top: 0, bottom: 0, left: 0, right: 0, height: 0 };
    return { src: v.currentSrc, muted: v.muted, inline: v.playsInline, paused: v.paused, t: v.currentTime, controls: v.controls, vw: v.videoWidth, vh: v.videoHeight, onPicture: document.querySelectorAll("#film .os-video .os-video-play").length, floating: document.querySelectorAll(".os-float").length, box: { top: Math.round(b.top), bottom: Math.round(b.bottom), w: Math.round(b.width), h: Math.round(b.height) }, btn: { top: Math.round(btn.top), bottom: Math.round(btn.bottom), left: Math.round(btn.left), right: Math.round(btn.right), h: Math.round(btn.height) }, ih: window.innerHeight, iw: window.innerWidth, hasAudio: !!(v.mozHasAudio || v.webkitAudioDecodedByteCount || (v.audioTracks && v.audioTracks.length)) };
  });
  check(`${s.tag}: the loop starts by itself, muted and inline`, st && st.muted && st.inline && !st.paused && st.t > 0, JSON.stringify(st));
  check(`${s.tag}: the ${s.phone ? "9:16" : "16:9"} file is the one served`, st && st.src.endsWith(s.phone ? "brand-vertical.mp4" : "brand.mp4") && (s.phone ? st.vh > st.vw : st.vw > st.vh), st ? `${st.src} ${st.vw}x${st.vh}` : "");
  check(`${s.tag}: the file has no audio track`, st && !st.hasAudio);
  check(`${s.tag}: the whole frame fits on one screen under the header`, st && st.box.h <= st.ih - 60, st ? `${st.box.w}x${st.box.h} in ${st.iw}x${st.ih}` : "");
  check(`${s.tag}: nothing sits on the picture while it plays (no button, no floating button)`, st && st.onPicture === 0 && st.floating === 0, st ? `${st.onPicture} ${st.floating}` : "");
  check(`${s.tag}: the play control is under the frame, on screen, at least 44px tall`, st && st.btn.h >= 44 && st.btn.left >= 0 && st.btn.right <= st.iw && st.btn.top >= st.box.bottom, st ? JSON.stringify(st.btn) : "");

  // Read the film at its embedded size.
  for (const t of MOMENTS) {
    await page.evaluate(async (time) => {
      const v = document.querySelector("#film video");
      await new Promise((res) => { v.addEventListener("seeked", res, { once: true }); v.currentTime = time; });
    }, t);
    await page.waitForTimeout(120);
    await page.locator("#film .os-video").screenshot({ path: `${OUT}/film-${s.tag}-at-${String(t).replace(".", "_")}s.png` });
  }

  // Press play: the player's own controls, still inline, still no sound.
  await page.locator("#film .os-video-restart").click();
  await page.waitForFunction(() => { const v = document.querySelector("#film video"); return v && v.controls && v.readyState >= 2; }, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const full = await page.evaluate(() => {
    const v = document.querySelector("#film video");
    const r = v.getBoundingClientRect();
    return { src: v.currentSrc, controls: v.controls, inline: v.playsInline, paused: v.paused, vw: v.videoWidth, vh: v.videoHeight, top: Math.round(r.top), bottom: Math.round(r.bottom), ih: window.innerHeight, fs: !!document.fullscreenElement };
  });
  check(`${s.tag}: Play gives real controls, inline, with the same cut (not the wide one cropped)`, full.controls && full.inline && !full.fs && full.src.endsWith(s.phone ? "brand-vertical.mp4" : "brand.mp4"), JSON.stringify(full));
  await page.evaluate(() => document.querySelector("#film .os-video").scrollIntoView({ block: "center" }));
  await page.waitForTimeout(300);
  const reach = await page.evaluate(() => { const r = document.querySelector("#film video").getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), ih: window.innerHeight }; });
  check(`${s.tag}: the control bar at the bottom of the player is on screen`, reach.top >= 0 && reach.bottom <= reach.ih, JSON.stringify(reach));
  await page.mouse.move(s.width / 2, Math.min(reach.bottom - 30, s.height - 30));
  await page.screenshot({ path: `${OUT}/film-${s.tag}-2-playing.png` });

  // The text version.
  await page.locator("#film .os-video-text summary").click();
  const lines = await page.locator("#film .os-video-text li").count();
  check(`${s.tag}: the film has a text version that opens`, lines >= 6 && (await page.locator("#film .os-video-text li").first().isVisible()), lines);
  await page.locator("#film").screenshot({ path: `${OUT}/film-${s.tag}-3-text.png` });

  const cls = await page.evaluate(() => window.__cls);
  check(`${s.tag}: layout shift across the visit stays under 0.1`, cls < 0.1, cls.toFixed(4));
  const side = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`${s.tag}: no sideways scroll with the film open`, side <= 1, side);
  await ctx.close();
}

// Reduced motion: the poster and the button, nothing moves by itself.
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelector("#film").scrollIntoView());
  await page.waitForTimeout(800);
  check("reduced motion: no loop is started, the poster and the play button stay", (await page.locator("#film video").count()) === 0 && (await page.locator("#film .os-video-play").isVisible()));
  await ctx.close();
}

// The real product screens, photographed where they sit.
for (const [tag, width, height] of [["1366", 1366, 768], ["390", 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", deviceScaleFactor: tag === "390" ? 2 : 1 });
  const page = await ctx.newPage();
  for (const [name, path, sel] of [["home-work", "/", "section[aria-labelledby='work-h']"], ["growth-screens", "/growth", "section[aria-labelledby='sees-h']"], ["enterprise-screens", "/enterprise", "section[aria-labelledby='diff-h']"]]) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
    await page.waitForTimeout(700);
    const info = await page.evaluate((selector) => {
      const sec = document.querySelector(selector);
      const out = { n: 0, broken: [], poke: [], chrome: document.querySelectorAll(".t-screen-bar").length };
      for (const fig of sec.querySelectorAll(".t-screen")) {
        out.n++;
        const img = fig.querySelector("img");
        if (!img.complete || img.naturalWidth === 0) out.broken.push(img.getAttribute("src"));
        if (!img.getAttribute("alt") || !img.getAttribute("width") || !img.getAttribute("height")) out.broken.push("missing alt or size");
        const f = fig.getBoundingClientRect();
        const w = fig.closest(".os-wrap").getBoundingClientRect();
        if (f.right > w.right + 1 || f.left < w.left - 1) out.poke.push(`figure ${Math.round(f.left)}-${Math.round(f.right)}`);
        const cap = fig.querySelector("figcaption");
        if (cap.scrollWidth > cap.clientWidth + 1) out.poke.push("caption overflows");
      }
      return out;
    }, sel);
    check(`${tag} ${name}: ${info.n} real screens load, sized, with alt text, inside their column, no drawn browser bar`, info.n > 0 && info.broken.length === 0 && info.poke.length === 0 && info.chrome === 0, JSON.stringify(info));
    await page.locator(sel).screenshot({ path: `${OUT}/screens-${tag}-${name}.png` });
  }
  await ctx.close();
}

await browser.close();
const failed = results.filter((c) => !c.ok);
fs.writeFileSync(`${OUT}/film.json`, JSON.stringify({ results, summary: { total: results.length, failed: failed.length } }, null, 2));
console.log(`\n${results.length - failed.length} of ${results.length} film and screen checks passed`);
