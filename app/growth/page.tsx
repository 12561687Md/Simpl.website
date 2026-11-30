import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CallList from "../components/os/CallList";
import { ContactPanel, CrmPanel, InspectionStats, PortfolioPanel } from "../components/os/Panels";
import { Btn, Head, JsonLd, Tag, TextLink } from "../components/os/ui";
import { BRAND, CATEGORY, CTA, OFFERS, SITE_URL, breadcrumb, serviceLd } from "../lib/os/site";
import { INSPECTION_FACTS, PUBLIC_RECORDS, RECORDS_CHECKED } from "../lib/os/records";

const DESCRIPTION =
  "A private dashboard for your sales team. Every night it reads the public record for your trade and your territory. Every morning it shows who to call, why now, and who to ask for.";

export const metadata: Metadata = {
  title: `${OFFERS.growth.name}: generate and capture more revenue`,
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: `${OFFERS.growth.name}: generate and capture more revenue`, description: DESCRIPTION, url: `${SITE_URL}/growth` },
  alternates: { canonical: `${SITE_URL}/growth` },
};

const ROWS = ["montgomery-cip", "james-senate", "ub-campus"].map((id) => PUBLIC_RECORDS.find((r) => r.id === id)!);

const SEES = [
  { title: "A call list, not a database.", text: "A short list each morning, ranked by how ready the account is to buy." },
  { title: "The reason, with the record.", text: "\"Failed inspection in July.\" \"New owner in March.\" \"Contract ends in 120 days.\" Each one opens the source." },
  { title: "Who to ask for.", text: "A person only shows when two sources agree. Otherwise we show the company and say so." },
  { title: "The whole portfolio.", text: "Win one building and see every other building that owner or manager runs." },
  { title: "It lands in your CRM.", text: "Accounts, reasons and notes push into the system you already use." },
];

const MONTHLY = [
  { title: "Records re-read", text: "The public record for your trade is read again on a schedule, so the list is never last quarter's." },
  { title: "Reasons re-checked", text: "A reason that is no longer true comes off. A new one goes on with its source." },
  { title: "A weekly improvement", text: "One bundle of improvements a week, with notes on what changed." },
  { title: "A results review", text: "What your team did with the list, and what we do next." },
];

export default function GrowthPage() {
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd data={[serviceLd(OFFERS.growth, DESCRIPTION), breadcrumb([{ name: OFFERS.growth.name, path: "/growth" }])]} />

        <section className="os-pagehero">
          <div className="os-wrap os-pagehero-grid">
            <div className="os-pagehero-copy">
              <p className="os-cat">{OFFERS.growth.name}, {CATEGORY}</p>
              <h1 className="os-h1">{OFFERS.growth.promise}</h1>
              <p className="os-lead">{DESCRIPTION}</p>
              <div className="os-cta-row">
                <Btn href={CTA.growth.href}>{CTA.growth.label}</Btn>
                <TextLink href={CTA.primary.href}>{CTA.primary.label}</TextLink>
              </div>
            </div>
            <CallList records={ROWS} foot={<>Real public records. Every row opens its source. Checked {RECORDS_CHECKED}.</>} />
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="Your next ten contracts are already on the public record.">
              This is what your team sees each morning.
            </Head>
            <div className="os-split os-split--stick">
              <ul className="os-points os-reveal">
                {SEES.map((s) => (
                  <li key={s.title}>
                    <h3 className="os-h3">{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ul>
              <div style={{ display: "grid", gap: 20 }}>
                <ContactPanel />
                <PortfolioPanel />
              </div>
            </div>
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="Built per industry.">
              The market intelligence partner for your trade: we find the buildings that need you before your competitors know. Your trade is built during setup, from the records that drive your sales.
            </Head>
            <div className="os-split">
              <div className="os-reveal" style={{ display: "grid", gap: 14 }}>
                <ul className="os-mini">
                  <li><span>Elevator service and modernization, Maryland</span><span><Tag tone="ok">Live today</Tag></span></li>
                  <li><span>Suppliers to senior living and healthcare</span><span><Tag tone="ok">Live today</Tag></span></li>
                  <li><span>Your trade, in your territory</span><span><Tag>Built during setup</Tag></span></li>
                </ul>
                <p className="os-fine">
                  Coverage is stated plainly. If we have not built your trade yet, we say so and build it from your state&apos;s own records. We never show a made-up sample.
                </p>
              </div>
              <InspectionStats
                title="Montgomery County, Maryland elevators"
                facts={INSPECTION_FACTS.montgomery}
                source={INSPECTION_FACTS.source}
                window={INSPECTION_FACTS.window}
                url={INSPECTION_FACTS.url}
                urlLabel={INSPECTION_FACTS.urlLabel}
              />
            </div>
          </div>
        </section>

        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <div className="os-split">
              <div>
                <Head title="It writes itself into your CRM." >
                  Your team keeps the software it already knows. The account, the reason, the call note and the next task arrive without anyone typing them twice.
                </Head>
                <TextLink href="/how-it-works">See how setup works</TextLink>
              </div>
              <CrmPanel />
            </div>
          </div>
        </section>

        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="What you get each month." />
            <ol className="os-steps os-reveal">
              {MONTHLY.map((m) => (
                <li key={m.title}>
                  <h3 className="os-h3">{m.title}</h3>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
            <div className="os-callout os-reveal" style={{ marginTop: 56 }}>
              <p>Public data is not exclusive. We do not sell territory lockouts, and we say so up front.</p>
              <span className="os-fine">Your own accounts, notes and lists are private to you, always.</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
