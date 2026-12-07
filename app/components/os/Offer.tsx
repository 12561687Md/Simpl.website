"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IMG, type ImgKey } from "../../lib/os/images";
import { CONSULT } from "../../lib/os/site";
import { STATUS_LABEL, moduleHref, type Module } from "../../lib/os/modules";

/**
 * The offer and module pages (round 3, 2026-12-07).
 *
 * Motion, per docs/brand/social/references/ux-animation-20-principles.md:
 * things arrive from different sides (left, right, below, a slight scale),
 * once, in 0.25 to 0.5 s with an ease-out, one group at a time. Not a fade-up
 * on every section. Reduced motion: everything is simply there.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
type From = "left" | "right" | "up" | "scale";

const START: Record<From, { opacity: number; x?: number; y?: number; scale?: number }> = {
  left: { opacity: 0, x: -48 },
  right: { opacity: 0, x: 48 },
  up: { opacity: 0, y: 36 },
  scale: { opacity: 0, scale: 0.94 },
};

/** One block that slides in from a side, once, when it reaches the screen. */
export function Arrive({ from = "up", delay = 0, className, children }: { from?: From; delay?: number; className?: string; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={START[from]}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/**
 * The offer hero: a full-bleed photograph, the copy sliding in from the left
 * and a second, brighter photograph sliding in from the right at an angle.
 */
export function OfferHero({
  bg,
  card,
  crumbs,
  pill,
  title,
  lede,
  ghost = { label: "See what we build", href: "#modules" },
}: {
  bg: ImgKey;
  card: ImgKey;
  crumbs: React.ReactNode;
  pill: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  ghost?: { label: string; href: string };
}) {
  const b = IMG[bg];
  const c = IMG[card];
  return (
    <MotionConfig reducedMotion="user">
      <section className="o-hero">
        <motion.div className="o-hero-bg" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: EASE }}>
          <Image src={b.src} alt="" width={b.w} height={b.h} sizes="100vw" priority style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </motion.div>
        <div className="o-hero-shade" aria-hidden="true" />
        <div className="os-wrap o-hero-grid">
          <motion.div className="o-hero-copy" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            {crumbs}
            <span className="o-pill">{pill}</span>
            <h1 className="o-h1">{title}</h1>
            <p className="o-lede">{lede}</p>
            <div className="o-ctas">
              <Link href={CONSULT.href} className="os-btn">
                {CONSULT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
              <a href={ghost.href} className="os-btn os-btn--ghost os-btn--plain">{ghost.label}</a>
            </div>
          </motion.div>
          <motion.figure
            className="o-hero-card"
            initial={{ opacity: 0, x: 60, rotate: 6 }}
            animate={{ opacity: 1, x: 0, rotate: 2.5 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
          >
            <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 900px) 0px, 30vw" priority style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </motion.figure>
        </div>
      </section>
    </MotionConfig>
  );
}

/** The module hero: copy on the left, the photograph on the right. */
export function ModuleHero({ m, crumbs, offerName }: { m: Module; crumbs: React.ReactNode; offerName: string }) {
  const img = IMG[m.k];
  return (
    <MotionConfig reducedMotion="user">
      <section className="o-mhero">
        <div className="o-mhero-glow" aria-hidden="true" />
        <div className="os-wrap o-mhero-grid">
          <motion.div className="o-hero-copy" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            {crumbs}
            <div className="o-pills">
              <span className="o-pill">{offerName}</span>
              <span className={`o-status o-status--${m.status}`}>{STATUS_LABEL[m.status]}</span>
            </div>
            <h1 className="o-h1 o-h1--module">{m.name}</h1>
            <p className="o-lede">{m.promise}</p>
            <div className="o-ctas">
              <Link href={CONSULT.href} className="os-btn">
                {CONSULT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
              <a href="#get" className="os-btn os-btn--ghost os-btn--plain">What you get</a>
            </div>
          </motion.div>
          <motion.figure
            className="o-mhero-photo"
            initial={{ opacity: 0, x: 60, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          >
            <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 44vw" priority style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </motion.figure>
        </div>
      </section>
    </MotionConfig>
  );
}

const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const SIDES: From[] = ["left", "up", "right"];
const cardIn = (i: number): Variants => ({
  hidden: START[SIDES[i % 3]],
  show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } },
});

/** Photo cards, one per module, each with its honest status. */
export function ModuleGrid({ modules, showOffer = false }: { modules: Module[]; showOffer?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.ul className="o-mods" variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        {modules.map((m, i) => {
          const img = IMG[m.k];
          return (
            <motion.li key={m.slug} variants={cardIn(i)}>
              <Link href={moduleHref(m)} className="o-mod" aria-label={`${m.name}: ${m.promise}`}>
                <span className="o-mod-photo">
                  <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </span>
                <span className="o-mod-body">
                  <span className={`o-status o-status--${m.status}`}>{showOffer ? `${m.offer === "growth" ? "Growth" : "Operations"} · ` : ""}{STATUS_LABEL[m.status]}</span>
                  <span className="o-mod-name">{m.name}</span>
                  <span className="o-mod-text">{m.promise}</span>
                  <span className="o-mod-go">Learn more <ArrowRight size={15} aria-hidden="true" /></span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </MotionConfig>
  );
}

/**
 * Proof: true counts from the systems we built and run. The client is not
 * named outside its success story (Matt, 2026-12-07).
 *   17,509 / 55,000+ / 352 of 352: lib/os/casestudy.ts STORY_FACTS.
 *   85,342 elevators, 48,089 buildings, MD NJ VA IA: elevator engine stats, 2026-12-07.
 *   29,133 communities (16+ beds only) and 615,814 citations: senior living engine, 2026-11-29 snapshot.
 */
export const PROOF = [
  { value: "17,509", label: "accounts scored and ranked for one client's sales team" },
  { value: "55,000+", label: "building permits tracked for that team" },
  { value: "352 of 352", label: "facts on their top 50 accounts matched the government record" },
  { value: "85,342", label: "elevators in 48,089 buildings across Maryland, New Jersey, Virginia and Iowa" },
  { value: "29,133", label: "senior living communities with 16 or more beds, nationwide" },
  { value: "615,814", label: "federal inspection citations read and matched to those communities" },
] as const;

export function StatBand({ title }: { title: React.ReactNode }) {
  return (
    <section className="o-stats" aria-labelledby="o-stats-h">
      <div className="o-stats-glow" aria-hidden="true" />
      <div className="os-wrap">
        <Arrive from="left"><h2 id="o-stats-h" className="os-h2 o-stats-h">{title}</h2></Arrive>
        <MotionConfig reducedMotion="user">
          <motion.ul className="o-stats-grid" variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {PROOF.map((p, i) => (
              <motion.li key={p.value} variants={cardIn(i)}>
                <strong>{p.value}</strong>
                <span>{p.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </MotionConfig>
      </div>
    </section>
  );
}

/** A short numbered 1-2-3, each step arriving from a different side. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.ol className="o-steps" variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {items.map((s, i) => (
          <motion.li key={s.title} variants={cardIn(i)}>
            <span className="o-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.li>
        ))}
      </motion.ol>
    </MotionConfig>
  );
}

/** "What you get" cards with a photo panel beside them. */
export function Gets({ items, k }: { items: { title: string; text: string }[]; k: ImgKey }) {
  const img = IMG[k];
  return (
    <div className="o-gets">
      <Arrive from="left" className="o-gets-photo">
        <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 40vw" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Arrive>
      <MotionConfig reducedMotion="user">
        <motion.ul className="o-gets-list" variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {items.map((g) => (
            <motion.li key={g.title} variants={{ hidden: START.right, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } } }}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </MotionConfig>
    </div>
  );
}
