"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CATEGORY, CONSULT, INDUSTRIES, NAV_LINKS, OFFERS, RESOURCES_MENU } from "../lib/os/site";
import { modulesFor, moduleHref } from "../lib/os/modules";

/**
 * Site header, 2026-12-01; round 3, 2026-12-07: clear over the hero and solid
 * once the page scrolls, a bigger logo, and two menus (Services and
 * Resources) the way the live simpl.pro header is built.
 *
 * Built the way the live site's header works (branch main): hover opens a
 * menu, a click or tap toggles it, a tap outside or Escape closes it, and each
 * menu has a list of links with one line under each plus a photo card at the
 * edge. Restyled for the new design, and made keyboard-proper: each trigger is
 * a real button with aria-expanded.
 *
 * Round 6 (Matt, 2026-12-07): Services, Resources (Blog, FAQ, Success
 * Stories) and About Us, then Log in and the consultation button at the far
 * right of the full-width bar. The consultation button is the contact CTA
 * (/contact redirects to the form). The mobile menu keeps the same order.
 */
type MenuId = "services" | "resources" | null;

const SERVICE_COLS = [
  { offer: OFFERS.growth, mods: modulesFor("growth") },
  { offer: OFFERS.operations, mods: modulesFor("operations") },
] as const;

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = React.useState(false);
  const [menu, setMenu] = React.useState<MenuId>(null);
  const navRef = React.useRef<HTMLElement>(null);
  // Hover opens a menu and a click toggles it. A click that lands right after
  // the hover opened it must not close it again (the live site's menus had
  // that bug: move the mouse onto "Blog", click, and the menu vanishes).
  const openedAt = React.useRef(0);
  const hoverOpen = (id: Exclude<MenuId, null>) => { openedAt.current = Date.now(); setMenu(id); };
  const clickToggle = (id: Exclude<MenuId, null>) => {
    if (menu === id && Date.now() - openedAt.current > 400) { setMenu(null); return; }
    if (menu !== id) openedAt.current = Date.now();
    setMenu(id);
  };

  React.useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);

  // Clear at the top of the page, solid once it scrolls.
  const [solid, setSolid] = React.useState(false);
  React.useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Lock the page behind the open mobile menu.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Escape closes anything open; a tap outside closes a desktop menu.
  React.useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } };
    const onDoc = (e: MouseEvent) => {
      if (menu && navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDoc);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onDoc); };
  }, [open, menu]);

  const current = (href: string): "page" | undefined =>
    pathname === href || pathname.startsWith(href + "/") ? "page" : undefined;

  const servicesCurrent = ["/growth", "/operations", "/enterprise", "/industries"].some((h) => current(h));
  const resourcesCurrent = RESOURCES_MENU.some((r) => current(r.href)) || pathname.startsWith("/resources");

  return (
    <>
      <header className={`os-header${solid || open || menu ? " is-solid" : ""}`}>
        <div className="os-header-inner">
          <Link href="/" className="os-lockup" aria-label={`${BRAND}, ${CATEGORY}. Home`}>
            <SimplWordmark size={56} />
          </Link>

          <nav className="os-nav" aria-label="Main" ref={navRef}>
            {/* Services */}
            <div className="x-dd" onMouseEnter={() => hoverOpen("services")} onMouseLeave={() => setMenu((m) => (m === "services" ? null : m))}>
              <button
                type="button"
                className="x-dd-trigger"
                aria-expanded={menu === "services"}
                aria-controls="x-dd-services"
                data-current={servicesCurrent}
                onClick={(e) => { e.stopPropagation(); clickToggle("services"); }}
              >
                Services <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
              </button>
              {menu === "services" ? (
                <div className="x-dd-anchor x-dd-anchor--wide" id="x-dd-services" onClick={(e) => e.stopPropagation()}>
                  <div className="x-dd-panel x-dd-panel--services">
                    {SERVICE_COLS.map((c) => (
                      <div key={c.offer.href} className="x-dd-list">
                        <Link href={c.offer.href} className="x-dd-link x-dd-offer">
                          <strong>{c.offer.name}</strong>
                          <span>{c.offer.promise}</span>
                        </Link>
                        {c.mods.map((m) => (
                          <Link key={m.slug} href={moduleHref(m)} className="x-dd-link x-dd-mod">
                            <strong>{m.name}</strong>
                          </Link>
                        ))}
                        {c.offer.href === OFFERS.growth.href ? (
                          <>
                            <span className="x-dd-sub">By industry</span>
                            {INDUSTRIES.map((ind) => (
                              <Link key={ind.href} href={ind.href} className="x-dd-link x-dd-mod">
                                <strong>{ind.short}</strong>
                              </Link>
                            ))}
                          </>
                        ) : null}
                      </div>
                    ))}
                    <Link href={OFFERS.enterprise.href} className="x-dd-feature">
                      <Image src="/img/elevDoorsRed.webp" alt="" width={440} height={550} sizes="220px" />
                      <span>
                        {OFFERS.enterprise.name}
                        <small>{OFFERS.enterprise.promise}</small>
                      </span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Resources */}
            <div className="x-dd" onMouseEnter={() => hoverOpen("resources")} onMouseLeave={() => setMenu((m) => (m === "resources" ? null : m))}>
              <button
                type="button"
                className="x-dd-trigger"
                aria-expanded={menu === "resources"}
                aria-controls="x-dd-resources"
                data-current={resourcesCurrent}
                onClick={(e) => { e.stopPropagation(); clickToggle("resources"); }}
              >
                Resources <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
              </button>
              {menu === "resources" ? (
                <div className="x-dd-anchor" id="x-dd-resources" onClick={(e) => e.stopPropagation()}>
                  <div className="x-dd-panel">
                    <div className="x-dd-list">
                      {RESOURCES_MENU.map((r) => (
                        <Link key={r.href} href={r.href} className="x-dd-link">
                          <strong>{r.label}</strong>
                          <span>{r.desc}</span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/success-stories/noovis" className="x-dd-feature">
                      <Image src="/img/cablesBundle.webp" alt="" width={440} height={550} sizes="220px" />
                      <span>
                        How a network integrator finds its next accounts
                        <small>Read the success story</small>
                      </span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            <Link href={NAV_LINKS.about.href} aria-current={current(NAV_LINKS.about.href)}>{NAV_LINKS.about.label}</Link>
          </nav>

          <div className="os-header-right">
            <Link href={NAV_LINKS.login.href} className="x-header-login" aria-current={current(NAV_LINKS.login.href)}>{NAV_LINKS.login.label}</Link>
            <Link href={CONSULT.href} className="os-btn os-btn--sm os-btn--plain x-header-cta">
              <span className="os-header-cta-long">{CONSULT.label}</span>
              <span className="os-header-cta-short">{CONSULT.short}</span>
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
            <div className="os-mobile-group os-mobile-group--first">
              <span>Services</span>
              {[OFFERS.growth, OFFERS.operations, OFFERS.enterprise].map((o) => (
                <Link key={o.href} href={o.href} aria-current={current(o.href)}>{o.name}</Link>
              ))}
            </div>
            <div className="os-mobile-group">
              <span>Industries</span>
              {INDUSTRIES.map((ind) => <Link key={ind.href} href={ind.href} aria-current={current(ind.href)}>{ind.short}</Link>)}
            </div>
            <div className="os-mobile-group">
              <span>Resources</span>
              {RESOURCES_MENU.map((r) => <Link key={r.href} href={r.href} aria-current={current(r.href)}>{r.label}</Link>)}
            </div>
            <Link href={NAV_LINKS.about.href} className="os-mobile-link" aria-current={current(NAV_LINKS.about.href)}>{NAV_LINKS.about.label}</Link>
            <Link href={NAV_LINKS.login.href} className="os-mobile-link" aria-current={current(NAV_LINKS.login.href)}>{NAV_LINKS.login.label}</Link>
            <div className="os-mobile-cta">
              <Link href={CONSULT.href} className="os-btn">
                {CONSULT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
