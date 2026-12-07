"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scroll for the homepage, without GSAP (the stack rule: Motion +
 * Lenis, GSAP only for scrubbed or pinned work). Anchor links glide through
 * Lenis. Visitors who asked for reduced motion keep native scrolling.
 *
 * The instance is put on window.__simplLenis so the record walk-through can
 * glide to a step when a step button is clicked.
 */
declare global {
  interface Window { __simplLenis?: Lenis }
}

export function glideTo(y: number) {
  const l = typeof window !== "undefined" ? window.__simplLenis : undefined;
  if (l) l.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/** Glide to an element, leaving room for the fixed header. */
export function glideToEl(el: Element) {
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--os-header-h")) || 76;
  glideTo(el.getBoundingClientRect().top + window.scrollY - header);
}

export default function Smooth() {
  useEffect(() => {
    // In-page links (#follow, #film-player...) glide, with the header accounted for once.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      glideToEl(el);
    };
    document.addEventListener("click", onClick);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => document.removeEventListener("click", onClick);
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    window.__simplLenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { document.removeEventListener("click", onClick); cancelAnimationFrame(raf); lenis.destroy(); delete window.__simplLenis; };
  }, []);
  return null;
}
