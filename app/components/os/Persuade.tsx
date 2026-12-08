import Link from "next/link";
import { ArrowRight, ArrowUpDown, Building2, Cable, CalendarDays, Check, Database, Fan, Megaphone, Target, UserPlus, Flame, HeartHandshake, Mail, Network, Phone, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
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
 * TradeGrid: every trade as one compact row (name, what we watch, a link to
 * its article), so an owner finds their trade at a glance without a long
 * scroll on a phone (Matt, 12-08; Directive's vertical links).
 */

type CmpCol = { name: string; sub: string; Icon: LucideIcon; ours?: boolean };
type CmpRow = { label: string; cells: [string, string, string, string] };
type CmpGroup = { title: string; rows: CmpRow[] };

/**
 * The one comparison table (Matt, 12-08: merge the Growth and Operations
 * tables into one). Columns are what owners and sales leads really weigh us
 * against; rows are grouped so the sales half and the office half read apart.
 * Cells stay short and parallel (NN/g comparison-tables, playbook C3).
 */
const CMP_COLS: CmpCol[] = [
  { name: "Hiring", sub: "An SDR or office help", Icon: UserPlus },
  { name: "Software", sub: "A data tool or one more app", Icon: Database },
  { name: "An agency", sub: "Marketing or lead generation", Icon: Megaphone },
  { name: "Simpl", sub: "Growth and Operations", Icon: Target, ours: true },
];

const CMP_GROUPS: CmpGroup[] = [
  {
    title: "Finding buyers",
    rows: [
      { label: "Where the accounts come from", cells: ["Whatever list the rep can build or buy", "A national database across every industry", "The agency's own research", "The public records for your trade and your state"] },
      { label: "The reason to call", cells: ["Researched one account at a time", "Contact details and broad intent signals", "Campaign messaging", "A dated reason and the record behind it, on every row"] },
    ],
  },
  {
    title: "Running the office",
    rows: [
      { label: "Who does the repeat work", cells: ["A new hire, by hand", "Your team, inside one more tool", "Usually outside an agency's scope", "A system we build inside the tools you already use"] },
      { label: "Before a customer sees it", cells: ["Depends on the person", "Whatever the settings send", "Depends on the agency", "A person on your team approves every draft"] },
    ],
  },
  {
    title: "Working together",
    rows: [
      { label: "Knows your trade", cells: ["Learns it on the job", "Built for every industry", "Varies by agency", "Built only for companies that sell to and service buildings"] },
      { label: "Who keeps it current", cells: ["The person, between other work", "Your team, through exports and cleanup", "The agency, on its schedule", "Our team, re-reading each source on a schedule"] },
      { label: "Gets better over time", cells: ["As the person learns, until they leave", "When the vendor ships updates", "Depends on the contract", "A release every week, with plain notes"] },
      { label: "What you manage", cells: ["Hiring, training and turnover", "Seats, setup and cleanup", "Briefs, meetings and reports", "A weekly release and a monthly review"] },
      { label: "Terms", cells: ["Salary and benefits", "Set by the vendor", "Set by the agency", "Three months, then month to month"] },
    ],
  },
];

export const COMPARE_CAPTION = "Simpl compared with hiring an SDR or office help, buying software, and hiring an agency";

export function Compare() {
  return (
    <div className="o-cmp-wrap">
      <table className="o-cmp">
        <caption className="sr-only">{COMPARE_CAPTION}</caption>
        <thead>
          <tr>
            <td className="o-cmp-corner" aria-hidden="true" />
            {CMP_COLS.map((c) => (
              <th key={c.name} scope="col" className={c.ours ? "o-cmp-ours" : undefined}>
                <span className="o-cmp-hic" aria-hidden="true"><c.Icon size={16} strokeWidth={1.9} /></span>
                <span className="o-cmp-hname">{c.name}</span>
                <span className="o-cmp-hsub">{c.sub}</span>
              </th>
            ))}
          </tr>
        </thead>
        {CMP_GROUPS.map((g) => (
          <tbody key={g.title}>
            <tr className="o-cmp-group">
              <th colSpan={CMP_COLS.length} scope="colgroup">{g.title}</th>
              <td className="o-cmp-ours" aria-hidden="true" />
            </tr>
            {g.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {r.cells.map((cell, i) => {
                  const c = CMP_COLS[i];
                  return (
                    <td key={c.name} data-col={c.name} className={c.ours ? "o-cmp-ours" : undefined}>
                      {c.ours ? <Check className="o-cmp-check" size={16} strokeWidth={2.4} aria-hidden="true" /> : null}
                      <span>{cell}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        ))}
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
        const body = (
          <>
            <span className="o-trade-ic" aria-hidden="true"><Icon size={18} strokeWidth={1.75} /></span>
            <span className="o-trade-txt">
              <span className="o-trade-name">{n.name}</span>
              <span className="o-trade-watch">{n.watch}</span>
            </span>
            {link ? (
              <span className="o-trade-go">
                <span className="o-trade-golabel">{link.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            ) : null}
          </>
        );
        return (
          <li key={n.term}>
            {link ? <Link href={link.href} className="o-trade">{body}</Link> : <div className="o-trade">{body}</div>}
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
