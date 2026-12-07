"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { glideTo } from "./Smooth";
import { HERO_RECORD, MD_BUDGET_LINES, RECORDS_CHECKED, usd, usdShort } from "../../../lib/os/records";
import { REPORT } from "../../../lib/os/site";

/**
 * "MAKE IT MOVE" (rule 9): one real record, followed from the page it was
 * published on to the first line of a sales call. The same card from the hero
 * is carried through every step: it is read, tagged, dropped into the call
 * list between its neighbours, then opened into a call.
 *
 * Scroll moves the steps (the stage is sticky while the section scrolls past)
 * and a click on any step glides the page to that step, so scroll and click
 * always agree. Under reduced motion nothing animates; the steps still change.
 *
 * Every figure is a real line of the Maryland FY2027 Capital Budget as Enacted
 * (app/lib/os/records.ts, checked 2026-11-30). The opening line in step 4 is a
 * suggested script written from that record, labeled as a suggestion.
 */

const STEPS = [
  { n: "01", short: "Published", title: "A public record is published", text: "Maryland's capital budget funds the work, with the building, the amount and the page." },
  { n: "02", short: "Read", title: "We read it for your trade", text: "Our team's system keeps a line only when it has a date, a place and a source, and matches it to the work you sell." },
  { n: "03", short: "Ranked", title: "It lands on your call list", text: "Ranked beside the other buildings with a reason to buy, the reason written out on each row." },
  { n: "04", short: "Called", title: "Your rep calls with a fact", text: "The rep opens with the record, not a pitch, and the record is one tap away." },
] as const;

const rec = HERO_RECORD;
/** The three largest funded lines, in order. The hero's record is one of them. */
const ROWS = [...MD_BUDGET_LINES].sort((a, b) => b.amount - a.amount).slice(0, 3);
const ROW_INDEX = Math.max(0, ROWS.findIndex((r) => r.id === rec.id));

/** Where the carried card sits in the stage at each step (percent of the stage). */
const CARD_AT = [
  { top: 9, left: 8, width: 84, height: 74 },
  { top: 9, left: 6, width: 56, height: 74 },
  { top: 12 + ROW_INDEX * 24, left: 5, width: 90, height: 20 },
  { top: 6, left: 5, width: 90, height: 20 },
];

/** On a phone the reading step stacks the tags under the card instead of beside it. */
const CARD_AT_NARROW = [
  { top: 5, left: 5, width: 90, height: 74 },
  { top: 5, left: 5, width: 90, height: 40 },
  CARD_AT[2],
  CARD_AT[3],
];

const ease = [0.32, 0.72, 0, 1] as const;

