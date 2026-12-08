import Link from "next/link";
import { ArrowRight, ArrowUpDown, Building2, Cable, CalendarDays, Fan, Flame, HeartHandshake, Mail, Network, Phone, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
import { NICHES } from "../../lib/os/niches";
import { CONSULT, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../../lib/os/site";

/**
 * Round 8 (2026-12-08), docs/research/SERVICE_PAGE_PLAYBOOK.md.
 *
 * Compare: the real alternatives a buyer weighs (April Dunford: start from
 * the competitive alternatives, "do nothing" included), laid out the way NN/g
 * recommends: 5 or fewer options as columns, attributes as rows, short cells,
 * and a stacked list on phones.
 *
 * TradeGrid: every trade as its own card with a link to its article
 * (Directive's vertical cards, Cognism's segment columns), so an owner finds
 * their trade at a glance.
 */

export type CompareCol = { name: string; ours?: boolean };
export type CompareRow = { label: string; cells: string[] };

export function Compare({ caption, cols, rows }: { caption: string; cols: CompareCol[]; rows: CompareRow[] }) {
  return (
    <div className="o-cmp-wrap">
      <table className="o-cmp">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td className="o-cmp-corner" aria-hidden="true" />
            {cols.map((c) => (
              <th key={c.name} scope="col" className={c.ours ? "o-cmp-ours" : undefined}>{c.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {r.cells.map((cell, i) => (
                <td key={cols[i].name} data-col={cols[i].name} className={cols[i].ours ? "o-cmp-ours" : undefined}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const NICHE_ICONS: Record<string, LucideIcon> = {
  "commercial building services": Building2,
  "elevator contractors": ArrowUpDown,
  "fire and life safety": Flame,
  "low-voltage integrators": Network,
  "structured cabling": Cable,
  "security and access control": ShieldCheck,
  "HVAC and mechanical": Fan,
  "concrete scanning and GPR": Radar,
  "senior living suppliers": HeartHandshake,
};

/** Each trade's own deep page: the article on the records that move its sales. */
const TRADE_LINK: Record<string, { href: string; label: string }> = {
  "elevator contractors": { href: "/resources/elevator-modernization-leads-from-public-records", label: "Elevator modernization leads" },
  "fire and life safety": { href: "/resources/fire-alarm-sprinkler-inspection-records-sales-signals", label: "Fire inspection records" },
  "low-voltage integrators": { href: "/resources/low-voltage-structured-cabling-leads-from-permits", label: "Low-voltage leads from permits" },
  "structured cabling": { href: "/resources/e-rate-form-470-leads-network-integrators", label: "E-Rate network requests" },
  "security and access control": { href: "/growth/buying-signals", label: "The buying signals we watch" },
  "HVAC and mechanical": { href: "/resources/capital-budgets-cip-leads-building-services", label: "Capital budgets as leads" },
  "concrete scanning and GPR": { href: "/resources/gpr-concrete-scanning-leads-permits-filed-plans", label: "GPR leads from filed plans" },
  "senior living suppliers": { href: "/resources/senior-living-supplier-sales-cms-care-compare", label: "Senior living supplier sales" },
};

export function TradeGrid() {
  const trades = NICHES.filter((n) => n.term !== "commercial building services");
  return (
    <ul className="o-trades">
      {trades.map((n) => {
        const Icon = NICHE_ICONS[n.term] ?? Building2;
        const link = TRADE_LINK[n.term];
        return (
          <li key={n.term} className="o-trade">
            <span className="o-trade-ic" aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
            <h3>{n.name}</h3>
            <p>{n.watch}</p>
            {link ? (
              <Link href={link.href} className="o-trade-go">
                {link.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Three ways to reach a person (NN/g: at least an email and a phone number,
 * and more than one channel). Playbook C4.
 */
export function ContactOptions({ compact = false }: { compact?: boolean }) {
  const items = [
    { Icon: Mail, title: "Email our team", line: TEAM_EMAIL, href: `mailto:${TEAM_EMAIL}` },
    { Icon: Phone, title: "Call us", line: TEAM_PHONE_DISPLAY, href: TEAM_PHONE_HREF },
    { Icon: CalendarDays, title: CONSULT.label, line: CONSULT.under, href: CONSULT.href },
  ];
  return (
    <ul className={`o-contact${compact ? " o-contact--compact" : ""}`}>
      {items.map(({ Icon, title, line, href }) => (
        <li key={title}>
          <a href={href} className="o-contact-a">
            <span className="o-trade-ic" aria-hidden="true"><Icon size={18} strokeWidth={1.75} /></span>
            <span className="o-contact-t">{title}</span>
            <span className="o-contact-l">{line}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
