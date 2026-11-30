"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CATEGORY, CTA, NAV } from "../lib/os/site";

/**
 * Site header, rebuilt 2026-11-30 for the three-offer site.
 *
 * One line at every width. The wordmark carries the category line under it
 * ("Business Automation & Intelligence"), the six links sit in the middle, and
 * the right side holds exactly one button: the free efficiency audit. The live
 * sample is a text link beside it on wide screens.
 *
 * Always solid. The old header was transparent over a starfield and read
 * window.scrollY on every frame; with the space theme gone there is nothing to
 * show through, so there is no scroll listener at all.
 *
 * Every older page (blog posts, the parked service pages, legal) imports this
 * same component, so they all pick up the new navigation without an edit.
 */
export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = React.useState(false);

  // A tapped link changes the route; close the menu when it does.
  React.useEffect(() => { setOpen(false); }, [pathname]);

  // Lock the page behind the open menu, and let Escape close it.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href: string): "page" | undefined =>
    pathname === href || pathname.startsWith(href + "/") ? "page" : undefined;

  return (
    <>
      <header className="os-header">
        <div className="os-header-inner">
          <Link href="/" className="os-lockup" aria-label={`${BRAND}, ${CATEGORY}. Home`}>
            <SimplWordmark size={30} />
            <span className="os-lockup-cat">{CATEGORY}</span>
          </Link>

          <nav className="os-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>
            ))}
          </nav>

          <div className="os-header-right">
            <Link href={CTA.secondary.href} className="os-textlink os-header-sample">{CTA.secondary.short}</Link>
            <Link href={CTA.primary.href} className="os-btn os-btn--sm os-btn--plain">
              <span className="os-header-cta-long">{CTA.primary.label}</span>
              <span className="os-header-cta-short">Free audit</span>
            </Link>
            <button
              type="button"
              className="os-menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="os-mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="os-mobile" id="os-mobile-menu">
          <nav aria-label="Main, mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="os-mobile-link" aria-current={current(n.href)}>{n.label}</Link>
            ))}
            <Link href="/why-simpl" className="os-mobile-link" aria-current={current("/why-simpl")}>Why {BRAND}</Link>
            <Link href="/faq" className="os-mobile-link" aria-current={current("/faq")}>FAQ</Link>
            <div className="os-mobile-cta">
              <Link href={CTA.primary.href} className="os-btn">
                {CTA.primary.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
              <Link href={CTA.secondary.href} className="os-textlink">
                {CTA.secondary.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
