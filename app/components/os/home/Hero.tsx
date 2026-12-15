"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Btn } from "../ui";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CONSULT, LABEL_TAIL } from "../../../lib/os/site";
import { HERO_TERMS } from "../../../lib/os/niches";
import { IMG, type ImgKey } from "../../../lib/os/images";

/**
 * THE HOMEPAGE HERO, Kopp pass (2026-12-15).
 *
 * Kopp's ten hero points, as built here:
 * - No eyebrow. The brand label is part of the H1 (as before) but now sits in
 *   its own corner of the screen instead of as a small line above the headline.
 * - Only what says what we are: the label, the slogan, one paragraph, two
 *   buttons and the trade we are showing. No tags, no badges.
 * - Spread layout: the label top left, the paragraph top right, the slogan
 *   huge across the bottom, the buttons bottom right, the trade bottom left.
 *   The H1 is `display: contents`, so its two lines are placed independently
 *   and still read as one heading.
 * - Full-screen real media with a MEDIA SWITCH: the background cycles through
 *   four scenes, one per trade in the "Built for" line, and the line changes
 *   with it. Scene one is the building loop (video); the other three are real
 *   photographs (Pexels and Unsplash stock already in public/, see
 *   public/img/CREDITS.json and public/video/hero/CREDITS.txt). Each new scene
 *   wipes up over the last one. The four bars at the bottom are the timer and
 *   let a visitor jump to any scene.
 * - A short preloader (about 1.1 s, CSS only, never on a repeat visit) and a
 *   staggered word-by-word reveal of the copy right after it.
 *
 * Speed: the poster is a preloaded still and the largest paint; it is painted
 * under the preloader, so the preloader does not hold LCP back. The video and
 * the other three photographs are only fetched after the page has loaded, and
 * never with reduced motion or Save-Data (those visitors keep the still and the
 * first trade). The switch pauses while the tab is hidden or the hero is off
 * screen.
 */

const PHONE_MQ = "(max-width: 900px)";
const POSTER = { desk: "/video/hero/hero-d-poster.webp", phone: "/video/hero/hero-m-poster.webp" };
const VIDEO = { desk: "/video/hero/hero-d-1920", phone: "/video/hero/hero-m-720" };

/** Scenes 2 to 4: a landscape photo for wide screens, a portrait one for phones. */
const STILLS: { desk: ImgKey; phone: ImgKey }[] = [
  { desk: "elevCabins", phone: "tradeElevatorAtrium" },
  { desk: "firePumpPanel", phone: "tradeFire" },
  { desk: "cablesRack", phone: "tradeNetwork" },
];
const SCENES = HERO_TERMS.length; // 4: the building loop plus three stills
const HOLD_MS = 6000;

/** The preloader: the wordmark letters rise, a line fills, the panel lifts.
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

/** Splits a string into word masks for the staggered reveal. */
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i, all) => (
        <span key={i} className="h-w">
          <span style={{ ["--i" as string]: from + i }}>{w}{i < all.length - 1 ? " " : ""}</span>
        </span>
      ))}
    </>
  );
}

