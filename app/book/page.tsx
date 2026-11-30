import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LeadForm from "../components/os/LeadForm";
import { JsonLd, TextLink } from "../components/os/ui";
import { BRAND, CATEGORY, CTA, SITE_URL, TEAM_EMAIL, TEAM_PHONE_DISPLAY, TEAM_PHONE_HREF, breadcrumb } from "../lib/os/site";

const DESCRIPTION = "Talk to the Simpl team. Tell us what your company does and what you want fixed first, and we reply by the next business day.";

export const metadata: Metadata = {
  title: "Book a call",
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `Book a call with ${BRAND}`, description: DESCRIPTION, url: `${SITE_URL}/book` },
  alternates: { canonical: `${SITE_URL}/book` },
};

export default function BookPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            breadcrumb([{ name: "Book a call", path: "/book" }]),
            { "@context": "https://schema.org", "@type": "ContactPage", name: `Book a call with ${BRAND}`, url: `${SITE_URL}/book`, description: DESCRIPTION },
          ]}
        />

        <section className="os-pagehero">
          <div className="os-wrap os-pagehero-grid" style={{ alignItems: "start" }}>
            <div className="os-pagehero-copy">
              <p className="os-cat">{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1">Tell us what you want fixed first.</h1>
              <p className="os-lead">
                A real person reads every message and replies by the next business day. The first call is the audit: the same fifteen questions we ask every company, and a one-page build plan at the end.
              </p>
              <div className="os-footer-contact" style={{ marginTop: 6 }}>
                <a href={`mailto:${TEAM_EMAIL}`} style={{ color: "var(--fg)", fontSize: 18 }}><Mail size={18} strokeWidth={1.75} aria-hidden="true" /> {TEAM_EMAIL}</a>
                <a href={TEAM_PHONE_HREF} style={{ color: "var(--fg)", fontSize: 18 }}><Phone size={18} strokeWidth={1.75} aria-hidden="true" /> {TEAM_PHONE_DISPLAY}</a>
              </div>
              <TextLink href={CTA.primary.href}>Or answer six questions first</TextLink>
            </div>

            <div className="os-shell">
              <div className="os-panel">
                <div className="os-panel-pad" style={{ padding: "clamp(20px, 3vw, 32px)" }}>
                  <LeadForm
                    sourcePage="/book"
                    service="Book a call"
                    submitLabel="Start the conversation"
                    messageLabel="What does your company do, and what should we fix first?"
                    messagePlaceholder="For example: elevator service in Maryland, 4 reps. They work from old lists."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
