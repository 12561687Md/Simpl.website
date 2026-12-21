import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import LeadForm from "./os/LeadForm";
import BestSellers from "./os/BestSellers";
import { BRAND, FOOTER_COMPANY, INDUSTRIES, FOOTER_LEARN, FOOTER_OFFERS, LABEL, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF, navLabel } from "../lib/os/site";

/**
 * Site footer, 2026-12-01.
 *
 * `showLeadForm` (default true) renders the lead form above the footer (Matt,
 * 2026-12-07: a form before the footer on every page). Only /get-started and
 * /report turn it off, because they are forms already. `close` is kept so older
 * pages still compile; the form does not use it.
 *
 * Enterprise lives here and inside the offer pages, not in the header.
 */
export default function Footer({
  showLeadForm = true,
  bestExclude,
  close: _close,
}: {
  showLeadForm?: boolean;
  /** A best-seller page passes its own slug so the band shows the other two. */
  bestExclude?: string;
  sourcePage?: string;
  close?: { title?: string; text?: string };
}) {
  return (
    <>
      {showLeadForm && <BestSellers exclude={bestExclude} />}
      {showLeadForm && <LeadForm />}
      <footer className="os os-footer">
        <div className="os-wrap">
          <div className="os-footer-grid x-footer-grid">
            <div className="os-footer-brand">
              <Link href="/" aria-label={`${BRAND} home`} style={{ display: "inline-flex" }}>
                <SimplWordmark size={32} />
              </Link>
              <p>
                {LABEL} We find the buildings about to buy before your competitors do, and run the follow-through for you.
              </p>
              <div className="os-footer-contact">
                <a href={`mailto:${TEAM_EMAIL}`}><Mail size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_EMAIL}</a>
                <a href={TEAM_PHONE_HREF}><Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_PHONE_DISPLAY}</a>
                <span><MapPin size={16} strokeWidth={1.75} aria-hidden="true" /> <span>Serving companies across the US.</span></span>
              </div>
            </div>

            <div className="os-footer-col">
              <h2>What We Build</h2>
              <ul>{FOOTER_OFFERS.map((l) => <li key={l.href}><Link href={l.href}>{navLabel(l.label)}</Link></li>)}</ul>
            </div>

            <div className="os-footer-col">
              <h2>Industries</h2>
              <ul>{INDUSTRIES.map((l) => <li key={l.href}><Link href={l.href}>{navLabel(l.label)}</Link></li>)}</ul>
            </div>

            <div className="os-footer-col">
              <h2>Learn</h2>
              <ul>{FOOTER_LEARN.map((l) => <li key={l.href}><Link href={l.href}>{navLabel(l.label)}</Link></li>)}</ul>
            </div>

            <div className="os-footer-col">
              <h2>Company</h2>
              <ul>{FOOTER_COMPANY.map((l) => <li key={l.href}><Link href={l.href}>{navLabel(l.label)}</Link></li>)}</ul>
            </div>
          </div>

          <div className="os-footer-bar">
            <span>&copy; {new Date().getFullYear()} {BRAND}. All rights reserved. We never sell your information.</span>
            <nav aria-label="Legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
