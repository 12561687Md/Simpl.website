"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTA } from "../lib/os/site";

type Props = {
  /** Button text. Promise-based, never "Submit" or "Go". */
  label?: string;
  /** Where it goes. Defaults to the free efficiency audit. */
  href?: string;
  /** Kept so older pages that pass these still compile. No longer used. */
  glyph?: string;
  target?: string;
  after?: number;
};

/**
 * The floating audit button. It appears once the visitor has scrolled past the
 * first screen, so it never competes with the hero's own button.
 *
 * It watches a sentinel with IntersectionObserver instead of reading
 * window.scrollY on every scroll frame. The old version scrolled back to a scan
 * box at the top of the page; there is no scan box now, so it is a plain link
 * to the audit.
 */
export default function FloatingCTA({ label = CTA.primary.short, href = CTA.primary.href }: Props) {
  const sentinel = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // The sentinel covers the first screen and a bit. While any of it is in
    // view the button stays away; once it is fully scrolled past, the button
    // shows. A tall sentinel (not a one-pixel marker) matters: a jump straight
    // down the page, from an anchor link or a restored scroll position, never
    // passes "through" a marker, so a marker would miss it.
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    io.observe(el);
    // Anything marked data-no-float (the film) gets the screen to itself: the
    // button steps aside while it is in view, so it never sits on the picture
    // or on the player's controls.
    const marked = [...document.querySelectorAll("[data-no-float]")];
    const inView = new Set<Element>();
    const io2 = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) inView.add(e.target); else inView.delete(e.target); }
      setQuiet(inView.size > 0);
    }, { threshold: 0.2 });
    marked.forEach((m) => io2.observe(m));
    return () => { io.disconnect(); io2.disconnect(); };
  }, []);

  return (
    <>
      <span ref={sentinel} aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: 1, height: "110vh", pointerEvents: "none" }} />
      {visible && !quiet && (
        <Link href={href} className="os-btn os-btn--sm os-float">
          {label}
          <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={16} strokeWidth={1.75} /></span>
        </Link>
      )}
    </>
  );
}
