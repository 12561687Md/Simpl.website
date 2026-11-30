import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { SimplWordmark } from "@/components/ui/simpl-brand";
import PreFooterCTA from "./PreFooterCTA";
import { BRAND, CATEGORY, CATEGORY_LINE, FOOTER_COMPANY, FOOTER_OFFERS, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF } from "../lib/os/site";

/**
 * Site footer, rebuilt 2026-11-30.
 *
 * `showLeadForm` (default true) renders the closing band above the footer: one
 * headline and the audit button. The prop keeps its old name because every
 * older page already passes it; the band replaced the contact form that used to
 * sit here ("Fix my business"). The form itself now lives on /book.
 *
 * Pages that are themselves the audit, the demo or a form pass false, so the
 * page never asks for the same thing twice.
 */
export default function Footer({ showLeadForm = true }: { showLeadForm?: boolean; sourcePage?: string }) {
  return (
    <>
      {showLeadForm && <PreFooterCTA />}
      <footer className="os os-footer">
        <div className="os-wrap">
          <div className="os-footer-grid">
            <div className="os-footer-brand">
              <Link href="/" aria-label={`${BRAND} home`} style={{ display: "inline-flex" }}>
                <SimplWordmark size={32} />
              </Link>
              <span className="os-cat">{CATEGORY}</span>
              <p>
                {CATEGORY_LINE}. Built and run for you: it finds the accounts with a reason to buy now, and it takes the reports, calls and follow-ups off your team.
              </p>
              <div className="os-footer-contact">
                <a href={`mailto:${TEAM_EMAIL}`}><Mail size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_EMAIL}</a>
                <a href={TEAM_PHONE_HREF}><Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {TEAM_PHONE_DISPLAY}</a>
                <span><MapPin size={16} strokeWidth={1.75} aria-hidden="true" /> <address style={{ fontStyle: "normal" }}>Raleigh, NC. Serving the US.</address></span>
              </div>
            </div>

            <div className="os-footer-col">
              <h2>What we build</h2>
              <ul>
                {FOOTER_OFFERS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>

            <div className="os-footer-col">
              <h2>Company</h2>
              <ul>
                {FOOTER_COMPANY.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>
          </div>

          <div className="os-footer-bar">
            <span>&copy; {new Date().getFullYear()} {BRAND}. All rights reserved.</span>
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
