"use client";

import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { RippleLink } from "@/components/ui/ripple-link";
import ServiceReveal, { REVEAL_HREFS } from "./ServiceReveal";

export type Category = {
  name: string;
  /** Short outcome tag shown on the left card. */
  tag: string;
  hook: string;
  detail: string;
  /** The concrete deliverable: proof this is a real service, not a vague retainer. */
  deliverable: string;
  /** Service page this maps to. */
  href: string;
  hrefLabel: string;
};

function Arrow({ dir = "right" }: { dir?: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"
      style={{ transform: dir === "left" ? "rotate(180deg)" : undefined }}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CategoryShowcase({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = categories[active];

  const next = () => setActive((p) => (p + 1) % categories.length);
  const prev = () => setActive((p) => (p - 1 + categories.length) % categories.length);

  return (
    <div className="grid-showcase">
      {/* LEFT: the six category cards. Always rendered and always visible so
          crawlers and no-JS visitors get the full copy. Only the active
          highlight moves. */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, height: "100%" }}>
        {categories.map((c, i) => {
          const on = i === active;
          return (
            <button
              key={c.name}
              onClick={() => setActive(i)}
              aria-pressed={on}
              className="category-card"
              style={{
                textAlign: "left",
                background: on ? "color-mix(in srgb, var(--accent) 24%, transparent)" : "var(--accent-soft)",
                border: `1px solid ${on ? "var(--accent)" : "var(--accent-line)"}`,
                padding: "16px 18px",
                cursor: "pointer",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 12,
                alignItems: "center",
                color: "var(--fg)",
                flex: 1,
                minHeight: 56,
              }}
            >
              <span style={{ display: "grid", gap: 3 }}>
                <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, color: "var(--muted)", textTransform: "none" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontSize: "var(--fs-1)", fontWeight: on ? 500 : 400 }}>{c.name}</span>
              </span>
              <span className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: "0.08em", color: on ? "var(--accent)" : "var(--muted)", whiteSpace: "nowrap" }}>
                {c.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* RIGHT: detail for the active category. The animation lives here
          because it's driven by interaction, not by first paint. */}
      <div style={{ border: "1px solid var(--accent-line)", background: "var(--accent-soft)", padding: "32px 30px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 400 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <h3 className="mono" style={{ margin: "0 0 14px", fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--fg)", fontWeight: 400 }}>
              {current.name}
            </h3>
            <p style={{ margin: 0, fontSize: "var(--fs-1)", lineHeight: 1.35, fontWeight: 500 }}>{current.hook}</p>

            {REVEAL_HREFS.has(current.href) ? (
              /* Interactive before/after replaces the description box. Drag to
                 wipe between the dated version and the Simpl version. */
              <div style={{ margin: "18px 0 0" }}>
                <ServiceReveal href={current.href} />
              </div>
            ) : (
              <>
                <p style={{ margin: "10px 0 0", fontSize: "var(--fs-1)", lineHeight: 1.5, color: "var(--fg)" }}>{current.detail}</p>

                {/* "What you get" = the concrete deliverable, our proof this is a
                    real service and not a vague retainer. Word-by-word reveal. */}
                <div style={{ margin: "22px 0 0" }}>
                  <div className="mono" style={{ fontSize: "var(--fs-1)", letterSpacing: 0, textTransform: "none", color: "var(--accent)", marginBottom: 8 }}>
                    What you get
                  </div>
                  <p style={{ margin: 0, fontSize: "var(--fs-1)", lineHeight: 1.6, color: "var(--muted)" }}>
                    {reduce
                      ? current.deliverable
                      : current.deliverable.split(" ").map((word, i) => (
                          <motion.span
                            key={`${current.name}-${i}`}
                            initial={{ filter: "blur(6px)", opacity: 0, y: 3 }}
                            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, ease: "easeOut", delay: 0.012 * i }}
                            style={{ display: "inline-block" }}
                          >
                            {word}&nbsp;
                          </motion.span>
                        ))}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href={current.href} className="tier-cta tier-cta-ghost">
              {current.hrefLabel} <Arrow />
            </Link>
            <RippleLink href="/start-now" className="tier-cta tier-cta-solid">
              Fix yours now <Arrow />
            </RippleLink>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={prev} aria-label="Previous category" className="showcase-nav"><Arrow dir="left" /></button>
            <button onClick={next} aria-label="Next category" className="showcase-nav"><Arrow /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
