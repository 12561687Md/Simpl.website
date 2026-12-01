import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Btn, TextLink } from "./ui";
import { CTA, REPORT } from "../../lib/os/site";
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
  sizes = "(max-width: 900px) 100vw, 50vw",
  priority = false,
  grade = true,
  caption,
}: {
  k: ImgKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  grade?: boolean;
  caption?: React.ReactNode;
}) {
  const img = IMG[k];
  return (
    <figure className={`x-photo${grade ? " x-photo--grade" : ""} ${className}`} style={{ margin: 0 }}>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.w}
        height={img.h}
        sizes={sizes}
        priority={priority}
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
      loading={priority ? undefined : "lazy"}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}

/** The report button plus one secondary text link, with what happens next. */
export function ReportCtas({
  secondary = CTA.howItWorks,
  under = true,
}: {
  secondary?: { label: string; href: string } | null;
  under?: boolean;
}) {
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <div className="x-hero-ctas">
        <Btn href={REPORT.href}>{REPORT.label}</Btn>
        {secondary ? <TextLink href={secondary.href}>{secondary.label}</TextLink> : null}
      </div>
      {under ? <p className="x-under">{REPORT.under}</p> : null}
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

/** The closing band: a photograph, one question, the report button. Raises the
 *  next question before it closes (open loop), then answers it with the button. */
export function CloseBand({
  title = "Which buildings in your territory have a reason to call you this month?",
  text = "Your market report answers that with names, dates and the record behind each one. Ask for it now; a person sends the link by the next business day.",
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
          <ReportCtas secondary={CTA.audit} under={false} />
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
