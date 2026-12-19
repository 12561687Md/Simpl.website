"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Btn } from "../ui";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { CLAIM, CONSULT, SLOGAN } from "../../../lib/os/site";
import { HERO_TERMS } from "../../../lib/os/niches";

/**
 * THE HOMEPAGE HERO, Kopp pass, revised on Matt's notes of 2026-12-15.
 *
 * - The H1 is the category line: "The #1 Growth & Automation Partner for
 *   Commercial Services." Three deliberate lines on a wide screen, the last
 *   two words in the accent. No brand label above it, no eyebrow.
 * - Fewer, stronger pieces, all anchored to the bottom so the film has the
 *   top of the screen to itself: the H1 on the left, one supporting line (the
 *   slogan leads it) and the two buttons on the right, and one strip under
 *   both with the trade on screen and the scene timer.
 * - MEDIA SWITCH: four scenes, one per trade in the "Built for" line, and
 *   every one is real stock VIDEO (Pexels, see public/video/hero/CREDITS.txt
 *   and public/img/CREDITS.json). Each new scene wipes up over the last one.
 * - A short preloader (the wordmark, CSS only, never on a repeat visit) and a
 *   word-by-word reveal of the H1 right after it.
 *
 * Speed: scene one's poster is a preloaded still and the largest paint. Its
 * video is attached only after the page has loaded. Every other scene mounts
 * its poster after load and its video one scene ahead of its turn, so a
 * visitor never downloads a clip they will not see. Clips are 8 s, muted, with
 * no audio track, and pause when their scene is not showing, when the hero is
 * off screen and when the tab is hidden. With reduced motion or Save-Data
 * nothing but the first poster is fetched and the scenes do not switch.
 */

const PHONE_MQ = "(max-width: 900px)";
/** One clip per trade, in the order of HERO_TERMS. `-d` is 1920x1080, `-m` a 720x1280 portrait crop. */
const CLIPS = ["tower", "elevator", "welder", "crew"] as const;
const file = (name: string, phone: boolean) => `/video/hero/${name}-${phone ? "m" : "d"}`;
const SCENES = HERO_TERMS.length;
const HOLD_MS = 6000;

/** The preloader: the wordmark rises, a line fills, the panel lifts.
 *  Pure CSS (home.css, .h-pre), so it can never get stuck if a script is late.
 *  html.k-seen (set by the inline script in app/layout.tsx on a repeat visit)
 *  and reduced motion skip it entirely. */
function Preloader() {
  return (
    <div className="h-pre" aria-hidden="true">
      <div className="h-pre-in">
        {/* The SVG wordmark, not live text: no font to wait for, nothing to shift. */}
        <span className="h-pre-word"><span><SimplWordmark size={64} /></span></span>
        <span className="h-pre-line" />
      </div>
    </div>
  );
}

/* The puzzle (Matt 12-18): the H1's words arrive out of order, slowly, each from its own side,
   and lock into place over about three seconds. ORDER[i] = when word i lands (0 = first);
   DRIFT[i] = where it comes from, in em. Fixed, so every visit tells the same story:
   the two accent words land last. */
const ORDER = [3, 1, 5, 0, 4, 2, 6, 7, 8];
const DRIFT: [number, number][] = [[-0.6, 0.3], [0, -0.7], [0.7, 0.2], [-0.3, -0.5], [-0.8, 0.4], [0.6, -0.4], [0, 0.6], [-0.5, 0.5], [0.7, 0.4]];

/** Splits a string into words for the puzzle reveal. */
function Words({ text, from = 0, accent = false }: { text: string; from?: number; accent?: boolean }) {
  return (
    <>
      {text.split(" ").map((w, i) => {
        const n = from + i;
        const [dx, dy] = DRIFT[n % DRIFT.length];
        return [
          i ? " " : null,
          <span key={i} className={accent ? "h-w h-w--hl" : "h-w"}>
            <span style={{ ["--o" as string]: ORDER[n] ?? n, ["--dx" as string]: `${dx}em`, ["--dy" as string]: `${dy}em` }}>{w}</span>
          </span>,
        ];
      })}
    </>
  );
}

