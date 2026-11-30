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
 * It watches a one-pixel marker with IntersectionObserver instead of reading
 * window.scrollY on every scroll frame. The old version scrolled back to a scan
 * box at the top of the page; there is no scan box now, so it is a plain link
 * to the audit.
 */
export default function FloatingCTA({ label = CTA.primary.short, href = CTA.primary.href }: Props) {
  const marker = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = marker.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <span ref={marker} aria-hidden="true" style={{ position: "absolute", top: "110vh", left: 0, width: 1, height: 1, pointerEvents: "none" }} />
      {visible && (
        <Link href={href} className="os-btn os-btn--sm os-float">
          {label}
          <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={16} strokeWidth={1.75} /></span>
        </Link>
      )}
    </>
  );
}
