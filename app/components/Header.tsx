"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CATEGORY, NAV, REPORT } from "../lib/os/site";
import { BLOG_MENU, FAQ_GROUPS } from "../lib/os/menu";

/**
 * Site header, 2026-12-01.
 *
 * Built the way the live site's header works (branch main): hover opens a
 * menu, a click or tap toggles it, a tap outside or Escape closes it, and each
 * menu has a list of links with one line under each plus a photo card at the
 * edge. Restyled for the new design, and made keyboard-proper: each trigger is
 * a real button with aria-expanded.
 *
 * Enterprise is not in the header (Matt, 2026-12-01). It is linked from the
 * footer and from inside the offer pages.
 */
type MenuId = "blog" | "faq" | null;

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

  const blogCurrent = pathname.startsWith("/resources");
  const faqCurrent = pathname === "/faq";

  return (
    <>
      <header className="os-header">
        <div className="os-header-inner">
          <Link href="/" className="os-lockup" aria-label={`${BRAND}, ${CATEGORY}. Home`}>
            <SimplWordmark size={30} />
            <span className="os-lockup-cat">{CATEGORY}</span>
          </Link>

          <nav className="os-nav" aria-label="Main" ref={navRef}>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>
            ))}

            {/* Blog */}
            <div className="x-dd" onMouseEnter={() => hoverOpen("blog")} onMouseLeave={() => setMenu((m) => (m === "blog" ? null : m))}>
              <button
                type="button"
                className="x-dd-trigger"
                aria-expanded={menu === "blog"}
                aria-controls="x-dd-blog"
                data-current={blogCurrent}
                onClick={(e) => { e.stopPropagation(); clickToggle("blog"); }}
              >
                Blog <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
              </button>
              {menu === "blog" ? (
                <div className="x-dd-anchor" id="x-dd-blog" onClick={(e) => e.stopPropagation()}>
                  <div className="x-dd-panel">
                    <div className="x-dd-list">
                      <span className="x-dd-label">Latest articles</span>
                      {BLOG_MENU.map((b) => (
                        <Link key={b.href} href={b.href} className="x-dd-link">
                          <strong>{b.title}</strong>
                          <span>{b.desc}</span>
                        </Link>
                      ))}
                      <Link href="/resources" className="x-dd-link">
                        <strong>All articles and resources</strong>
                      </Link>
                    </div>
                    <Link href="/success-stories" className="x-dd-feature">
                      <Image src="/img/trade-low-voltage.jpg" alt="" width={440} height={550} sizes="220px" />
                      <span>
                        How a Mid-Atlantic network integrator works its market with {BRAND}
                        <small>Read the Noovis story</small>
                      </span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            {/* FAQ */}
            <div className="x-dd" onMouseEnter={() => hoverOpen("faq")} onMouseLeave={() => setMenu((m) => (m === "faq" ? null : m))}>
              <button
                type="button"
                className="x-dd-trigger"
                aria-expanded={menu === "faq"}
                aria-controls="x-dd-faq"
                data-current={faqCurrent}
                onClick={(e) => { e.stopPropagation(); clickToggle("faq"); }}
              >
                FAQ <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
              </button>
              {menu === "faq" ? (
                <div className="x-dd-anchor" id="x-dd-faq" onClick={(e) => e.stopPropagation()}>
                  <div className="x-dd-panel">
                    <div className="x-dd-list">
                      <span className="x-dd-label">Answers by topic</span>
                      {FAQ_GROUPS.map((g) => (
                        <Link key={g.id} href={`/faq#${g.id}`} className="x-dd-link">
                          <strong>{g.title}</strong>
                          <span>{g.desc}</span>
                        </Link>
                      ))}
                      <Link href="/faq" className="x-dd-link">
                        <strong>Every question on one page</strong>
                      </Link>
                    </div>
                    <Link href={REPORT.href} className="x-dd-feature">
                      <Image src="/img/records-file-cabinet.jpg" alt="" width={440} height={550} sizes="220px" />
                      <span>
                        Still deciding? See your own market first.
                        <small>{REPORT.label}</small>
                      </span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </nav>

          <div className="os-header-right">
            <Link href={REPORT.href} className="os-btn os-btn--sm os-btn--plain x-header-cta">
              <span className="os-header-cta-long">{REPORT.label}</span>
              <span className="os-header-cta-short">{REPORT.short}</span>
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
            <div className="os-mobile-group">
              <span>Blog</span>
              {BLOG_MENU.map((b) => <Link key={b.href} href={b.href}>{b.title}</Link>)}
              <Link href="/resources">All articles</Link>
            </div>
            <div className="os-mobile-group">
              <span>FAQ</span>
              {FAQ_GROUPS.map((g) => <Link key={g.id} href={`/faq#${g.id}`}>{g.title}</Link>)}
            </div>
            <div className="os-mobile-group">
              <Link href="/enterprise">{BRAND} Enterprise</Link>
              <Link href="/why-simpl">Why {BRAND}</Link>
            </div>
            <div className="os-mobile-cta">
              <Link href={REPORT.href} className="os-btn">
                {REPORT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
