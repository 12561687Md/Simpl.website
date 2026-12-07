"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Btn } from "../ui";
import { BRAND, CLAIM, CONSULT } from "../../../lib/os/site";

/**
 * THE HOMEPAGE HERO (Matt's nine rules, 2026-12-06; round 3, 2026-12-07).
 *
 * The H1 names who we serve. The line under it says why we are worth a call:
 * we see who is about to buy before anyone else does, then we run the
 * follow-through. Two plain buttons. No record card.
 *
 * The picture is one moving loop through the trades we serve (network and
 * low voltage, fire and life safety, elevators, construction and concrete,
 * senior living). The trade list beside it lights up in step with the picture,
 * and a tap jumps the picture to that trade. /?hero=a shows the elevator-only
 * loop instead (next.config.ts rewrite).
 *
 * Speed: the poster is a preloaded still and is the largest paint. The video is
 * attached after load, never with reduced motion or Save-Data (those visitors
 * keep the still), and pauses off screen. Phones get the 720 wide file.
 *
 * Footage: Pexels (Pexels License). Sources in public/video/hero/CREDITS.txt.
 */

type Variant = "trades" | "a";

const MEDIA: Record<Variant, { poster: [string, string]; desk: string; phone: string; w: number; h: number }> = {
  trades: { poster: ["/video/hero/hero-t-poster-720.webp", "/video/hero/hero-t-poster-960.webp"], desk: "/video/hero/hero-t-960", phone: "/video/hero/hero-t-720", w: 960, h: 1200 },
  a: { poster: ["/video/hero/hero-a-poster-720.webp", "/video/hero/hero-a-poster-1080.webp"], desk: "/video/hero/hero-a-1080", phone: "/video/hero/hero-a-720", w: 1080, h: 1350 },
};
const POSTER_SIZES = "(max-width: 900px) 100vw, 60vw";

/** The trades in the loop, in order, with where each starts (seconds). */
export const HERO_TRADES = [
  { id: "network", name: "Network and low voltage", at: 0 },
  { id: "fire", name: "Fire and life safety", at: 3.2 },
  { id: "elevator", name: "Elevator service", at: 6.2 },
  { id: "construction", name: "Construction and concrete", at: 9.2 },
  { id: "senior", name: "Senior living suppliers", at: 12.2 },
] as const;
const LOOP_END = 15.4;

function tradeAt(t: number): number {
  let i = 0;
  HERO_TRADES.forEach((s, k) => { if (t >= s.at) i = k; });
  return i;
}

type Ctl = { seek: (t: number) => void } | null;

function Stage({ variant, onTime, ctl }: { variant: Variant; onTime?: (t: number) => void; ctl?: React.MutableRefObject<Ctl> }) {
  const m = MEDIA[variant];
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  preload(m.poster[1], { as: "image", imageSrcSet: `${m.poster[0]} 720w, ${m.poster[1]} ${m.w}w`, imageSizes: POSTER_SIZES, fetchPriority: "high" });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const pick = () => setSrc(window.matchMedia("(max-width: 900px)").matches ? m.phone : m.desk);
    if (document.readyState === "complete") {
      const t = window.setTimeout(pick, 200);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", pick, { once: true });
    return () => window.removeEventListener("load", pick);
  }, [m.desk, m.phone]);

  useEffect(() => {
    const v = vid.current;
    const el = box.current;
    if (!src || !v || !el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { /* autoplay refused: the still stays */ });
      else v.pause();
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  useEffect(() => {
    const v = vid.current;
    if (!src || !v || !onTime) return;
    let raf = 0;
    const tick = () => { onTime(v.currentTime); raf = requestAnimationFrame(tick); };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const stop = () => cancelAnimationFrame(raf);
    v.addEventListener("playing", start);
    v.addEventListener("pause", stop);
    return () => { stop(); v.removeEventListener("playing", start); v.removeEventListener("pause", stop); };
  }, [src, onTime]);

  useEffect(() => {
    if (!ctl) return;
    ctl.current = {
      seek: (t: number) => {
        const v = vid.current;
        if (v && v.readyState > 0) { v.currentTime = t + 0.05; v.play().catch(() => {}); }
      },
    };
  }, [ctl, src]);

  return (
    <div ref={box} className={`h-stage${playing ? " is-playing" : ""}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="h-stage-media h-poster"
        src={m.poster[1]}
        srcSet={`${m.poster[0]} 720w, ${m.poster[1]} ${m.w}w`}
        sizes={POSTER_SIZES}
        alt=""
        width={m.w}
        height={m.h}
        fetchPriority="high"
        decoding="async"
      />
      {src ? (
        <video
          ref={vid}
          className="h-stage-media h-video"
          poster={m.poster[1]}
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
      <span className={`h-light h-light--${variant}`} />
    </div>
  );
}

export default function Hero({ variant = "trades" }: { variant?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [trade, setTrade] = useState(0);
  const [progress, setProgress] = useState(0);
  const ctl = useRef<Ctl>(null);
  const last = useRef({ i: 0, p: 0 });
  const onTime = useRef((t: number) => {
    const i = tradeAt(t);
    const start = HERO_TRADES[i].at;
    const end = i + 1 < HERO_TRADES.length ? HERO_TRADES[i + 1].at : LOOP_END;
    const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
    if (i !== last.current.i) { last.current.i = i; setTrade(i); }
    if (Math.abs(p - last.current.p) > 0.02) { last.current.p = p; setProgress(p); }
  });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);

  const px = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const farX = useTransform(sx, (v) => v * -12);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
  }

  function pick(i: number) {
    last.current = { i, p: 0 };
    setTrade(i);
    setProgress(0);
    ctl.current?.seek(HERO_TRADES[i].at);
  }

  const trades = variant === "trades";

  return (
    <section ref={ref} className={`h-hero h-hero--${variant}`} onPointerMove={onMove} aria-labelledby="hero-h">
      <motion.div className="h-far" style={{ y: farY, x: farX }}>
        <Stage variant={variant} onTime={trades ? onTime.current : undefined} ctl={trades ? ctl : undefined} />
      </motion.div>
      <div className="h-shade" aria-hidden="true" />

      <motion.div className="os-wrap h-in" style={{ y: copyY }}>
        <h1 id="hero-h" className="h-h1">
          {BRAND}, the {CLAIM ? `${CLAIM} ` : ""}market intelligence partner for <span className="h-hl">commercial building services</span>.
        </h1>
        <p className="h-lede">
          We spot the buildings about to buy before your competitors hear about it. Then we run the follow-through for you: call lists, CRM follow-up, morning briefs and a 24/7 support line.
        </p>
        <div className="h-ctas">
          <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
          <Btn href="#services" variant="ghost" arrow={false}>View our services</Btn>
        </div>
      </motion.div>

      {trades ? (
        <div className="h-trades" role="group" aria-label="Trades we build for">
          <span className="h-trades-label">Built for</span>
          <ul>
            {HERO_TRADES.map((t, i) => (
              <li key={t.id}>
                <button type="button" className={`h-trade${i === trade ? " is-on" : ""}`} aria-pressed={i === trade} onClick={() => pick(i)}>
                  <span className="h-trade-n">0{i + 1}</span>
                  <span className="h-trade-name">{t.name}</span>
                  <span className="h-trade-bar" aria-hidden="true"><span style={{ transform: `scaleX(${i === trade ? progress : 0})` }} /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
