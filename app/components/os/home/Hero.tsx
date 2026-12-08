"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Btn } from "../ui";
import { BRAND, CLAIM, CONSULT } from "../../../lib/os/site";
import { NICHES } from "../../../lib/os/niches";

/**
 * THE HOMEPAGE HERO (Matt's nine rules, 2026-12-06; round 3, 2026-12-07).
 *
 * The H1 names who we serve. The line under it says why we are worth a call:
 * we see who is about to buy before anyone else does, then we run the
 * follow-through. Two plain buttons. No record card.
 *
 * The picture is one moving loop of modern commercial architecture with no
 * people in frame (round 5, 2026-12-07): a glass tower against blue sky (the
 * poster), a steel elevator bank, a glass elevator core in an atrium, curved
 * glass towers and a glass curtain wall over the city at dusk. No box on top.
 *
 * Round 5: the last words of the H1 rotate through the trades we serve
 * (lib/os/niches.ts). Every term is in the server HTML; the first shows before
 * the script runs and for anyone who asks for reduced motion.
 *
 * Speed: the poster is a preloaded still and is the largest paint. The video is
 * attached after load, never with reduced motion or Save-Data (those visitors
 * keep the still), and pauses off screen. Phones get the 720 wide file.
 *
 * Footage: Pexels (Pexels License). Sources in public/video/hero/CREDITS.txt.
 */

type Variant = "trades";

const MEDIA: Record<Variant, { poster: [string, string]; desk: string; phone: string; w: number; h: number }> = {
  trades: { poster: ["/video/hero/hero-t-poster-720.webp", "/video/hero/hero-t-poster-960.webp"], desk: "/video/hero/hero-t-960", phone: "/video/hero/hero-t-720", w: 960, h: 1200 },
};
const POSTER_SIZES = "(max-width: 900px) 100vw, 60vw";

function Stage({ variant }: { variant: Variant }) {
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
      setI((c) => { setPrev(c); return (c + 1) % NICHES.length; });
    }, 2600);
    return () => window.clearInterval(t);
  }, [reduce]);
  return (
    <span className="h-rot">
      {NICHES.map((n, k) => (
        <span
          key={n.term}
          className="h-rot-i h-hl"
          data-state={k === i ? "on" : k === prev ? "out" : "off"}
          aria-hidden={k === i ? undefined : true}
        >
          {n.term}.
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
        <h1 id="hero-h" className="h-h1">
          {BRAND}, the {CLAIM ? `${CLAIM} ` : ""}market intelligence partner for{" "}
          <Rotator />
        </h1>
        <p className="h-lede">
          We spot the buildings about to buy before your competitors hear about it. Then we run the follow-through for you: call lists, CRM follow-up, morning briefs and a 24/7 support line.
        </p>
        <div className="h-ctas">
          <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
          <Btn href="#services" variant="ghost" arrow={false}>View our services</Btn>
        </div>
      </motion.div>
    </section>
  );
}
