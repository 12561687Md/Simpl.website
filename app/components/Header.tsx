"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CATEGORY, CONSULT, INDUSTRIES, NAV_LINKS, OFFERS, RESOURCES_MENU } from "../lib/os/site";
import { modulesFor, moduleHref } from "../lib/os/modules";

/**
 * SITE HEADER, Kopp pass (2026-12-15): logo and links, nothing else.
 *
 * The two mega-menus (Services and Resources, with photo cards) are gone. The
 * bar is the logo, six plain links, Log in and one consultation link. Every
 * page the menus used to reach is one tap away in the full-screen phone menu
 * and in the footer on every screen (module pages, the elevator page, FAQ).
 *
 * Behavior: clear over the hero, solid once the page scrolls, tucks away while
 * scrolling down and comes back on the first scroll up. Links roll their
 * label on hover. Reduced motion keeps the bar in place and skips the rolls.
 *
 * Services menu back (Matt, 2026-12-15, for SEO): one Services dropdown with
 * Growth, Operations and Enterprise, each offer's module pages under it, and
 * the industry pages. The panel is always in the HTML (hidden until opened)
 * so crawlers follow every link from every page.
 */
const SERVICE_COLS = [
  { offer: OFFERS.growth, items: modulesFor("growth").map((m) => ({ href: moduleHref(m), label: m.name })) },
  { offer: OFFERS.operations, items: modulesFor("operations").map((m) => ({ href: moduleHref(m), label: m.name })) },
  { offer: OFFERS.enterprise, items: INDUSTRIES.map((i) => ({ href: i.href, label: i.short })), heading: "Industries" },
] as const;

const LINKS = [
  { href: "/success-stories", label: "Stories" },
  { href: "/blog", label: "Blog" },
  { href: NAV_LINKS.about.href, label: "About" },
] as const;

/** The phone menu: everything the old menus reached, as one list. */
const MOBILE_LINKS = [
  { href: OFFERS.growth.href, label: OFFERS.growth.name },
  { href: OFFERS.operations.href, label: OFFERS.operations.name },
  { href: OFFERS.enterprise.href, label: OFFERS.enterprise.name },
  ...modulesFor("growth").map((m) => ({ href: moduleHref(m), label: m.name })),
  ...modulesFor("operations").map((m) => ({ href: moduleHref(m), label: m.name })),
  ...INDUSTRIES.map((i) => ({ href: i.href, label: i.short })),
  ...RESOURCES_MENU.map((r) => ({ href: r.href, label: r.label })),
  { href: NAV_LINKS.about.href, label: NAV_LINKS.about.label },
  { href: NAV_LINKS.login.href, label: NAV_LINKS.login.label },
];

/** A label that rolls up to a copy of itself on hover. */
function Roll({ children }: { children: string }) {
  return (
    <span className="k-roll">
      <span className="k-roll-a">{children}</span>
      <span className="k-roll-b" aria-hidden="true">{children}</span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const [solid, setSolid] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [svc, setSvc] = React.useState(false);
  const svcRef = React.useRef<HTMLDivElement>(null);

  // Close the phone menu when the page changes (adjusted during render, the
  // React-recommended way, instead of an effect).
  const [path, setPath] = React.useState(pathname);
  if (path !== pathname) { setPath(pathname); setOpen(false); setSvc(false); }

  // Services menu: Escape or a click outside closes it.
  React.useEffect(() => {
    if (!svc) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSvc(false); };
    const onDown = (e: PointerEvent) => { if (!svcRef.current?.contains(e.target as Node)) setSvc(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [svc]);

  // Solid after 24px; hide while scrolling down past the first screen.
  React.useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (!reduce) {
        if (y > last + 6 && y > 320) setHidden(true);
        else if (y < last - 6 || y < 320) setHidden(false);
      }
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [reduce]);

  // Lock the page behind the open phone menu; Escape closes it.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("k-lock", { detail: true }));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.dispatchEvent(new CustomEvent("k-lock", { detail: false }));
    };
  }, [open]);

  const current = (href: string): "page" | undefined =>
    pathname === href || pathname.startsWith(href + "/") ? "page" : undefined;

  const cls = ["os-header", "k-hd", solid || open ? "is-solid" : "", hidden && !open ? "is-hidden" : ""].filter(Boolean).join(" ");

  return (
    <>
      <header className={cls}>
        <div className="os-header-inner k-hd-in">
          <Link href="/" className="os-lockup" aria-label={`${BRAND}, ${CATEGORY}. Home`}>
            <SimplWordmark size={56} />
          </Link>

          <nav className="k-nav" aria-label="Main">
            <div
              ref={svcRef}
              className={`k-dd${svc ? " is-open" : ""}`}
              onMouseEnter={() => setSvc(true)}
              onMouseLeave={() => setSvc(false)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setSvc(false); }}
            >
              <button
                type="button"
                className="k-link k-dd-btn"
                aria-expanded={svc}
                aria-controls="k-services"
                onClick={() => setSvc((v) => !v)}
              >
                <Roll>Services</Roll>
                <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
              </button>
              <div className="k-dd-panel" id="k-services">
                {SERVICE_COLS.map((c) => (
                  <div key={c.offer.href} className="k-dd-col">
                    <Link href={c.offer.href} className="k-dd-offer" aria-current={current(c.offer.href)}>
                      <strong>{c.offer.name}</strong>
                      <span>{c.offer.promise}</span>
                    </Link>
                    {"heading" in c ? <p className="k-dd-h">{c.heading}</p> : null}
                    <ul>
                      {c.items.map((it) => (
                        <li key={it.href}><Link href={it.href} aria-current={current(it.href)}>{it.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="k-link" aria-current={current(l.href)}>
                <Roll>{l.label}</Roll>
              </Link>
            ))}
          </nav>

          <div className="k-hd-right">
            <Link href={NAV_LINKS.login.href} className="k-link k-login" aria-current={current(NAV_LINKS.login.href)}>
              <Roll>{NAV_LINKS.login.label}</Roll>
            </Link>
            <Link href={CONSULT.href} className="k-cta" data-magnetic="">
              <span className="k-cta-long">{CONSULT.label}</span>
              <span className="k-cta-short">{CONSULT.short}</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="k-menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="k-mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`k-burger${open ? " is-open" : ""}`} aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="k-mobile"
            id="k-mobile-menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.15 : 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Main, mobile">
              <ul>
                {MOBILE_LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={reduce ? false : { y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: reduce ? 0 : 0.18 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                  </motion.li>
                ))}
              </ul>
              <Link href={CONSULT.href} className="os-btn k-mobile-cta">
                {CONSULT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
