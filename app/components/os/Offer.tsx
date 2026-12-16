import { COUNTS } from "../../lib/os/counts";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMG, type ImgKey } from "../../lib/os/images";
import { CONSULT } from "../../lib/os/site";
import { BgPhoto } from "./x";
import { STATUS_LABEL, moduleHref, type Module } from "../../lib/os/modules";

/**
 * The offer and module pages (round 3, 2026-12-07).
 *
 * Motion, per docs/brand/social/references/ux-animation-20-principles.md:
 * things arrive from different sides (left, right, below, a slight scale),
 * once, in 0.25 to 0.5 s with an ease-out, one group at a time. Not a fade-up
 * on every section. Reduced motion: everything is simply there.
 */

type From = "left" | "right" | "up" | "scale";

/** Where each block starts before MotionLayer reveals it (kopp.css .k-pending). */
const START: Record<From, React.CSSProperties> = {
  left: { "--k-rx": "-48px", "--k-ry": "0px" } as React.CSSProperties,
  right: { "--k-rx": "48px", "--k-ry": "0px" } as React.CSSProperties,
  up: { "--k-rx": "0px", "--k-ry": "36px" } as React.CSSProperties,
  scale: { "--k-rx": "0px", "--k-ry": "24px" } as React.CSSProperties,
};

/** One block that slides in from a side, once, when it reaches the screen. */
export function Arrive({ from = "up", className, children }: { from?: From; delay?: number; className?: string; children: React.ReactNode }) {
  return <div className={className} data-reveal="" style={START[from]}>{children}</div>;
}

/**
 * Proof right under the hero buttons (playbook A1, D1: ZoomInfo, Apollo,
 * Directive). Only true facts from lib/os/casestudy.ts, linked to the story.
 */
export type Proof = { text: string; facts?: readonly { value: string; label: string }[]; href: string; label: string };

export function ProofLine({ p }: { p: Proof }) {
  return (
    <div className="o-proof">
      <p className="o-proof-text">{p.text}</p>
      {p.facts?.length ? (
        <ul className="o-proof-facts">
          {p.facts.map((f) => <li key={f.value}><strong>{f.value}</strong> <span>{f.label}</span></li>)}
        </ul>
      ) : null}
      <Link href={p.href} className="o-proof-link">{p.label} <ArrowRight size={15} aria-hidden="true" /></Link>
    </div>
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
  title,
  lede,
  ghost = { label: "See what we build", href: "#modules" },
  primary = CONSULT,
  label,
  forWho,
  proof,
}: {
  bg: ImgKey;
  card: ImgKey;
  crumbs: React.ReactNode;
  /** Kept for callers; no longer rendered (no eyebrow above the H1, Kopp pass). */
  pill?: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  ghost?: { label: string; href: string };
  /** The main button. Defaults to the consultation; an industry page can point it at the booking calendar. */
  primary?: { label: string; href: string };
  /** The brand label, shown as the line under the H1 (industry pages). */
  label?: string;
  forWho?: string;
  proof?: Proof;
}) {
  // 12-16 (Matt): every inner page uses the About page hero. A fast background photo, the crumbs, one H1 that says
  // what the page is, who it is for and why, and an H2 that follows it up. No buttons, card or proof line here.
  void card; void ghost; void primary; void forWho; void proof;
  return (
    <section className="x-hero x-hero--page">
      <div className="x-hero-media"><BgPhoto k={bg} priority /></div>
      <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + 48px)" }}>
        {crumbs}
        <h1 className="os-h1" style={{ maxWidth: 980 }}>{title}</h1>
        {label ? <p className="o-label">{label}</p> : null}
        <h2 className="x-lede x-hero-sub">{lede}</h2>
      </div>
    </section>
  );
}

const SIDES: From[] = ["left", "up", "right"];
const cardIn = (i: number) => START[SIDES[i % 3]];

/** Photo cards, one per module, each with its honest status. */
export function ModuleGrid({ modules, showOffer = false }: { modules: Module[]; showOffer?: boolean }) {
  return (
    
      <ul className="o-mods">
        {modules.map((m, i) => {
          const img = IMG[m.k];
          return (
            <li key={m.slug} data-reveal="" style={cardIn(i)}>
              <Link href={moduleHref(m)} className="o-mod" aria-label={`${m.name}: ${m.promise}`}>
                <span className="o-mod-photo">
                  <Image src={img.src} alt="" width={img.w} height={img.h} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </span>
                <span className="o-mod-body">
                  {m.status === "build" ? <span className={`o-status o-status--${m.status}`}>{showOffer ? `${m.offer === "growth" ? "Growth" : "Operations"} · ` : ""}{STATUS_LABEL[m.status]}</span> : null}
                  <span className="o-mod-name">{m.name}</span>
                  <span className="o-mod-text">{m.promise}</span>
                  <span className="o-mod-go">Learn more <ArrowRight size={15} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    
  );
}

/** Proof: company-wide counts (lib/os/counts.ts). */
export const PROOF = COUNTS;

export function StatBand({ title }: { title: React.ReactNode }) {
  return (
    <section className="o-stats" aria-labelledby="o-stats-h">
      <div className="o-stats-glow" aria-hidden="true" />
      <div className="os-wrap">
        <Arrive from="left"><h2 id="o-stats-h" className="os-h2 o-stats-h">{title}</h2></Arrive>
        
          <ul className="o-stats-grid">
            {PROOF.map((p, i) => (
              <li key={p.value} data-reveal="" style={cardIn(i)}>
                <strong>{p.value}</strong>
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        
      </div>
    </section>
  );
}

/** A short numbered 1-2-3, each step arriving from a different side. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    
      <ol className="o-steps">
        {items.map((s, i) => (
          <li key={s.title} data-reveal="" style={cardIn(i)}>
            <span className="o-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    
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
      
        <ul className="o-gets-list">
          {items.map((g) => (
            <li key={g.title} data-reveal="" style={START.right}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </li>
          ))}
        </ul>
      
    </div>
  );
}
