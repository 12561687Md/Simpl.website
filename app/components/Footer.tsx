import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import PreFooterCTA from "./PreFooterCTA";
import { BRAND, FOOTER_COMPANY, FOOTER_LEARN, FOOTER_OFFERS, POSITIONING, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../lib/os/site";

/**
 * Site footer, 2026-12-01.
 *
 * `showLeadForm` (default true) renders the photographic closing band above the
 * footer. The prop keeps its old name because every older page already passes
 * it. `close` lets a page ask its own closing question.
 *
 * Enterprise lives here and inside the offer pages, not in the header.
 */
export default function Footer({
  showLeadForm = true,
  close,
}: {
  showLeadForm?: boolean;
  sourcePage?: string;
  close?: { title?: string; text?: string };
}) {
  return (
    <>
      {showLeadForm && <PreFooterCTA title={close?.title} text={close?.text} />}
      <footer className="os os-footer">
        <div className="os-wrap">
          <div className="os-footer-grid x-footer-grid">
            <div className="os-footer-brand">
              <Link href="/" aria-label={`${BRAND} home`} style={{ display: "inline-flex" }}>
                <SimplWordmark size={32} />
              </Link>
              <p>
                {POSITIONING}. We find the buildings with a dated reason to buy from you, and take the reports, calls and follow-ups off your team.
              </p>
              <div className="os-footer-contact">
                <a href={`mailto:${TEAM_EMAIL}`}><Mail size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_EMAIL}</a>
                <a href={TEAM_PHONE_HREF}><Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_PHONE_DISPLAY}</a>
                <span><MapPin size={16} strokeWidth={1.75} aria-hidden="true" /> <address style={{ fontStyle: "normal" }}>Raleigh, NC. Serving the US.</address></span>
              </div>
            </div>

            <div className="os-footer-col">
              <h2>What we build</h2>
              <ul>{FOOTER_OFFERS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>

            <div className="os-footer-col">
              <h2>Learn</h2>
              <ul>{FOOTER_LEARN.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>

            <div className="os-footer-col">
              <h2>Company</h2>
              <ul>{FOOTER_COMPANY.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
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
