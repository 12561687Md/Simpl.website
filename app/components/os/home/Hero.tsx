"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Btn } from "../ui";
import { BRAND, CONSULT, LABEL_TAIL } from "../../../lib/os/site";
import { HERO_TERMS } from "../../../lib/os/niches";

/**
 * THE HOMEPAGE HERO (Matt's nine rules, 2026-12-06; round 3, 2026-12-07).
 *
 * The H1 names who we serve. The line under it says why we are worth a call:
 * we see who is about to buy before anyone else does, then we run the
 * follow-through. Two plain buttons. No record card.
 *
 * The picture is one moving loop of modern commercial architecture, no people
 * in frame (round 6, 2026-12-07): four steady drone and locked-off shots from
 * 2560x1440 originals: a blue glass tower (the poster), a glass tower with the
 * city in its windows, a blue glass facade and a modern office park.
 *
 * The last words of the H1 rotate through four trades (HERO_TERMS in
 * lib/os/niches.ts, round 6). All four are in the server HTML; the first shows
 * before the script runs and for anyone who asks for reduced motion.
 *
 * Speed: the poster is a preloaded still and is the largest paint. The video is
 * attached after load, never with reduced motion or Save-Data (those visitors
 * keep the still), and pauses off screen. Phones get their own portrait file
 * and poster (picture + media preloads), desktops the 1920 file.
 *
 * Footage: Pexels (Pexels License). Sources in public/video/hero/CREDITS.txt.
 */

type Variant = "trades";

/* Round 7: eight shots (building, systems, then the trades), 2560x1440 sources. Desktop 1920x1080, phones a
   720x1280 portrait crop of the same shots, each with its own poster. */
const MEDIA: Record<Variant, { posterDesk: string; posterPhone: string; desk: string; phone: string }> = {
  trades: { posterDesk: "/video/hero/hero-d-poster.webp", posterPhone: "/video/hero/hero-m-poster.webp", desk: "/video/hero/hero-d-1920", phone: "/video/hero/hero-m-720" },
};
const PHONE_MQ = "(max-width: 900px)";

function Stage({ variant }: { variant: Variant }) {
  const m = MEDIA[variant];
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  preload(m.posterPhone, { as: "image", media: PHONE_MQ, fetchPriority: "high" });
  preload(m.posterDesk, { as: "image", media: "(min-width: 901px)", fetchPriority: "high" });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const pick = () => setSrc(window.matchMedia(PHONE_MQ).matches ? m.phone : m.desk);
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

  return (
    <div ref={box} className={`h-stage${playing ? " is-playing" : ""}`} aria-hidden="true">
      <picture>
        <source media={PHONE_MQ} srcSet={m.posterPhone} width={720} height={1280} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="h-stage-media h-poster"
          src={m.posterDesk}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />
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
      <span className={`h-light h-light--${variant}`} />
    </div>
  );
}

/** The rotating end of the H1. All terms stay in the DOM (search sees them);
 *  only the current one is visible and exposed to screen readers. */
function Rotator() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  useEffect(() => {
    if (reduce) { setI(0); setPrev(-1); return; }
    const t = window.setInterval(() => {
      if (document.hidden) return;
      setI((c) => { setPrev(c); return (c + 1) % HERO_TERMS.length; });
    }, 2600);
    return () => window.clearInterval(t);
  }, [reduce]);
  return (
    <span className="h-rot">
      {HERO_TERMS.map((term, k) => (
        <span
          key={term}
          className="h-rot-i h-hl"
          data-state={k === i ? "on" : k === prev ? "out" : "off"}
          aria-hidden={k === i ? undefined : true}
        >
          {term}.
        </span>
      ))}
    </span>
  );
}

export default function Hero({ variant = "trades" }: { variant?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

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

  return (
    <section ref={ref} className={`h-hero h-hero--${variant}`} onPointerMove={onMove} aria-labelledby="hero-h">
      <motion.div className="h-far" style={{ y: farY, x: farX }}>
        <Stage variant={variant} />
      </motion.div>
      <div className="h-shade" aria-hidden="true" />

      <motion.div className="os-wrap h-in" style={{ y: copyY }}>
        {/* Launch (2026-12-11), Satterfield's 10-second test: the label says what
            we are and who it is for (Matt 12-10, word for word), the huge line
            says why us (Matt's slogan, 12-01), the rotator names the trades. */}
        <h1 id="hero-h" className="h-h1">
          <span className="h-label">We&apos;re {BRAND}, {LABEL_TAIL}.</span>
          <span className="h-big">Know who&apos;s <span className="h-hl">buying first.</span></span>
        </h1>
        <p className="h-for">
          <span>Built for</span><Rotator />
        </p>
        <p className="h-lede">
          We find the buildings with a dated reason to buy from you, before your competitors hear about it. Then we run the follow-through: call lists, CRM follow-up, morning briefs and a 24/7 support line.
        </p>
        <div className="h-ctas">
          <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
          <Btn href="#services" variant="ghost" arrow={false}>View our services</Btn>
        </div>
      </motion.div>
    </section>
  );
}
