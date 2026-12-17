"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A number that climbs to its value once, when it first scrolls into view
 * (Matt, 2026-12-15). The server renders the real value, so search engines,
 * screen readers and visitors without JavaScript always get the true number;
 * the climb only runs for a number that starts below the screen, and never
 * under prefers-reduced-motion. Keeps the value's own format: "121,035",
 * "$18,587,410".
 *
 * Timing (Matt, 2026-12-15: "a little slower"): 2.8 s by default with a soft
 * (quadratic) ease-out, so the digits stay readable while they climb and the
 * last stretch does not crawl.
 * `delay` holds the start back, for a slight stagger across a row of tiles.
 */
export default function CountUp({ value, ms = 2800, delay = 0 }: { value: string; ms?: number; delay?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : NaN;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !Number.isFinite(target) || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: show it as is
    // The real number stays in the page until the counter is about to scroll into view, so
    // anything reading the page without scrolling (search, AI readers, screenshots) sees
    // 121,035+, never 0+. It drops to 0 just below the fold, then climbs once on screen.
    let raf = 0;
    const prime = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      prime.disconnect();
      setN(0);
    }, { rootMargin: "0px 0px 35% 0px" });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now() + delay;
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0) / ms));
        const eased = 1 - Math.pow(1 - p, 2);
        setN(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    prime.observe(el);
    io.observe(el);
    return () => { prime.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, ms, delay]);

  if (!m) return <>{value}</>;
  const shown = n === null ? m[2] : n.toLocaleString("en-US");
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{m[1]}{shown}{m[3]}</span>
    </span>
  );
}
