import Link from "next/link";
import { Plus } from "lucide-react";
import { Btn, Shell, Tag, TextLink } from "./ui";
import { FAQS, type Faq } from "../../lib/os/faq";
import { SYSTEMS } from "../../lib/os/systems";
import type { Story } from "../../lib/os/stories";
import { BRAND, CTA } from "../../lib/os/site";

/**
 * Sections that appear on more than one page. Server components, no JavaScript.
 */

/* ── One record, four opportunities ──────────────────────────────────── */

const FAN = [
  { stage: "At permit", who: "Concrete scanning", what: "A scan job before the first core is drilled or the first anchor is set." },
  { stage: "At structure", who: "Elevator", what: "The install bid, and the service contract that follows it." },
  { stage: "At fit-out", who: "Network and low voltage", what: "Cabling, Wi-Fi and access control for every floor." },
  { stage: "Before opening", who: "Life safety", what: "The platform that runs inside the building once residents move in." },
];

export function OneRecordFour() {
  return (
    <div className="os-fan">
      <div className="os-fan-record os-reveal">
        <Shell label="Sample screen: one public record">
          <div className="os-panel-bar">
            <strong>One public record</strong>
            <Tag>Illustration</Tag>
          </div>
          <div className="os-panel-pad">
            <dl className="os-kv">
              <dt>Filed</dt><dd>Plans for a new senior living community</dd>
              <dt>Size</dt><dd>140 units</dd>
              <dt>Read by {BRAND}</dt><dd>Once</dd>
            </dl>
          </div>
        </Shell>
      </div>
      <div className="os-fan-stem" aria-hidden="true" />
      <div className="os-fan-bar" aria-hidden="true" />
      <ul className="os-fan-grid">
        {FAN.map((f, i) => (
          <li key={f.who} className="os-fan-card" style={{ "--i": i } as React.CSSProperties}>
            <span className="os-fan-stage">{f.stage}</span>
            <h3 className="os-h4">{f.who}</h3>
            <p>{f.what}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── How it works, short ─────────────────────────────────────────────── */

const SHORT_STEPS = [
  { name: "Audit", text: "Six questions online, fifteen on a call. We find where the deals and the hours are." },
  { name: "Build", text: "We build your system around the tools you already use. Your team does not switch software." },
  { name: "Launch", text: "Your people sign in with an emailed code and get a short tour." },
  { name: "Every week", text: "Something gets better, and we tell you what." },
];

export function ShortSteps() {
  return (
    <ol className="os-steps os-reveal">
      {SHORT_STEPS.map((s) => (
        <li key={s.name}>
          <h3 className="os-h3">{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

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

/* ── Sample story card ───────────────────────────────────────────────── */

export function StoryCard({ story, who }: { story: Story; who: string }) {
  return (
    <Link href={`/success-stories#${story.id}`} className="os-story">
      <span><Tag tone="warn">Sample scope, illustrative numbers</Tag></span>
      <span className="os-story-who">{who}</span>
      <h3 className="os-story-result">{story.cardLine}</h3>
      <span className="os-story-assume">{story.offer}. {story.cardAssumption}</span>
    </Link>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */

export function FaqList({ items = FAQS }: { items?: Faq[] }) {
  return (
    <div className="os-faq os-reveal">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span>{f.q}</span>
            <Plus size={24} strokeWidth={1.5} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ── Why owners pick Simpl ───────────────────────────────────────────── */

export function Statements({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="os-statements os-reveal">
      {items.map((s) => (
        <li key={s.title}>
          <h3 className="os-h3">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── Page-level closing line for offer pages ─────────────────────────── */

export function OfferClose({ label, href, sample = true }: { label: string; href: string; sample?: boolean }) {
  return (
    <div className="os-cta-row">
      <Btn href={href}>{label}</Btn>
      {sample && href !== CTA.secondary.href ? <TextLink href={CTA.secondary.href}>{CTA.secondary.label}</TextLink> : null}
      {href === CTA.secondary.href ? <TextLink href={CTA.primary.href}>{CTA.primary.label}</TextLink> : null}
    </div>
  );
}
