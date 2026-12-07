"use client";

import { useState } from "react";
import { TOOLS } from "../../lib/os/tools";

/**
 * The tools we build on, as a moving strip of their own marks in their own
 * colors (round 3, 2026-12-07). Official SVGs: Simple Icons for all but
 * HighLevel, whose mark is its own published logo file. They show what our
 * systems run on and imply no partnership. Pausable (WCAG 2.2.2); the second
 * copy exists only for the loop and is hidden from screen readers.
 */

export default function LogoMarquee() {
  const [paused, setPaused] = useState(false);
  const row = (copy: boolean) =>
    TOOLS.map((t) => (
      <li key={`${t.file}${copy ? "-c" : ""}`} className={"wordmark" in t ? "lm-wm" : undefined} aria-hidden={copy || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/logos/color/${t.file}.svg`} alt={"wordmark" in t && !copy ? t.name : ""} height={30} width={"wordmark" in t ? 136 : 30} loading="lazy" />
        {"wordmark" in t ? null : <span>{t.name}</span>}
      </li>
    ));
  return (
    <section className="lm" aria-labelledby="lm-h">
      <div className="os-wrap lm-head">
        <h2 id="lm-h" className="lm-label">Built on tools you already trust</h2>
        <button type="button" className="x-marquee-btn lm-btn" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>{paused ? "Play" : "Pause"}</button>
      </div>
      <div className="lm-view" data-paused={paused}>
        <ul className="lm-track">{row(false)}{row(true)}</ul>
      </div>
    </section>
  );
}
