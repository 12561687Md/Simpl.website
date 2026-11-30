import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BuildYourSystem from "../components/os/BuildYourSystem";
import { PortalPanel } from "../components/os/Panels";
import { OneRecordFour, Statements } from "../components/os/Sections";
import { Btn, Head, JsonLd, Tag, TextLink } from "../components/os/ui";
import { BRAND, CATEGORY, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd } from "../lib/os/site";

const DESCRIPTION = "Growth and Operations together, under your brand, for every branch and every team.";

export const metadata: Metadata = {
  title: `${OFFERS.enterprise.name}: one system for the whole company`,
  description: `${OFFERS.enterprise.promise} ${DESCRIPTION}`,
  openGraph: { images: OG_IMAGE, title: `${OFFERS.enterprise.name}: one system for the whole company`, description: DESCRIPTION, url: `${SITE_URL}/enterprise` },
  alternates: { canonical: `${SITE_URL}/enterprise` },
};

const DIFFERENT = [
  { title: "Your name on it.", text: `A private portal in your colors, with "Powered by ${BRAND}" underneath.` },
  { title: "Every branch.", text: "One view for the owner, and a view for each office." },
  { title: "More of your systems connected.", text: "Your CRM, your field-service tool, your ticketing and your phones, working from the same record." },
  { title: "A monthly review.", text: "The numbers on one page: accounts worked, conversations, hours returned." },
];

export default function EnterprisePage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[serviceLd(OFFERS.enterprise, DESCRIPTION), breadcrumb([{ name: OFFERS.enterprise.name, path: "/enterprise" }])]} />

        <section className="os-pagehero">
          <div className="os-wrap os-pagehero-grid">
            <div className="os-pagehero-copy">
              <p className="os-cat">{OFFERS.enterprise.name}, {CATEGORY}</p>
              <h1 className="os-h1">{OFFERS.enterprise.promise}</h1>
              <p className="os-lead">{DESCRIPTION}</p>
              <div className="os-cta-row">
                <Btn href={CTA.enterprise.href}>{CTA.enterprise.label}</Btn>
                <TextLink href={CTA.secondary.href}>{CTA.secondary.label}</TextLink>
              </div>
            </div>
            <PortalPanel />
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="What's different." />
            <Statements items={DIFFERENT} />
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <div className="os-head os-reveal">
              <span><Tag>Built with you</Tag></span>
              <h2 className="os-h2">The partner network.</h2>
              <p className="os-lead">
                When a public record is a fit for a company you trust, send it across with one click. When it is a fit for you, receive it. Nothing private is shared.
              </p>
            </div>
            <OneRecordFour />
            <p className="os-fine os-reveal" style={{ marginTop: 32, maxWidth: "66ch" }}>
              The network is opt-in and is switched on company by company. Each company&apos;s own accounts, notes and lists stay private. Only public records and referrals a company approves are shared.
            </p>
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="Who it is for.">
              Companies with several offices or brands, a sales team and a service desk. If that is not you yet, start with Growth or Operations and grow into it.
            </Head>
            <BuildYourSystem />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