function Stage({ active }: { active: number }) {
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [phone, setPhone] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  preload(POSTER.phone, { as: "image", media: PHONE_MQ, fetchPriority: "high" });
  preload(POSTER.desk, { as: "image", media: "(min-width: 901px)", fetchPriority: "high" });

  // After load: attach the video and mount the stills (never with reduced motion or Save-Data).
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const go = () => {
      const isPhone = window.matchMedia(PHONE_MQ).matches;
      setPhone(isPhone);
      setSrc(isPhone ? VIDEO.phone : VIDEO.desk);
    };
    if (document.readyState === "complete") {
      const t = window.setTimeout(go, 200);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  // The loop plays only while its scene is on screen.
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (active === 0) v.play().catch(() => { /* autoplay refused: the still stays */ });
    else { const t = window.setTimeout(() => v.pause(), 1200); return () => window.clearTimeout(t); }
  }, [active, src]);

  const prev = (active + SCENES - 1) % SCENES;
  const state = (k: number) => (k === active ? "on" : k === prev ? "out" : "off");

  return (
    <div className={`h-stage${playing ? " is-playing" : ""}`} aria-hidden="true">
      <div className="h-scene" data-state={state(0)}>
        <picture>
          <source media={PHONE_MQ} srcSet={POSTER.phone} width={720} height={1280} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="h-stage-media h-poster" src={POSTER.desk} alt="" width={1920} height={1080} fetchPriority="high" decoding="async" />
        </picture>
        {src ? (
          <video
            ref={vid}
            className="h-stage-media h-video"
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
            onPlaying={() => setPlaying(true)}
          >
            <source src={`${src}.webm`} type="video/webm" />
            <source src={`${src}.mp4`} type="video/mp4" />
          </video>
        ) : null}
      </div>
      {phone !== null
        ? STILLS.map((s, i) => {
            const img = IMG[phone ? s.phone : s.desk];
            return (
              <div key={i} className="h-scene" data-state={state(i + 1)}>
                <Image className="h-stage-media" src={img.src} alt="" fill sizes="100vw" quality={70} />
              </div>
            );
          })
        : null}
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
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [tick, setTick] = useState(0); // restarts the bar animation on a manual jump
  const [live, setLive] = useState(false); // the switch runs only after the media has loaded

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

  // Advance every HOLD_MS while the tab is visible and the hero is on screen.
  useEffect(() => {
    if (!live) return;
    let onScreen = true;
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0.2 }) : null;
    if (el && io) io.observe(el);
    const t = window.setTimeout(() => {
      if (document.hidden || !onScreen) { setTick((x) => x + 1); return; }
      go((active + 1) % SCENES);
    }, HOLD_MS);
    return () => { window.clearTimeout(t); io?.disconnect(); };
  }, [live, active, tick, go]);

  // Subtle parallax: the media drifts slower than the page, the copy a touch faster.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2]);

  // Cursor: the scene leans away from the pointer, a few pixels.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const farX = useTransform(sx, (v) => v * -18);
  const farYc = useTransform(sy, (v) => v * -12);
  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section ref={ref} className="h-hero" onPointerMove={onMove} aria-labelledby="hero-h">
      <Preloader />
      <motion.div className="h-far" style={{ y: farY }}>
        <motion.div className="h-far-in" style={{ x: farX, y: farYc }}>
          <Stage active={active} />
        </motion.div>
      </motion.div>
      <div className="h-shade" aria-hidden="true" />

      <motion.div className="h-grid" style={{ y: copyY, opacity: fade }}>
        <h1 id="hero-h" className="h-h1">
          <span className="h-label h-rise" style={{ ["--i" as string]: 0 }}>We&apos;re {BRAND}, {LABEL_TAIL}.</span>
          <span className="h-big">
            <span className="h-half"><Words text="Know who's" from={1} /></span>{" "}
            <span className="h-half h-hl-wrap"><Words text="buying first." from={3} /></span>
          </span>
        </h1>
        <p className="h-lede h-rise" style={{ ["--i" as string]: 6 }}>
          We find the buildings with a dated reason to buy from you, before your competitors hear about it. Then we run the follow-through: call lists, CRM follow-up, morning briefs and a 24/7 support line.
        </p>
        <div className="h-ctas h-rise" style={{ ["--i" as string]: 8 }}>
          <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
          <Btn href="#services" variant="ghost" arrow={false}>View our services</Btn>
        </div>
        <div className="h-meta h-rise" style={{ ["--i" as string]: 9 }}>
          <p className="h-for"><span>Built for</span> <Rotator i={active} prev={prev} /></p>
          <div className="h-dots" role="group" aria-label="Background scenes">
            {HERO_TERMS.map((t, k) => (
              <button
                key={t}
                type="button"
                className="h-dot"
                data-on={k === active ? "" : undefined}
                data-live={live ? "" : undefined}
                aria-label={`Show the ${t} scene`}
                aria-pressed={k === active}
                onClick={() => go(k)}
              >
                <span key={k === active ? `${tick}-on` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
