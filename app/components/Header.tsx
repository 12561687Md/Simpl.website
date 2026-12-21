"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { IMG } from "../lib/os/images";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Map, Radar, PhoneCall, RefreshCcw, TrendingUp, Sunrise, ClipboardList, Headset, CalendarClock, Building2, ArrowUpDown, type LucideIcon } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import { BRAND, CATEGORY, CONSULT, INDUSTRIES, NAV_LINKS, OFFERS, navLabel } from "../lib/os/site";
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
  { offer: OFFERS.growth, photo: "svcGrowth", items: modulesFor("growth").map((m) => ({ href: moduleHref(m), label: navLabel(m.name) })) },
  { offer: OFFERS.operations, photo: "svcOperations", items: modulesFor("operations").map((m) => ({ href: moduleHref(m), label: navLabel(m.name) })) },
  { offer: OFFERS.enterprise, photo: "svcEnterprise", items: INDUSTRIES.map((i) => ({ href: i.href, label: navLabel(i.short) })), heading: "Industries" },
] as const;

/** Resources menu (Matt 12-18, after owner.com): the learning pages in one tab. */
const RESOURCES = [
  { href: "/how-it-works", label: "How Simpl Works", text: "The four steps, from your market to signed work." },
  { href: "/success-stories", label: "Success Stories", text: "What we built and run for real clients." },
  { href: "/blog", label: "Blog", text: "Plain answers on finding and winning work." },
] as const;

/* Services menu, Owner-style (Matt 12-18): grey group headings, an icon on
   every link, and two real success stories as photo cards on the right. */
const ICONS: Record<string, LucideIcon> = {
  "market-intelligence": Map, "buying-signals": Radar, "call-lists": PhoneCall, "crm-follow-up": RefreshCcw,
  "account-expansion": TrendingUp, "morning-briefs": Sunrise, "field-reports": ClipboardList,
  "support-line": Headset, "renewal-calendars": CalendarClock,
};
const MENU_GROUPS = [
  { offer: OFFERS.growth, items: modulesFor("growth").map((m) => ({ href: moduleHref(m), label: navLabel(m.name), Icon: ICONS[m.slug] || Map })) },
  { offer: OFFERS.operations, items: modulesFor("operations").map((m) => ({ href: moduleHref(m), label: navLabel(m.name), Icon: ICONS[m.slug] || Map })) },
  { offer: OFFERS.enterprise, items: [{ href: OFFERS.enterprise.href, label: `${OFFERS.enterprise.name} overview`, Icon: Building2 }, ...INDUSTRIES.map((i) => ({ href: i.href, label: navLabel(i.short), Icon: ArrowUpDown }))] },
];
const MENU_STORIES = [
  { href: "/success-stories/noovis", k: "workSixState", title: "How a Maryland network integrator works a six-state market from one portal" },
  { href: "/success-stories/support-line", k: "opsAfterHours", title: "How a 24/7 support line went live in about two hours" },
] as const;

const LINKS = [
  { href: "/faq", label: "FAQ" },
  { href: NAV_LINKS.about.href, label: "Our Story" },
] as const;

/** The phone menu (Matt 12-16): same shape as the desktop bar. Services opens to the three
 *  offers with their pages under each; then Stories, Blog, About; Log in last. Resources
 *  (FAQ) waits in the footer until there is more content to give it its own tab. */
