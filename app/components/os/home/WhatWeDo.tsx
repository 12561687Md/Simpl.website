"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { IMG, type ImgKey } from "../../../lib/os/images";

/**
 * WHAT WE DO FOR YOU, four steps (rebuilt 2026-12-15 to match Kopp's
 * "scroll animations" reference, S4 in docs/KOPP_PASS.md).
 *
 * Two columns in one block. Left: a tall rounded photo panel with the section
 * heading on it, which stays put (position: sticky) while the page scrolls.
 * Right: four large cards, also sticky, each stopping a little lower than the
 * one before it, so the next card slides up over the last and the covered
 * ones peek out at the top like a deck. A small scroll handler shrinks and
 * dims the covered cards (transform and opacity only) and tells the photo
 * panel which step is in front, so its photo cross-fades.
 *
 * It is ordinary page scroll: nothing is pinned or hijacked, and the section
 * is only as tall as the four cards. Under prefers-reduced-motion (and on
 * short phones) the CSS drops the sticky behavior and it reads as a plain
 * list.
 */

type Step = { n: string; title: string; text: string; k: ImgKey; chips: string[] };

const STEPS: Step[] = [
  {
    n: "01", title: "We map your market",
    text: "We map every building in your trade and territory that could buy from you, and find the ones with a reason to buy now.",
    k: "stepMap", chips: ["Permits", "Inspections", "Capital budgets", "Contracts ending"],
  },
  {
    n: "02", title: "We spot who is about to buy",
    text: "Every building gets a dated reason and a readiness score, so the ones about to buy rise to the top before your competitors hear about it.",
    k: "stepSpot", chips: ["Failed inspection", "Funded project", "New owner"],
  },
  {
    n: "03", title: "We hand your team the calls",
    text: "A short list every morning, with a one-page brief on each account: why now, what is in the building, and who runs it.",
    k: "stepCall", chips: ["Morning call list", "Account briefs", "Branded for you"],
  },
  {
    n: "04", title: "We run the follow-through",
    text: "CRM follow-up and a 24/7 support line that turns every call into a numbered ticket, built around how your team already works.",
    k: "stepRun", chips: ["CRM follow-up", "Numbered tickets", "24/7 support line"],
  },
];

export default function WhatWeDo() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const cards = Array.from(ol.children) as HTMLElement[];
    const inners = cards.map((c) => c.firstElementChild as HTMLElement);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tops: number[] = [];
    let stacking = false;
    let ticking = false;
    let current = 0;
    // Speed pass 12-16: the scroll math runs only while the deck is near the
    // screen, and a card's style is written only when its value changes.
    let near = true;
    const last: string[] = [];

    // Every card gets the height of the tallest, so a card always covers the
    // one under it completely. Read once per resize, never while scrolling.
    const measure = () => {
      ol.style.removeProperty("--w-eq");
      last.length = 0;
      stacking = !reduce.matches && getComputedStyle(cards[0]).position === "sticky";
      if (stacking) {
        const tallest = Math.max(...inners.map((el) => el.offsetHeight));
        ol.style.setProperty("--w-eq", `${Math.ceil(tallest)}px`);
        tops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
      } else {
        inners.forEach((el) => { el.style.removeProperty("--w-s"); el.style.removeProperty("--w-d"); });
      }
      update();
    };

    const update = () => {
      ticking = false;
      if (!stacking) { if (current !== 0) { current = 0; setActive(0); } return; }
      const rects = cards.map((c) => c.getBoundingClientRect());
      const h = rects[0].height || 1;
      // cover[i]: how far card i has slid over the card before it, 0 to 1.
      const cover = rects.map((r, i) => (i === 0 ? 1 : Math.min(1, Math.max(0, 1 - (r.top - tops[i]) / h))));
      let front = 0;
      for (let i = 0; i < cards.length; i++) {
        if (cover[i] > 0.5) front = i;
        let depth = 0;
        for (let j = i + 1; j < cards.length; j++) depth += cover[j];
        const ws = (1 - depth * 0.035).toFixed(4);
        const wd = Math.min(0.5, depth * 0.22).toFixed(3);
        if (last[i] !== ws + wd) {
          last[i] = ws + wd;
          inners[i].style.setProperty("--w-s", ws);
          inners[i].style.setProperty("--w-d", wd);
        }
      }
      if (front !== current) { current = front; setActive(front); }
    };

    const onScroll = () => { if (near && !ticking) { ticking = true; requestAnimationFrame(update); } };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) onScroll(); }, { rootMargin: "50% 0px" });
    io.observe(ol);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    reduce.addEventListener("change", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section id="what-we-do" className="w-sec" aria-labelledby="w-h">
      <div className="os-wrap">
        <div className="w-split">
          <div className="w-side">
            <div className="w-panel">
              {STEPS.map((s, i) => (
                <div key={s.k} className={`w-panel-ph${i === active ? " is-on" : ""}`} aria-hidden={i !== active}>
                  <Image src={IMG[s.k].src} alt={IMG[s.k].alt} fill sizes="(max-width: 768px) 100vw, 480px" style={{ objectFit: "cover" }} />
                </div>
              ))}
              <h2 id="w-h" className="os-h2">From the first signal to a signed contract, <span className="x-hl">our team runs every step</span>.</h2>
            </div>
          </div>
          <ol ref={list} className="w-stack" aria-label="Four steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className={`w-card2${i % 2 ? " w-card2--alt" : ""}`} style={{ "--w-i": i } as React.CSSProperties}>
                <div className="w-card-in">
                  <div className="w-card-top">
                    <span className="w-n" aria-hidden="true">{s.n}</span>
                    <div className="w-thumb">
                      <Image src={IMG[s.k].src} alt="" fill sizes="(max-width: 768px) 40vw, 240px" style={{ objectFit: "cover" }} />
                    </div>
                  </div>
                  <div className="w-body">
                    <h3 className="w-t">{s.title}</h3>
                    <p className="w-p">{s.text}</p>
                    <ul className="w-chips2">
                      {s.chips.map((c) => <li key={c}><Check size={16} aria-hidden="true" />{c}</li>)}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
