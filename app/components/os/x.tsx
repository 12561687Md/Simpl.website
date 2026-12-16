import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Btn, TextLink } from "./ui";
import { CONSULT } from "../../lib/os/site";
import { IMG, type ImgKey } from "../../lib/os/images";

/**
 * The photographic building blocks of the 2026-12-01 rebuild. Server
 * components: none of these ship JavaScript.
 */

/** A framed photograph. Every image on the site goes through here so it always
 *  has a size, a real description and a crop that cannot leak out of its box. */
export function Photo({
  k,
  className = "",
  sizes = "(max-width: 900px) calc(100vw - 40px), 50vw",
  priority = false,
  grade = true,
  caption,
  offset = false,
}: {
  k: ImgKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  grade?: boolean;
  caption?: React.ReactNode;
  /** An accent block offset behind the photo (the template's split-photo frame). */
  offset?: boolean;
}) {
  const img = IMG[k];
  return (
    <figure className={`x-photo${grade ? " x-photo--grade" : ""}${offset ? " x-photo--offset" : ""} ${className}`}>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.w}
        height={img.h}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/** A full-bleed background photo (hero, closing band). Decorative-plus: the alt
 *  text still describes it, because it is a real photograph of real work. */
export function BgPhoto({ k, priority = false, sizes = "100vw" }: { k: ImgKey; priority?: boolean; sizes?: string }) {
  const img = IMG[k];
  return (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}

/** The consultation button plus one secondary button, with what happens next.
 *  (Round 3, 2026-12-07: the market report is no longer promoted.) */
export const SERVICES_LINK = { label: "View our services", href: "/growth" } as const;

export function ReportCtas({
  secondary = SERVICES_LINK,
  under = true,
}: {
  secondary?: { label: string; href: string } | null;
  under?: boolean;
}) {
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <div className="x-hero-ctas">
        <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
        {/* Both reference sites pair the accent button with an outlined twin. */}
        {secondary ? <Btn href={secondary.href} variant="ghost" arrow={false}>{secondary.label}</Btn> : null}
      </div>
      {under ? <p className="x-under">{CONSULT.under}</p> : null}
    </div>
  );
}

/** Visible breadcrumbs. They mirror the BreadcrumbList schema on each page. */
export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="x-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((it, i) => (
        <span key={it.path} style={{ display: "inline-flex", gap: 10, alignItems: "center" }}>
          <span aria-hidden="true">/</span>
          {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}
        </span>
      ))}
    </nav>
  );
}

/** The closing band: a photograph, one question, the consultation button. Raises
 *  the next question before it closes (open loop), then answers it with the button. */
export function CloseBand({
  title = "Which buildings in your territory have a reason to call you this month?",
  text = "On one 30 minute call our team shows you which buildings in your market are about to buy, and what we would take off your team first.",
  k = "closeOfficeNight",
}: {
  title?: string;
  text?: string;
  k?: ImgKey;
}) {
  return (
    <section className="x-close" aria-labelledby="x-close-h">
      <div className="x-close-media"><BgPhoto k={k} /></div>
      <div className="os-wrap">
        <div className="x-close-in os-reveal">
          <h2 id="x-close-h" className="os-h2">{title}</h2>
          <p className="x-lede">{text}</p>
          <ReportCtas under={false} />
        </div>
      </div>
    </section>
  );
}

/** An inline "read next" link row used at the end of sections. */
export function Next({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 28px", marginTop: 36 }}>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="os-textlink">
          {l.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

/**
 * A section heading in the template's form: an optional small label, the
 * heading with its key phrase in the accent, an optional outlined ghost word
 * behind it (decorative, hidden from screen readers), and one line under it.
 */
export function THead({
  id,
  title,
  lede,
  ghost,
  center = false,
  as = "h2",
}: {
  id?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  ghost?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <div className={`x-head os-reveal x-ghosted${center ? " x-head--center" : ""}`} style={ghost ? { paddingTop: "clamp(24px, 4.6vw, 66px)" } : undefined}>
      {ghost ? <span className="x-ghost" aria-hidden="true">{ghost}</span> : null}
      <H id={id} className={as === "h1" ? "os-h1" : "os-h2"}>{title}</H>
      {lede ? <p className="x-lede">{lede}</p> : null}
    </div>
  );
}

/** Numbered process boxes (both reference sites); the first box is accent-filled. */
export function Boxes({ items, cols = 4 }: { items: { title: string; text: string }[]; cols?: 3 | 4 | 5 }) {
  return (
    <ol className={`t-boxes${cols === 3 ? " t-boxes--3" : cols === 5 ? " t-boxes--5" : ""} os-reveal`}>
      {items.map((s, i) => (
        <li key={s.title} className="t-box">
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <span className="t-box-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
        </li>
      ))}
    </ol>
  );
}
