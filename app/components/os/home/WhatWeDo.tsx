"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { IMG, type ImgKey } from "../../../lib/os/images";

/**
 * WHAT WE DO FOR YOU (round 3, 2026-12-07). Replaces "Follow one record".
 * The same 1-2-3-4 scroll idea, rewritten as the work our team does for a
 * client. The stage is sticky while the section scrolls past; a tap on a step
 * scrolls the page to it, so scroll and tap always agree. Each step's picture
 * and its pieces arrive from a different side (one focus at a time, every UI
 * move under 300ms; the picture crossfade is slower on purpose).
 */

type Step = { n: string; short: string; title: string; text: string; k: ImgKey; chips: string[]; from: { x: number; y: number } };

const STEPS: Step[] = [
  {
    n: "01", short: "Map", title: "We map your market",
    text: "We map every building in your trade and territory that could buy from you, and find the ones with a reason to buy now.",
    k: "surveyorLevel", chips: ["Permits", "Inspections", "Capital budgets", "Contracts ending"], from: { x: -40, y: 0 },
  },
  {
    n: "02", short: "Spot", title: "We spot who is about to buy",
    text: "Every building gets a dated reason and a readiness score, so the ones about to buy rise to the top before your competitors hear about it.",
    k: "firePumpPanel", chips: ["Failed inspection", "Funded project", "New owner", "Contract ending"], from: { x: 40, y: 0 },
  },
  {
    n: "03", short: "Call", title: "We hand your team the calls",
    text: "A short list every morning, with a one-page brief on each account: why now, what is in the building, and who runs it.",
    k: "techTablet", chips: ["Morning call list", "Account briefs", "Branded for you"], from: { x: 0, y: 40 },
  },
  {
    n: "04", short: "Run", title: "We run the follow-through",
    text: "CRM follow-up, renewal calendars, field reports and a 24/7 support line, built around how your team already works.",
    k: "techControlPanel", chips: ["CRM follow-up", "Renewal calendars", "Field reports", "24/7 support line"], from: { x: 0, y: -40 },
  },
];

export default function WhatWeDo() {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  // Depth: the colored light drifts slower than the page.
  const glowY = useTransform(scrollYProgress, [0, 1], ["-10%", "20%"]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const s = Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length * 0.999)));
    setStep((cur) => (cur === s ? cur : s));
  });

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    setStep(i);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + run * ((i + 0.5) / STEPS.length), behavior: reduce ? "auto" : "smooth" });
  }

  const s = STEPS[step];

  return (
    <MotionConfig reducedMotion="user">
      <section id="what-we-do" className="w-sec" aria-labelledby="w-h">
        <motion.div className="w-glow" style={{ y: glowY, x: glowX }} aria-hidden="true" />
        <div className="w-grain" aria-hidden="true" />
        <div className="os-wrap w-head">
          <span className="x-pill">What we do for you</span>
          <h2 id="w-h" className="os-h2">From the first signal to a signed contract, <span className="x-hl">our team runs every step</span>.</h2>
        </div>

        <div ref={track} className="w-track">
          <div className="w-sticky">
            <div className="os-wrap w-grid">
              <ol className="w-steps" aria-label="Steps">
                <motion.span className="w-rail" style={{ scaleY: bar }} aria-hidden="true" />
                {STEPS.map((x, i) => (
                  <li key={x.n}>
                    <button type="button" className={`w-step${i === step ? " is-on" : ""}${i < step ? " is-done" : ""}`} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                      <span className="w-num">{i < step ? <Check size={15} aria-hidden="true" /> : x.n}</span>
                      <span className="w-txt">
                        <span className="w-title"><span className="w-short">{x.short}</span><span className="w-long">{x.title}</span></span>
                        <span className="w-text">{x.text}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className="w-stage">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={s.k}
                    className="w-photo"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src={IMG[s.k].src} alt={IMG[s.k].alt} fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: "cover" }} />
                  </motion.div>
                </AnimatePresence>
                <div className="w-stage-shade" aria-hidden="true" />
                <div className="w-stage-copy" aria-live="polite">
                  <span className="w-big" aria-hidden="true">{s.n}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={s.n}
                      className="w-card"
                      initial={{ opacity: 0, x: s.from.x, y: s.from.y }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="w-card-title">{s.title}</p>
                      <ul className="w-chips">
                        {s.chips.map((c, i) => (
                          <motion.li key={c} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.08 + i * 0.05 }}>
                            <Check size={14} aria-hidden="true" />{c}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
