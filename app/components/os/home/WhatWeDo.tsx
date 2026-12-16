"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { IMG, type ImgKey } from "../../../lib/os/images";

/**
 * WHAT WE DO FOR YOU, four steps (rebuilt 2026-12-15 from Matt's notes).
 *
 * Kopp-style scroll animation ("a $20K site vs a $500 site", S4 in
 * docs/KOPP_PASS.md), without the old full-screen pin: the section scrolls at
 * its normal height. As it moves up the screen, a rail fills from step 1 to
 * step 4 and each card rises into place on a stagger while its photo opens
 * from a smaller window and settles from a zoom. Everything is tied to the
 * scroll position (and smoothed by Lenis plus a spring), so it plays forward
 * and backward with the wheel. Off under prefers-reduced-motion.
 */

type Step = { n: string; title: string; text: string; k: ImgKey; chips: string[] };

const STEPS: Step[] = [
  {
    n: "01", title: "We map your market",
    text: "We map every building in your trade and territory that could buy from you, and find the ones with a reason to buy now.",
    k: "stepMap", chips: ["Permits", "Inspections", "Capital budgets", "Contracts ending"],
  },
  {
    n: "02", title: "We spot who is about to buy",
    text: "Every building gets a dated reason and a readiness score, so the ones about to buy rise to the top before your competitors hear about it.",
    k: "stepSpot", chips: ["Failed inspection", "Funded project", "New owner"],
  },
  {
    n: "03", title: "We hand your team the calls",
    text: "A short list every morning, with a one-page brief on each account: why now, what is in the building, and who runs it.",
    k: "stepCall", chips: ["Morning call list", "Account briefs", "Branded for you"],
  },
  {
    n: "04", title: "We run the follow-through",
    text: "CRM follow-up, renewal calendars, field reports and a 24/7 support line, built around how your team already works.",
    k: "stepRun", chips: ["CRM follow-up", "Renewal calendars", "24/7 support line"],
  },
];

function StepCard({ s, i, still }: { s: Step; i: number; still: boolean }) {
  // Each card follows its own position on the screen (so stacked phone cards
  // play as each one arrives), and starts a little later than the one before
  // it, which reads as a stagger when they sit side by side.
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const a = i * 0.08;
  const b = a + 0.6;
  const y = useTransform(progress, [a, b], [90, 0]);
  const opacity = useTransform(progress, [a, a + 0.3], [0.15, 1]);
  const clip = useTransform(progress, [a, b], ["inset(14% 10% 14% 10% round 28px)", "inset(0% 0% 0% 0% round 22px)"]);
  const scale = useTransform(progress, [a, b + 0.1], [1.28, 1]);

  return (
    <motion.li ref={ref} className="w-card2" style={still ? undefined : { y, opacity }}>
      <motion.div className="w-ph" style={still ? undefined : { clipPath: clip }}>
        <motion.div className="w-ph-in" style={still ? undefined : { scale }}>
          <Image src={IMG[s.k].src} alt={IMG[s.k].alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" style={{ objectFit: "cover" }} />
        </motion.div>
        <span className="w-ph-n" aria-hidden="true">{s.n}</span>
      </motion.div>
      <div className="w-body">
        <h3 className="w-t">{s.title}</h3>
        <p className="w-p">{s.text}</p>
        <ul className="w-chips2">
          {s.chips.map((c) => <li key={c}><Check size={14} aria-hidden="true" />{c}</li>)}
        </ul>
      </div>
    </motion.li>
  );
}

export default function WhatWeDo() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  // The rail fills while the cards travel from the bottom of the screen to
  // their place: the whole play happens in about one screen of scroll.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start end", "start 35%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rail = useTransform(progress, [0.1, 0.95], [0, 1]);
  const still = !!reduce;

  return (
    <section id="what-we-do" className="w-sec" aria-labelledby="w-h">
      <div className="os-wrap">
        <div className="w-head">
          <h2 id="w-h" className="os-h2">From the first signal to a signed contract, <span className="x-hl">our team runs every step</span>.</h2>
        </div>
        <div className="w-rail2" aria-hidden="true">
          <motion.span className="w-rail2-fill" style={{ scaleX: still ? 1 : rail }} />
        </div>
        <ol ref={list} className="w-cards" aria-label="Four steps">
          {STEPS.map((s, i) => <StepCard key={s.n} s={s} i={i} still={still} />)}
        </ol>
      </div>
    </section>
  );
}
