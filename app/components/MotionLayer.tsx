"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * THE SITEWIDE MOTION LAYER (Kopp pass, 2026-12-15). Mounted once in the root
 * layout. Everything here is progressive: with JavaScript off, or with
 * prefers-reduced-motion, the site renders complete and still.
 *
 * 1. Native scroll (Matt 12-16: Lenis removed, the homepage lagged). Every
 *    effect below runs on the browser's own scrolling.
 * 2. Scroll reveals. Anything marked .os-reveal (or data-reveal) that starts
 *    BELOW the first screen is hidden on mount and rises in when it reaches
 *    the viewport. Things already on screen are never hidden, so nothing
 *    flashes and the largest paint is never held back.
 * 3. Media showcase. Photos and video frames below the first screen open from
 *    a smaller rounded window while the picture settles from a zoom.
 * 4. Parallax. Photos inside [data-parallax] or the big story/closing photos
 *    drift a few percent against the scroll.
 * 5. Cursor. A ring trails the pointer and swells over anything clickable;
 *    buttons lean toward the pointer (magnetic). Fine pointers only.
 */

const REVEAL = ".os-reveal, [data-reveal]";
const MEDIA = [
  "main .x-photo", "main .h-svc-photo", "main .h-story-photo", "main .o-gets-photo",
  "main .o-hero-card", "main .x-close-media", "main .os-video", "main .x-card-photo",
  "main .x-band-photo", "main .x-trade", "main [data-media]",
].join(", ");
const PARALLAX = "main [data-parallax], main .h-story-photo, main .x-close-media, main .x-photo, main .h-svc-photo";
const MAGNETIC = ".os-btn, .k-cta, [data-magnetic]";

let pages = 0;

export default function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => { document.documentElement.classList.add("k-ready"); }, []);

  // Per page: reveals, media entrances, parallax. Re-run on every route change.
  useEffect(() => {
    // After the first page, the homepage preloader never plays again.
    if (pages++ > 0) document.documentElement.classList.add("k-seen");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const fold = window.innerHeight * 0.92;
    const below = (el: Element) => el.getBoundingClientRect().top > fold;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const marked: Element[] = [];
    // Wait one frame so the new page has laid out.
    const t = requestAnimationFrame(() => {
      document.querySelectorAll(REVEAL).forEach((el, i) => {
        if (!below(el)) return;
        // Siblings that arrive together stagger by their index in the row.
        const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : i;
        (el as HTMLElement).style.setProperty("--k-i", String(Math.min(idx, 6)));
        el.classList.add("k-pending");
        marked.push(el);
        io.observe(el);
      });
      document.querySelectorAll(MEDIA).forEach((el) => {
        if (!below(el) || el.closest(".h-hero")) return;
        el.classList.add("k-media");
        marked.push(el);
        io.observe(el);
      });
    });

    // Parallax: a few percent of drift on the photos that are on screen.
    const px = Array.from(document.querySelectorAll<HTMLElement>(PARALLAX)).filter((el) => !el.closest(".h-hero"));
    px.forEach((el) => el.classList.add("k-par"));
    // Speed pass 12-16: only photos near the screen are measured on scroll.
    const live = new Set<HTMLElement>();
    let watched = false;
    const near = new IntersectionObserver((entries) => {
      watched = true;
      for (const e of entries) {
        if (e.isIntersecting) live.add(e.target as HTMLElement); else live.delete(e.target as HTMLElement);
      }
    }, { rootMargin: "100px 0px" });
    px.forEach((el) => near.observe(el));
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of watched ? live : px) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 .. 1
        el.style.setProperty("--k-py", `${(-p * 5).toFixed(2)}%`);
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(t);
      io.disconnect();
      near.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      marked.forEach((el) => el.classList.remove("k-pending", "k-media", "is-in"));
      px.forEach((el) => { el.classList.remove("k-par"); el.style.removeProperty("--k-py"); });
    };
  }, [pathname]);

  // Magnetic buttons (fine pointers, motion allowed). The cursor glow is gone (Matt 12-16).
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let mag: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      const m = (t?.closest?.(MAGNETIC) as HTMLElement | null) ?? null;
      if (mag && mag !== m) { mag.style.translate = ""; mag = null; }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        m.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 4).toFixed(1)}px`;
        mag = m;
      }
    };
    const onLeave = () => { if (mag) { mag.style.translate = ""; mag = null; } };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
