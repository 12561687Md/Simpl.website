import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CTA, jsonLd } from "../../lib/os/site";

/**
 * The small shared pieces of the rebuilt site. All of these are server
 * components: nothing here ships JavaScript.
 */

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  /** The nested arrow circle. Off for the compact header button. */
  arrow?: boolean;
  className?: string;
};

export function Btn({ href, children, variant = "primary", size = "md", arrow = true, className = "" }: BtnProps) {
  const cls = [
    "os-btn",
    variant === "ghost" ? "os-btn--ghost" : "",
    size === "sm" ? "os-btn--sm" : "",
    arrow ? "" : "os-btn--plain",
    className,
  ].filter(Boolean).join(" ");
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow && (
        <span className="os-btn-arrow" aria-hidden="true">
          <ArrowRight size={size === "sm" ? 16 : 18} strokeWidth={1.75} />
        </span>
      )}
    </Link>
  );
}

export function TextLink({ href, children, external = false }: { href: string; children: React.ReactNode; external?: boolean }) {
  if (external) {
    return (
      <a href={href} className="os-textlink" target="_blank" rel="noopener noreferrer">
        {children} <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={href} className="os-textlink">
      {children} <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </Link>
  );
}

/** The standard pair: the audit as the one button, the live sample as a text link. */
export function CtaPair({ primaryLabel, primaryHref }: { primaryLabel?: string; primaryHref?: string }) {
  return (
    <div className="os-cta-row">
      <Btn href={primaryHref || CTA.primary.href}>{primaryLabel || CTA.primary.label}</Btn>
      <TextLink href={CTA.secondary.href}>{CTA.secondary.label}</TextLink>
    </div>
  );
}

/** A coded screen: an outer machined shell around the panel itself. */
export function Shell({ children, className = "", label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <div className={`os-shell ${className}`} role={label ? "group" : undefined} aria-label={label}>
      <div className="os-panel">{children}</div>
    </div>
  );
}

export function Tag({ children, tone }: { children: React.ReactNode; tone?: "accent" | "warn" | "ok" }) {
  return <span className={`os-tag${tone ? ` os-tag--${tone}` : ""}`}>{children}</span>;
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}

/** Section heading block: a headline and, when it earns it, one line under it. */
export function Head({ title, children, as = "h2" }: { title: React.ReactNode; children?: React.ReactNode; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="os-head os-reveal">
      <H className={as === "h1" ? "os-h1" : "os-h2"}>{title}</H>
      {children ? <p className="os-lead">{children}</p> : null}
    </div>
  );
}
