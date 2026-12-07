"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Btn } from "../ui";
import { BRAND, CLAIM, REPORT } from "../../../lib/os/site";
import { HERO_SCENES, RECORDS_CHECKED, REASON_LABEL, usd, type HeroScene } from "../../../lib/os/records";

/**
 * THE HOMEPAGE HERO (Matt's nine rules, 2026-12-07; moving video, same day).
 *
 * Two options, switched with ?hero=a (default) or ?hero=b (see next.config.ts):
 *  A. One subject: an elevator standing open in a lobby, lit from the car, on a
 *     polished stone floor. The loop closes the doors and opens them again.
 *  B. Three subjects in one loop (an elevator lobby, a school addition going
 *     up, a senior living building), and the record card swaps in step with
 *     the picture. Each card is a real line of the Maryland FY2027 Capital
 *     Budget, linked to its page (app/lib/os/records.ts, HERO_SCENES).
 *
 * Speed: the poster is a preloaded still and is the largest paint. The video is
 * only attached after the page has loaded, never with reduced motion or
 * Save-Data (those visitors keep the still), and pauses when off screen.
 * Phones get a 720 wide file, everything else the desktop file.
 *
 * Footage: Pexels (Pexels License), credited on screen and in
 * public/video/hero/CREDITS.txt. Stock: not the buildings named on the cards.
 */

type Variant = "a" | "b";

const MEDIA: Record<Variant, { poster: [string, string]; desk: string; phone: string; w: number; h: number }> = {
  a: { poster: ["/video/hero/hero-a-poster-720.webp", "/video/hero/hero-a-poster-1080.webp"], desk: "/video/hero/hero-a-1080", phone: "/video/hero/hero-a-720", w: 1080, h: 1350 },
  b: { poster: ["/video/hero/hero-b-poster-720.webp", "/video/hero/hero-b-poster-960.webp"], desk: "/video/hero/hero-b-960", phone: "/video/hero/hero-b-720", w: 960, h: 1200 },
};
const POSTER_SIZES = "(max-width: 900px) 100vw, 60vw";

const CREDITS: Record<Variant, { name: string; href: string }[]> = {
  a: [{ name: "Airam Dato-on", href: "https://www.pexels.com/video/elegant-art-deco-elevator-lobby-interior-37410329/" }],
  b: [
    { name: "Airam Dato-on", href: "https://www.pexels.com/video/elegant-art-deco-elevator-lobby-interior-37410329/" },
    { name: "Eric Skaggs", href: "https://www.pexels.com/video/an-aerial-view-of-a-building-under-construction-20731375/" },
    { name: "Joseph Eulo", href: "https://www.pexels.com/video/hotel-among-trees-12197783/" },
  ],
};

function sceneAt(t: number): number {
  let i = 0;
  HERO_SCENES.forEach((s, k) => { if (t >= s.at) i = k; });
  return i;
}

type SeekRef = React.MutableRefObject<((t: number) => void) | null>;