export default function FollowRecord() {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const s = Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length * 0.999)));
    setStep((cur) => (cur === s ? cur : s));
  });

  /** Glide the page so step i is the one on screen. */
  function go(i: number) {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    setStep(i);
    glideTo(top + run * ((i + 0.5) / STEPS.length));
  }

  const at = (narrow ? CARD_AT_NARROW : CARD_AT)[step];
  const rowMode = step >= 2;

  return (
    <MotionConfig reducedMotion="user">
      <section id="follow" className="f-sec" aria-labelledby="follow-h">
        <div className="os-wrap f-head">
          <span className="x-pill">One record, start to finish</span>
          <h2 id="follow-h" className="os-h2">Follow one record from <span className="x-hl">the state&apos;s books to your rep&apos;s phone</span>.</h2>
          <p className="x-lede">Scroll, or tap a step. The record from the top of this page moves through all four.</p>
        </div>

        <div ref={track} className="f-track">
          <div className="f-sticky">
            <div className="os-wrap f-grid">
              {/* The steps. Each is a real button; the active one opens. */}
              <ol className="f-steps" aria-label="Steps">
                <motion.span className="f-rail" style={{ scaleY: bar }} aria-hidden="true" />
                {STEPS.map((s, i) => (
                  <li key={s.n}>
                    <button
                      type="button"
                      className={`f-step${i === step ? " is-on" : ""}${i < step ? " is-done" : ""}`}
                      aria-current={i === step ? "step" : undefined}
                      onClick={() => go(i)}
                    >
                      <span className="f-num">{i < step ? <Check size={14} aria-hidden="true" /> : s.n}</span>
                      <span className="f-step-txt">
                        <span className="f-step-title"><span className="f-short">{s.short}</span><span className="f-long">{s.title}</span></span>
                        <span className="f-step-text">{s.text}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              {/* The stage. One card is carried through every step. */}
              <div className="f-stage" data-step={step}>
                <p className="f-stage-cap" aria-live="polite">{STEPS[step].title}</p>

                {/* Step 2: what the reading adds. */}
                <motion.ul className="f-tags" initial={false} animate={{ opacity: step === 1 ? 1 : 0, x: step === 1 || narrow ? 0 : 24, y: step === 1 || !narrow ? 0 : 16 }} transition={{ duration: 0.5, ease }} aria-hidden={step !== 1}>
                  <li><span>Trade</span>Elevator service and modernization</li>
                  <li><span>Reason</span>Funded this fiscal year</li>
                  <li><span>Place</span>{rec.county} County, Maryland</li>
                  <li><span>Source</span>{rec.sourceName}, {rec.sourceWhere}</li>
                </motion.ul>

                {/* Step 3: the neighbours on the call list. */}
                {ROWS.map((r, i) =>
                  r.id === rec.id ? null : (
                    <motion.div
                      key={r.id}
                      className="f-row f-row--ghost"
                      style={{ top: `${12 + i * 24}%` }}
                      initial={false}
                      animate={{ opacity: step === 2 ? 1 : 0, y: step === 2 ? 0 : 16 }}
                      transition={{ duration: 0.45, ease, delay: step === 2 ? 0.12 + i * 0.06 : 0 }}
                      aria-hidden={step !== 2}
                    >
                      <span className="f-rank">{i + 1}</span>
                      <span className="f-row-place">{r.place}<small>Funded this fiscal year, budget {r.sourceWhere}</small></span>
                      <span className="f-row-amt">{usdShort(r.amount)}</span>
                    </motion.div>
                  ),
                )}

                {/* The carried card. */}
                <motion.div
                  className={`f-card${rowMode ? " is-row" : ""}`}
                  initial={false}
                  animate={{ top: `${at.top}%`, left: `${at.left}%`, width: `${at.width}%`, height: `${at.height}%` }}
                  transition={{ duration: 0.7, ease }}
                >
                  <motion.div className="f-card-full" initial={false} animate={{ opacity: rowMode ? 0 : 1 }} transition={{ duration: 0.3 }} aria-hidden={rowMode}>
                    <span className="h-tag">Funded in the state budget</span>
                    <p className="f-card-place">{rec.place}</p>
                    <p className="f-card-amt">{usd(rec.amount)}</p>
                    <p className="f-card-why">{rec.reason}</p>
                    <p className="f-card-src">{rec.sourceName}, {rec.sourceWhere}</p>
                  </motion.div>
                  <motion.div className="f-card-row" initial={false} animate={{ opacity: rowMode ? 1 : 0 }} transition={{ duration: 0.3, delay: rowMode ? 0.25 : 0 }} aria-hidden={!rowMode}>
                    <span className="f-rank">{ROW_INDEX + 1}</span>
                    <span className="f-row-place">{rec.place}<small>Elevator modernization, funded this fiscal year</small></span>
                    <span className="f-row-amt">{usdShort(rec.amount)}</span>
                  </motion.div>
                </motion.div>

                {/* Step 4: the call. */}
                <motion.div
                  className="f-call"
                  initial={false}
                  animate={{ opacity: step === 3 ? 1 : 0, y: step === 3 ? 0 : 20 }}
                  transition={{ duration: 0.5, ease, delay: step === 3 ? 0.2 : 0 }}
                  aria-hidden={step !== 3}
                >
                  <span className="f-call-label">A suggested opening line, written from the record</span>
                  <p className="f-call-line">&ldquo;Maryland&apos;s new capital budget funds a {usdShort(rec.amount)} elevator modernization at the {rec.place}. Who is running that project on your side?&rdquo;</p>
                  <a href={rec.url} target="_blank" rel="noopener noreferrer" className="f-call-src" tabIndex={step === 3 ? 0 : -1}>
                    The record, {rec.sourceWhere} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </motion.div>

                <div className="f-stage-foot">
                  {step < STEPS.length - 1 ? (
                    <button type="button" className="f-next" onClick={() => go(step + 1)}>
                      Next: {STEPS[step + 1].short} <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  ) : (
                    <a href={REPORT.href} className="f-next f-next--go">
                      See the records for your trade <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  <span className="f-checked">Budget lines checked {RECORDS_CHECKED}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
