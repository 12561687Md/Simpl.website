"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A number that climbs to its value once, when it first scrolls into view
 * (Matt, 2026-12-15). The server renders the real value, so search engines,
 * screen readers and visitors without JavaScript always get the true number;
 * the climb only runs for a number that starts below the screen, and never
 * under prefers-reduced-motion. Keeps the value's own format: "121,035",
 * "5 of 5", "$18,587,410".
 */
export default function CountUp({ value, ms = 1600 }: { value: string; ms?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : NaN;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !Number.isFinite(target) || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: show it as is
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / ms);
        const eased = 1 - Math.pow(1 - p, 4);
        setN(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, ms]);

  if (!m) return <>{value}</>;
  const shown = n === null ? m[2] : n.toLocaleString("en-US");
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{m[1]}{shown}{m[3]}</span>
    </span>
  );
}
