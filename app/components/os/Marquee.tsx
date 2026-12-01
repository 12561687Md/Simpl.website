"use client";

import { useState } from "react";

/**
 * The template's one marquee strip (Haydn uses one per page). The words are
 * ours: the kinds of public record Simpl reads. It moves only when the visitor
 * has not asked for reduced motion, and it has a real Pause button, because
 * anything that moves on its own for more than five seconds needs one
 * (WCAG 2.2.2). The second copy of the words exists only for the loop and is
 * hidden from screen readers.
 */
export default function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="x-marquee" data-paused={paused} role="region" aria-label="Public records Simpl reads">
      <div className="x-marquee-track">
        {items.map((t) => <span key={t}>{t}</span>)}
        {items.map((t) => <span key={`${t}-copy`} aria-hidden="true">{t}</span>)}
      </div>
      <button type="button" className="x-marquee-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
