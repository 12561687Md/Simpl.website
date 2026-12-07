"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Btn } from "../ui";
import { BRAND, CLAIM, REPORT } from "../../../lib/os/site";
import { HERO_RECORD, RECORDS_CHECKED, REASON_LABEL, usd } from "../../../lib/os/records";

/**
 * THE HOMEPAGE HERO (Matt's nine rules, 2026-12-07).
 *
 *  1. Black, white and the baby-blue accent. No cream, no orange (the photo is
 *     graded cool; its one warm window was neutralized).
 *  2. One display face with character: Bricolage Grotesque, condensed, heavy.
 *  3. One real subject: an elevator standing open in a dark lobby. No drawn UI.
 *  4. It stands on a real surface: the terrazzo floor it is lit onto.
 *  5. Depth: far (the lobby, slowest), mid (the header), close (the record
 *     card standing on the floor, fastest), all on scroll and pointer.
 *  6. One light: the open car. The spill on the floor, the lit edge of the card
 *     and its shadow all agree with it.
 *  7. A huge, plain header: "Know who's buying first."
 *  8. One detail only Simpl has: a real record with its source named and
 *     linked (app/lib/os/records.ts, checked 2026-11-30).
 *  9. It moves: scroll and pointer shift the layers, the card opens to show
 *     its source, and the card's last link carries the same record into the
 *     walk-through below.
 *
 * Photo: Adhitya Sibikumar on Unsplash (Unsplash License), credited on screen.
 */

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const farScale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-10%"]);
  const closeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-38%"]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.35]);

  // Pointer depth: far layer drifts against the pointer, the close layer with it.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const farX = useTransform(sx, (v) => v * -10);
  const farPY = useTransform(sy, (v) => v * -6);
  const cardX = useTransform(sx, (v) => v * 16);
  const cardRot = useTransform(sx, (v) => v * 4);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  const rec = HERO_RECORD;

  return (
    <section ref={ref} className="h-hero" onPointerMove={onMove} aria-labelledby="hero-h">
      {/* FAR: the lobby. */}
      <motion.div className="h-far" style={{ y: farY, scale: farScale }} aria-hidden="true">
        <motion.div className="h-far-in" style={{ x: farX, y: farPY }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hero-elevator.webp"
            srcSet="/img/hero-elevator-1200.webp 1200w, /img/hero-elevator.webp 2400w"
            sizes="100vw"
            alt=""
            width={2400}
            height={1350}
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
      </motion.div>
      {/* The one light: the open car, spilling onto the floor. */}
      <motion.div className="h-light" style={{ opacity: lightOpacity }} aria-hidden="true" />
      <div className="h-shade" aria-hidden="true" />

      {/* MID: the header. */}
      <motion.div className="os-wrap h-in" style={{ y: copyY }}>
        <h1 id="hero-h" className="h-h1">
          <span className="h-kicker">{BRAND}, the {CLAIM ? `${CLAIM} ` : ""}market intelligence partner for commercial building services</span>
          <span className="h-big">Know who&apos;s buying first.</span>
        </h1>
        <p className="h-lede">
          We read the public records for your trade and your state, and hand your team the buildings with a dated reason to buy from you. Every reason opens its record.
        </p>
        <div className="h-ctas">
          <Btn href={REPORT.href}>{REPORT.label}</Btn>
          <a href="#follow" className="os-btn os-btn--ghost os-btn--plain">Follow one record to a call</a>
        </div>
        <p className="h-under">{REPORT.under}</p>
      </motion.div>

      {/* CLOSE: one real record, standing on the floor in the car's light. */}
      <motion.div className="h-close" style={{ y: closeY }}>
        <motion.div className="h-stand" style={{ x: cardX, rotateY: cardRot }}>
          <article className={`h-card${open ? " is-open" : ""}`} aria-label="A real public record">
            <div className="h-card-top">
              <span className="h-tag">{REASON_LABEL[rec.kind]}</span>
              <span className="h-checked">Checked {RECORDS_CHECKED}</span>
            </div>
            <h2 className="h-card-place">{rec.place}</h2>
            <p className="h-card-where">{rec.county} County, Maryland</p>
            <p className="h-card-amt">{usd(rec.amount)}</p>
            <p className="h-card-why">Elevator modernization, funded this fiscal year.</p>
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
                  Follow it to a call <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </article>
          <span className="h-shadow" aria-hidden="true" />
        </motion.div>
      </motion.div>

      <p className="h-credit">
        Photo: <a href="https://unsplash.com/photos/an-elevator-with-a-door-open-in-a-building-SHcQ-AOLI9M" target="_blank" rel="noopener noreferrer">Adhitya Sibikumar</a> on <a href="https://unsplash.com/?utm_source=simpl&utm_medium=referral" target="_blank" rel="noopener noreferrer">Unsplash</a>
      </p>
    </section>
  );
}
