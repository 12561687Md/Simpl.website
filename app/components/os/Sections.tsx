import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQS, type Faq } from "../../lib/os/faq";
import { SYSTEMS } from "../../lib/os/systems";

/**
 * Sections that appear on more than one page. Server components, no JavaScript.
 *
 * 2026-12-01: the coded "one public record" panel and the sample story card
 * are gone (Matt: no more fake boxes). What stays here is real content: the
 * systems table and the FAQ list.
 */

/* ── Works with what you already run ─────────────────────────────────── */

export function SystemsTable() {
  return (
    <div className="os-systems os-reveal" role="table" aria-label="Systems Simpl connects to">
      <div className="os-systems-head" role="row">
        <div role="columnheader">What</div>
        <div role="columnheader">Connected today</div>
        <div role="columnheader">Built during setup</div>
      </div>
      {SYSTEMS.map((s) => (
        <div className="os-systems-row" role="row" key={s.group}>
          <div role="rowheader">{s.group}</div>
          <div role="cell"><span className="os-systems-k">Connected today</span>{s.today}</div>
          <div role="cell"><span className="os-systems-k">Built during setup</span>{s.setup || "Nothing to build."}</div>
        </div>
      ))}
    </div>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */

/** The answers render in the page's HTML whether or not a row is open, so
 *  search engines and answer engines read every one. */
export function FaqList({ items = FAQS, headingLevel = "h3" }: { items?: Faq[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="os-faq os-reveal">
      {items.map((f) => (
        <details key={f.id} id={f.id}>
          <summary>
            <H style={{ font: "inherit", margin: 0 }}>{f.q}</H>
            <Plus size={24} strokeWidth={1.5} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
          {f.links?.length ? (
            <div className="x-faq-links">
              {f.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            </div>
          ) : null}
        </details>
      ))}
    </div>
  );
}

/* ── Two-column statements ───────────────────────────────────────────── */

export function Pairs({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="x-pairs os-reveal">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
