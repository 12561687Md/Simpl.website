"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * THE SITEWIDE MOTION LAYER (Kopp pass, 2026-12-15). Mounted once in the root
 * layout. Everything here is progressive: with JavaScript off, or with
 * prefers-reduced-motion, the site renders complete and still.
 *
 * 1. Smooth scroll (Lenis). Wheel and trackpad only; touch keeps native scroll.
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
const HOT = "a, button, [role='button'], summary, label, input, select, textarea";

let pages = 0;

export default function MotionLayer() {
  const pathname = usePathname();

  // Lenis: one instance for the life of the page.
  useEffect(() => {
    document.documentElement.classList.add("k-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -80 } });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const lock = (e: Event) => { if ((e as CustomEvent<boolean>).detail) lenis.stop(); else lenis.start(); };
    window.addEventListener("k-lock", lock);
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    return () => { cancelAnimationFrame(raf); window.removeEventListener("k-lock", lock); lenis.destroy(); };
  }, []);

  // Per page: reveals, media entrances, parallax. Re-run on every route change.
  useEffect(() => {
    // After the first page, the homepage preloader never plays again.
    if (pages++ > 0) document.documentElement.classList.add("k-seen");
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    lenis?.scrollTo(0, { immediate: true, force: true });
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
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of px) {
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      marked.forEach((el) => el.classList.remove("k-pending", "k-media", "is-in"));
      px.forEach((el) => { el.classList.remove("k-par"); el.style.removeProperty("--k-py"); });
    };
  }, [pathname]);

  // Cursor ring and magnetic buttons (fine pointers, motion allowed).
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const ring = document.createElement("div");
    ring.className = "k-cursor";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(ring);

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;
    let mag: HTMLElement | null = null;

    const frame = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; rx = x; ry = y; ring.classList.add("is-on"); }
      const t = e.target as Element | null;
      ring.classList.toggle("is-hot", !!t?.closest?.(HOT));
      ring.classList.toggle("is-media", !t?.closest?.(HOT) && !!t?.closest?.(MEDIA));

      const m = (t?.closest?.(MAGNETIC) as HTMLElement | null) ?? null;
      if (mag && mag !== m) { mag.style.translate = ""; mag = null; }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (y - (r.top + r.height / 2)) / (r.height / 2);
        m.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 4).toFixed(1)}px`;
        mag = m;
      }
    };
    const onLeave = () => { ring.classList.remove("is-on"); shown = false; if (mag) { mag.style.translate = ""; mag = null; } };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      ring.remove();
    };
  }, []);

  return null;
}