/** The moving picture: poster first, video after load, paused off screen. */
function Stage({ variant, onTime, seekRef, hold = false }: { variant: Variant; onTime?: (t: number) => void; seekRef?: SeekRef; hold?: boolean }) {
  const m = MEDIA[variant];
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const holdRef = useRef(hold);
  holdRef.current = hold;

  preload(m.poster[1], { as: "image", imageSrcSet: `${m.poster[0]} 720w, ${m.poster[1]} ${m.w}w`, imageSizes: POSTER_SIZES, fetchPriority: "high" });

  // Attach the video only after the page has loaded.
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

  // Play only while the hero is on screen.
  useEffect(() => {
    const v = vid.current;
    const el = box.current;
    if (!src || !v || !el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !holdRef.current) v.play().catch(() => { /* autoplay refused: the still stays */ });
      else v.pause();
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  // Option B: report the playhead so the card follows the picture.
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

  // Option B: hold the picture (and its card) while the visitor reads the source.
  useEffect(() => {
    const v = vid.current;
    if (!src || !v) return;
    if (hold) v.pause();
    else if (box.current && box.current.getBoundingClientRect().bottom > 0) v.play().catch(() => {});
  }, [hold, src]);

  useEffect(() => {
    if (!seekRef) return;
    seekRef.current = (t: number) => {
      const v = vid.current;
      if (v && v.readyState > 0) { v.currentTime = t + 0.05; v.play().catch(() => {}); }
    };
  }, [seekRef, src]);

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
      {/* The one light: cool blue from the open car, spilling onto the floor. */}
      <span className={`h-light h-light--${variant}`} />
    </div>
  );
}

export default function Hero({ variant = "a" }: { variant?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scene, setScene] = useState(0);
  const seekRef = useRef<((t: number) => void) | null>(null);
  const lastScene = useRef(0);
  const onTimeRef = useRef((t: number) => {
    const i = sceneAt(t);
    if (i !== lastScene.current) { lastScene.current = i; setScene(i); setOpen(false); }
  });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-10%"]);
  const closeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);

  // Pointer depth: the picture drifts against the pointer, the card with it.
  const px = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const farX = useTransform(sx, (v) => v * -12);
  const cardX = useTransform(sx, (v) => v * 16);
  const cardRot = useTransform(sx, (v) => v * 4);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
  }

  function pick(i: number) {
    lastScene.current = i;
    setScene(i);
    setOpen(false);
    seekRef.current?.(HERO_SCENES[i].at);
  }

  const s: HeroScene = HERO_SCENES[variant === "b" ? scene : 0];
  const rec = s.record;
  const where = `${rec.county}${/(County|City)$/.test(rec.county) ? "" : " County"}, Maryland`;

  return (
    <section ref={ref} className={`h-hero h-hero--${variant}`} onPointerMove={onMove} aria-labelledby="hero-h">
      <motion.div className="h-far" style={{ y: farY, x: farX }}>
        <Stage variant={variant} onTime={variant === "b" ? onTimeRef.current : undefined} seekRef={variant === "b" ? seekRef : undefined} hold={variant === "b" && open} />
      </motion.div>
      <div className="h-shade" aria-hidden="true" />

      <motion.div className="os-wrap h-in" style={{ y: copyY }}>
        <h1 id="hero-h" className="h-h1">
          <span className="h-kicker">{BRAND}, the {CLAIM ? `${CLAIM} ` : ""}market intelligence partner for B2B sales teams</span>
          <span className="h-big">Know who&apos;s buying first.</span>
        </h1>
        <p className="h-lede">
          We read the public records for your trade and your state: budgets, permits, inspections and contracts. Your team gets the buyers with a dated reason to call, and every reason opens its record.
        </p>
        <div className="h-ctas">
          <Btn href={REPORT.href}>{REPORT.label}</Btn>
          <a href="#follow" className="os-btn os-btn--ghost os-btn--plain">Follow one record to a call</a>
        </div>
        <p className="h-under">{REPORT.under}</p>
      </motion.div>

      {/* Option B: the three trades in the loop. The lit one is on screen; a tap jumps to it. */}
      {variant === "b" ? (
        <div className="h-scenes" role="group" aria-label="Pick a trade">
          {HERO_SCENES.map((x, i) => (
            <button key={x.id} type="button" className={`h-scene${i === scene ? " is-on" : ""}`} aria-pressed={i === scene} onClick={() => pick(i)}>
              <span className="h-scene-n">0{i + 1}</span>{x.trade}
            </button>
          ))}
        </div>
      ) : null}

      {/* CLOSE: one real record, standing on the floor in the picture's light. */}
      <motion.div className="h-close" style={{ y: closeY }}>
        <motion.div className="h-stand" style={{ x: cardX, rotateY: cardRot }}>
          <article className={`h-card${open ? " is-open" : ""}`} aria-label="A real public record" aria-live={variant === "b" ? "polite" : undefined}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={rec.id}
                initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              >
                <div className="h-card-top">
                  <span className="h-tag">{REASON_LABEL[rec.kind]}</span>
                  <span className="h-checked">Checked {s.id === "elevator" ? RECORDS_CHECKED : "December 7, 2026"}</span>
                </div>
                <h2 className="h-card-place">{rec.place}</h2>
                <p className="h-card-where">{where}</p>
                <p className="h-card-amt">{usd(rec.amount)}</p>
                <p className="h-card-why">{s.why}</p>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              className="h-card-toggle"
              aria-expanded={open}
              aria-controls="h-card-src"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Hide the source" : "Show the record behind it"}
              <ChevronDown size={16} aria-hidden="true" className="h-chev" />
            </button>
            <motion.div
              id="h-card-src"
              className="h-card-src"
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.32, 0.72, 0, 1] }}
              aria-hidden={!open}
            >
              <div className="h-card-src-in">
                <p><span>Source</span>{rec.sourceName}, {rec.sourceWhere}.</p>
                <a href={rec.url} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
                  Open the state&apos;s budget, {rec.sourceWhere} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href="#follow" className="h-card-next" tabIndex={open ? 0 : -1}>
                  Follow a record to a call <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </article>
          <span className="h-shadow" aria-hidden="true" />
        </motion.div>
      </motion.div>

      <p className="h-credit">
        Video:{" "}
        {CREDITS[variant].map((c, i) => (
          <span key={c.name}>{i ? ", " : ""}<a href={c.href} target="_blank" rel="noopener noreferrer">{c.name}</a></span>
        ))}{" "}
        on Pexels. Stock footage, not the buildings on the card.
      </p>
    </section>
  );
}