const MOBILE_LINKS = [...LINKS];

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
  const [open, setOpen] = React.useState(false);
  const [solid, setSolid] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [svc, setSvc] = React.useState(false);
  const [msvc, setMsvc] = React.useState(false);
  const [res, setRes] = React.useState(false);
  const [mres, setMres] = React.useState(false);
  const resRef = React.useRef<HTMLDivElement>(null);
  // Phone sticky CTA waits until a quarter of the way down, so it never doubles the hero's own button.
  const [deep, setDeep] = React.useState(false);
  const svcRef = React.useRef<HTMLDivElement>(null);

  // Close the phone menu when the page changes (adjusted during render, the
  // React-recommended way, instead of an effect).
  const [path, setPath] = React.useState(pathname);
  if (path !== pathname) { setPath(pathname); setOpen(false); setSvc(false); setMsvc(false); setRes(false); setMres(false); }

  // Services menu: Escape or a click outside closes it.
  React.useEffect(() => {
    if (!svc) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSvc(false); };
    const onDown = (e: PointerEvent) => { if (!svcRef.current?.contains(e.target as Node)) setSvc(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [svc]);

  // Resources menu: same rules.
  React.useEffect(() => {
    if (!res) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setRes(false); };
    const onDown = (e: PointerEvent) => { if (!resRef.current?.contains(e.target as Node)) setRes(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [res]);

  // Solid after 24px; hide while scrolling down past the first screen.
  React.useEffect(() => {
    let last = window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      setDeep(room > 0 && y > room * 0.25);
      if (!reduce) {
        if (y > last + 6 && y > 320) setHidden(true);
        else if (y < last - 6 || y < 320) setHidden(false);
      }
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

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
              <div className="k-dd-panel k-dd-panel--mega" id="k-services">
                <div className="k-mega-groups">
                  {MENU_GROUPS.map((g) => (
                    <div key={g.offer.href} className="k-mega-group">
                      <Link href={g.offer.href} className="k-mega-h" aria-current={current(g.offer.href)}>{g.offer.name}</Link>
                      <ul>
                        {g.items.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} aria-current={current(it.href)}>
                              <it.Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                              <span>{it.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="k-mega-stories">
                  {MENU_STORIES.map((st) => (
                    <Link key={st.href} href={st.href} className="k-mega-story">
                      <Image src={IMG[st.k].src} alt="" width={IMG[st.k].w} height={IMG[st.k].h} sizes="260px" />
                      <strong>{st.title}</strong>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div
              ref={resRef}
              className={`k-dd${res ? " is-open" : ""}`}
              onMouseEnter={() => setRes(true)}
              onMouseLeave={() => setRes(false)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setRes(false); }}
            >
              <button
                type="button"
                className="k-link k-dd-btn"
                aria-expanded={res}
                aria-controls="k-resources"
                onClick={() => setRes((v) => !v)}
              >
                <Roll>Resources</Roll>
                <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
              </button>
              <div className="k-dd-panel k-dd-panel--list" id="k-resources">
                <ul className="k-dd-list">
                  {RESOURCES.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} aria-current={current(r.href)}>
                        <strong>{r.label}</strong>
                        <span>{r.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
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

      <div
            className={`k-mobile${open ? " is-open" : ""}`}
            id="k-mobile-menu"
          >
            <nav aria-label="Main, mobile">
              <ul>
                <li style={{ "--k-mi": 0 } as React.CSSProperties}>
                  <button
                    type="button"
                    className="k-m-acc"
                    aria-expanded={msvc}
                    aria-controls="k-m-services"
                    onClick={() => setMsvc((v) => !v)}
                  >
                    Services
                    <ChevronDown size={26} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <div className={`k-m-panel${msvc ? " is-open" : ""}`} id="k-m-services">
                    <div className="k-m-panel-in">
                      {SERVICE_COLS.map((c) => (
                        <div key={c.offer.href} className="k-m-group">
                          <Link href={c.offer.href} className="k-m-offer" aria-current={current(c.offer.href)}>
                            {c.offer.name}
                            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                          </Link>
                          {"heading" in c ? <p className="k-m-h">{c.heading}</p> : null}
                          <ul>
                            {c.items.map((it) => (
                              <li key={it.href}><Link href={it.href} aria-current={current(it.href)}>{it.label}</Link></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
                <li style={{ "--k-mi": 1 } as React.CSSProperties}>
                  <button
                    type="button"
                    className="k-m-acc"
                    aria-expanded={mres}
                    aria-controls="k-m-resources"
                    onClick={() => setMres((v) => !v)}
                  >
                    Resources
                    <ChevronDown size={26} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <div className={`k-m-panel${mres ? " is-open" : ""}`} id="k-m-resources">
                    <div className="k-m-panel-in">
                      <div className="k-m-group">
                        <ul>
                          {RESOURCES.map((r) => (
                            <li key={r.href}><Link href={r.href} aria-current={current(r.href)}>{r.label}</Link></li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                {MOBILE_LINKS.map((l, i) => (
                  <li key={l.href} style={{ "--k-mi": i + 2 } as React.CSSProperties}>
                    <Link href={l.href} aria-current={current(l.href)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              <Link href={NAV_LINKS.login.href} className="k-m-login" aria-current={current(NAV_LINKS.login.href)}>
                {NAV_LINKS.login.label}
              </Link>
              <Link href={CONSULT.href} className="os-btn k-mobile-cta">
                {CONSULT.label}
                <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
              </Link>
            </nav>
          </div>

      {/* Phones (Matt 12-16): the CTA leaves the header and sits as a bar fixed to the bottom of the
          screen. Hidden on the page it leads to and while the menu is open (the menu has its own). */}
      {!pathname.startsWith("/get-started") ? (
        <div className={`k-sticky${open || !deep ? " is-hidden" : ""}`}>
          <Link href={CONSULT.href} className="os-btn k-sticky-btn">
            {CONSULT.label}
            <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
          </Link>
        </div>
      ) : null}
    </>
  );
}