function Stage({ active, run }: { active: number; run: boolean }) {
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [phone, setPhone] = useState<boolean | null>(null); // null until the page has loaded
  const [armed, setArmed] = useState<boolean[]>(() => CLIPS.map(() => false));

  preload(`${file(CLIPS[0], true)}-poster.webp`, { as: "image", media: PHONE_MQ, fetchPriority: "high" });
  preload(`${file(CLIPS[0], false)}-poster.webp`, { as: "image", media: "(min-width: 901px)", fetchPriority: "high" });

  // After load: allow video and the other scenes (never with reduced motion or Save-Data).
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const go = () => setPhone(window.matchMedia(PHONE_MQ).matches);
    if (document.readyState === "complete") {
      const t = window.setTimeout(go, 200);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  // Arm the scene on screen now, and the next one a few seconds ahead of its turn.
  useEffect(() => {
    if (phone === null) return;
    const arm = (k: number) => setArmed((a) => (a[k] ? a : a.map((v, i) => v || i === k)));
    arm(active);
    const t = window.setTimeout(() => arm((active + 1) % SCENES), 2200);
    return () => window.clearTimeout(t);
  }, [active, phone]);

  // Only the scene on screen plays. A scene restarts from its first frame each time it comes back.
  useEffect(() => {
    const timers: number[] = [];
    vids.current.forEach((v, k) => {
      if (!v) return;
      if (k === active && run) {
        v.play().catch(() => { /* autoplay refused: the poster stays */ });
      } else if (k === active) {
        v.pause();
      } else if (!v.paused || v.currentTime > 0) {
        // Let the wipe finish over the moving picture, then stop and rewind.
        timers.push(window.setTimeout(() => { v.pause(); v.currentTime = 0; }, 1250));
      }
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, run, armed]);

  const prev = (active + SCENES - 1) % SCENES;
  const state = (k: number) => (k === active ? "on" : k === prev ? "out" : "off");

  return (
    <div className="h-stage" aria-hidden="true">
      {CLIPS.map((name, k) => {
        const first = k === 0;
        if (!first && phone === null) return null;
        return (
          <div key={name} className="h-scene" data-state={state(k)}>
            <div className="h-scene-in">
              <picture>
                <source media={PHONE_MQ} srcSet={`${file(name, true)}-poster.webp`} width={720} height={1280} />
                <img
                  className="h-stage-media h-poster"
                  src={`${file(name, false)}-poster.webp`}
                  alt=""
                  width={1920}
                  height={1080}
                  fetchPriority={first ? "high" : "low"}
                  decoding="async"
                />
              </picture>
              {phone !== null && armed[k] ? (
                <video
                  ref={(el) => { vids.current[k] = el; }}
                  className="h-stage-media h-video"
                  muted
                  loop
                  playsInline
                  preload="auto"
                  tabIndex={-1}
                  disablePictureInPicture
                  onPlaying={(e) => { e.currentTarget.dataset.playing = ""; }}
                >
                  <source src={`${file(name, phone)}.webm`} type="video/webm" />
                  <source src={`${file(name, phone)}.mp4`} type="video/mp4" />
                </video>
              ) : null}
            </div>
          </div>
        );
      })}
      <span className="h-light" />
    </div>
  );
}

/** The trade in the "Built for" line. Every term stays in the DOM (search sees
 *  them); only the current one is visible and read out. */
function Rotator({ i, prev }: { i: number; prev: number }) {
  return (
    <span className="h-rot">
      {HERO_TERMS.map((term, k) => (
        <span key={term} className="h-rot-i h-hl" data-state={k === i ? "on" : k === prev ? "out" : "off"} aria-hidden={k === i ? undefined : true}>
          {term}.
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const farInRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [reduce, setReduce] = useState(false);
  useEffect(() => { setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [tick, setTick] = useState(0); // restarts the bar animation on a manual jump
  const [live, setLive] = useState(false); // the switch runs only after the media has loaded
  const [run, setRun] = useState(true); // false while the hero is off screen or the tab is hidden

  const go = useCallback((n: number) => {
    setActive((c) => { if (c !== n) setPrev(c); return n; });
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const start = () => setLive(true);
    if (document.readyState === "complete") { const t = window.setTimeout(start, 400); return () => window.clearTimeout(t); }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduce]);

  // The film and the timer stop while nobody can see them.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let onScreen = true;
    const sync = () => setRun(onScreen && !document.hidden);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }, { threshold: 0.2 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  // Advance every HOLD_MS while the hero is being watched.
  useEffect(() => {
    if (!live || !run) return;
    const t = window.setTimeout(() => go((active + 1) % SCENES), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [live, run, active, tick, go]);

  // Subtle parallax: the media drifts slower than the page, the copy a touch faster and fades.
  // Cursor: the scene leans away from the pointer, a few pixels, eased. Plain rAF (12-16): no
  // animation library, so the homepage (and every page that prefetches it) ships less JavaScript.
  const lean = useRef({ tx: 0, ty: 0, x: 0, y: 0, raf: 0 });
  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    let raf = 0;
    const paint = () => {
      raf = 0;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) return;
      const p = Math.min(Math.max(-r.top / r.height, 0), 1);
      if (farRef.current) farRef.current.style.transform = `translate3d(0, ${(p * 14).toFixed(2)}%, 0)`;
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${(-p * 10).toFixed(2)}%, 0)`;
        gridRef.current.style.opacity = String(1 - 0.8 * Math.min(p / 0.7, 1));
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("scroll", on, { passive: true });
    paint();
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, [reduce]);
  useEffect(() => () => cancelAnimationFrame(lean.current.raf), []);
  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const L = lean.current;
    L.tx = (e.clientX - r.left) / r.width - 0.5;
    L.ty = (e.clientY - r.top) / r.height - 0.5;
    if (L.raf) return;
    const step = () => {
      L.x += (L.tx - L.x) * 0.08;
      L.y += (L.ty - L.y) * 0.08;
      if (farInRef.current) farInRef.current.style.transform = `translate3d(${(L.x * -18).toFixed(2)}px, ${(L.y * -12).toFixed(2)}px, 0)`;
      L.raf = Math.abs(L.tx - L.x) + Math.abs(L.ty - L.y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    L.raf = requestAnimationFrame(step);
  }

  // The H1, in three deliberate lines. CLAIM is the "#1" slot in lib/os/site.ts.
  const line1 = `The ${CLAIM ? `${CLAIM} ` : ""}Growth &`;

  return (
    <section ref={ref} className="h-hero" onPointerMove={onMove} aria-labelledby="hero-h">
      <Preloader />
      <div className="h-far" ref={farRef}>
        <div className="h-far-in" ref={farInRef}>
          <Stage active={active} run={run} />
        </div>
      </div>
      <div className="h-shade" aria-hidden="true" />

      <div className="h-grid" ref={gridRef}>
        <h1 id="hero-h" className="h-big">
          <span className="h-line"><Words text={line1} from={0} /></span>{" "}
          <span className="h-line"><Words text="Automation Partner" from={4} /></span>{" "}
          <span className="h-line"><Words text="for" from={6} /> <Words text="Commercial Services." from={7} accent /></span>
        </h1>
        <div className="h-side">
          <p className="h-lede h-rise" style={{ ["--i" as string]: 9 }}>
            <strong>{SLOGAN}</strong> We find the buildings ready to buy from you, then run the follow-up for your team.
          </p>
          <div className="h-ctas h-rise" style={{ ["--i" as string]: 10 }}>
            <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
            <Btn href="#services" variant="ghost" arrow={false}>View our services</Btn>
          </div>
        </div>
        <div className="h-meta h-rise" style={{ ["--i" as string]: 11 }}>
          <p className="h-for"><span>Built for</span> <Rotator i={active} prev={prev} /></p>
          <div className="h-dots" role="group" aria-label="Background scenes">
            {HERO_TERMS.map((t, k) => (
              <button
                key={t}
                type="button"
                className="h-dot"
                data-on={k === active ? "" : undefined}
                data-live={live && run ? "" : undefined}
                aria-label={`Show the ${t} scene`}
                aria-pressed={k === active}
                onClick={() => go(k)}
              >
                <span key={k === active ? `${tick}-on` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
