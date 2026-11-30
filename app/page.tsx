import type { Metadata } from "next";
import { OG_IMAGE } from "./lib/og";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import CallList from "./components/os/CallList";
import BrandVideo from "./components/os/BrandVideo";
import ProblemSwitcher, { type Problem } from "./components/os/ProblemSwitcher";
import { BriefPanel, ContactPanel, CrmPanel, DeadlinePanel, PortfolioPanel, ReportPanel, TicketPanel } from "./components/os/Panels";
import { FaqList, OneRecordFour, ShortSteps, Statements, StoryCard, SystemsTable } from "./components/os/Sections";
import { Btn, CtaPair, Head, JsonLd, TextLink } from "./components/os/ui";
import { BRAND, CATEGORY, CATEGORY_SPOKEN, CTA, OFFERS, ONE_LINE, ORGANIZATION_LD, SITE_URL } from "./lib/os/site";
import { INSPECTION_FACTS, PUBLIC_RECORDS, RECORDS_CHECKED, usd } from "./lib/os/records";
import { FAQ_TOP, faqLd } from "./lib/os/faq";
import { STORIES, storyWho } from "./lib/os/stories";
import { brandVideoLd } from "./lib/os/video";

const TITLE = `${BRAND} | ${CATEGORY_SPOKEN} for B2B service companies`;
const DESCRIPTION =
  "Simpl builds and runs one private system for B2B service companies. It finds the accounts with a reason to buy now from public records, and it takes the reports, calls and follow-ups off your team.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { images: OG_IMAGE, title: TITLE, description: DESCRIPTION, url: SITE_URL },
  alternates: { canonical: SITE_URL },
};

const pick = (...ids: string[]) => ids.map((id) => PUBLIC_RECORDS.find((r) => r.id === id)!).filter(Boolean);

const HERO_ROWS = pick("miller-senate", "montgomery-cip", "greenbelt");
const PROBLEM_ROWS = pick("house-of-delegates", "patuxent", "south-baltimore-health");

const PROBLEMS: Problem[] = [
  { said: "My reps don't know who to call today.", offer: "Growth", answer: "A short list every morning: who to call, why now, and the record behind the reason." },
  { said: "We can't find the right person at the account.", offer: "Growth", answer: "A name only shows when two independent sources agree. Otherwise you see the company, and we say so." },
  { said: "Every job turns into a report I write at night.", offer: "Operations", answer: "Photos, scans and notes go in. A numbered report on your letterhead comes out, ready for a person to review." },
  { said: "After-hours calls go nowhere.", offer: "Operations", answer: "Calls are answered, sorted and turned into a numbered ticket. Urgent ones page your on-call." },
  { said: "Follow-ups get forgotten. The CRM is always behind.", offer: "Growth", answer: "Accounts, reasons and call notes push into the CRM you already use, with the next task set." },
  { said: "I ask five people what happened this week.", offer: "Operations", answer: "One email each morning: what happened yesterday, what is open, what needs you." },
  { said: "Renewals and inspections sneak up on us.", offer: "Operations", answer: "Contracts, inspections and certificates on one calendar, with a warning before each one." },
  { said: "We serve one of their buildings and never hear about the other eleven.", offer: "Growth", answer: "Win one building and see every other building that owner or manager runs." },
];

const WHY = [
  { title: "We build it and we run it.", text: "You get a working system and a team that keeps it working. Not a login and a help article." },
  { title: "Proof on every line.", text: "Each reason to call opens the record behind it." },
  { title: "Plain terms.", text: "Flat fee. Three months, then month to month. No credits, no lookup caps." },
  { title: "Lean on purpose.", text: "You're not paying for an account manager, a sales team, or an office." },
];

const HOME_STORIES = ["elevator", "it-integrator", "concrete-scanning"].map((id) => STORIES.find((s) => s.id === id)!);

export default function HomePage() {
  const failed = INSPECTION_FACTS.montgomery[1];
  const videoLd = brandVideoLd();

  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            ORGANIZATION_LD,
            { "@context": "https://schema.org", "@type": "WebSite", name: BRAND, url: SITE_URL, description: DESCRIPTION },
            faqLd(FAQ_TOP),
            // Written only once the film exists (app/lib/os/video.ts).
            ...(videoLd ? [videoLd] : []),
          ]}
        />

        {/* Hero: the promise on the left, a working call list on the right. */}
        <section className="os-hero">
          <div className="os-wrap os-hero-grid">
            <div className="os-hero-copy">
              <p className="os-cat os-enter" style={{ "--i": 0 } as React.CSSProperties}>{BRAND}, {CATEGORY}</p>
              <h1 className="os-h1 os-enter" style={{ "--i": 1 } as React.CSSProperties}>
                Your next ten contracts are already on the public record.
              </h1>
              <p className="os-lead os-enter" style={{ "--i": 2 } as React.CSSProperties}>{ONE_LINE}</p>
              <div className="os-enter" style={{ "--i": 3 } as React.CSSProperties}>
                <CtaPair />
              </div>
            </div>
            <div className="os-enter" style={{ "--i": 4 } as React.CSSProperties}>
              <CallList
                records={HERO_ROWS}
                foot={
                  <>
                    Also on the record: {failed.value} Montgomery County elevators {failed.label}. Every row here opens its source. Checked {RECORDS_CHECKED}.
                  </>
                }
              />
            </div>
          </div>
        </section>

        <div className="os-strip">
          <div className="os-wrap">
            <p>Reading public records for elevators, senior living and commercial buildings. Every reason links to its source.</p>
          </div>
        </div>

        {/* The brand film. A coded poster holds the space until the film exists. */}
        <section className="os-section--tight" aria-label="Brand film">
          <div className="os-wrap">
            <BrandVideo />
          </div>
        </section>

        {/* The three offers. */}
        <section className="os-section">
          <div className="os-wrap">
            <Head title="Two things every owner asks for.">
              More work coming in, and less of the busywork that comes with it. Each one is its own offer. Most companies start with one.
            </Head>
            <div className="os-offers">
              <article className="os-offer os-reveal">
                <div className="os-offer-copy">
                  <span className="os-offer-name">{OFFERS.growth.name}</span>
                  <h3 className="os-h2">{OFFERS.growth.promise}</h3>
                  <p className="os-body">Every morning your team opens a short list: who to call, why now, who to ask for.</p>
                </div>
                <ul className="os-mini" aria-label="Sample call list lines from Maryland public records">
                  {PROBLEM_ROWS.slice(0, 2).map((r) => (
                    <li key={r.id}><span>{r.place}</span><span>{usd(r.amount)} funded</span></li>
                  ))}
                </ul>
                <div><TextLink href={OFFERS.growth.href}>{CTA.growth.label}</TextLink></div>
              </article>

              <article className="os-offer os-reveal">
                <div className="os-offer-copy">
                  <span className="os-offer-name">{OFFERS.operations.name}</span>
                  <h3 className="os-h2">{OFFERS.operations.promise}</h3>
                  <p className="os-body">The report that eats your evenings, the after-hours calls, the follow-up nobody logged. Handled.</p>
                </div>
                <ul className="os-mini" aria-label="Sample of work handled">
                  <li><span>Field report</span><span>Ready to review</span></li>
                  <li><span>After-hours call</span><span>Ticket opened</span></li>
                </ul>
                <div><TextLink href={OFFERS.operations.href}>{CTA.operations.label}</TextLink></div>
              </article>

              <article className="os-offer os-offer--wide os-reveal">
                <div className="os-offer-copy">
                  <span className="os-offer-name">{OFFERS.enterprise.name}</span>
                  <h3 className="os-h2">{OFFERS.enterprise.promise}</h3>
                  <p className="os-body">Both, under your brand, for every branch.</p>
                  <div style={{ marginTop: 8 }}><TextLink href={OFFERS.enterprise.href}>{CTA.enterprise.label}</TextLink></div>
                </div>
                <div className="os-brandchip" aria-label="Your company's name on the portal, powered by Simpl">
                  <strong>Your company</strong>
                  <span>Powered by {BRAND}</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Eight problems, each with the screen that solves it. */}
        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="The same eight problems, in every company we meet.">
              Pick the one that sounds like your week. The screen beside it is what your team would see.
            </Head>
            <ProblemSwitcher
              problems={PROBLEMS}
              panels={[
                <CallList key="p1" records={PROBLEM_ROWS} foot={<>Real rows from Maryland&apos;s enacted FY2027 capital budget. Checked {RECORDS_CHECKED}.</>} />,
                <ContactPanel key="p2" />,
                <ReportPanel key="p3" />,
                <TicketPanel key="p4" />,
                <CrmPanel key="p5" />,
                <BriefPanel key="p6" />,
                <DeadlinePanel key="p7" />,
                <PortfolioPanel key="p8" />,
              ]}
            />
            <div className="os-cta-row" style={{ marginTop: 48 }}>
              <p className="os-body">Take the 4-minute audit and we&apos;ll tell you which of these to fix first.</p>
              <Btn href={CTA.primary.href}>{CTA.primary.label}</Btn>
            </div>
          </div>
        </section>

        {/* One record, four opportunities. */}
        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="One record. Four opportunities.">
              A senior living operator announces a new community. It is one public record, and four different companies have a reason to call. {BRAND} reads it once and puts it in front of each of them at the right moment.
            </Head>
            <OneRecordFour />
            <p className="os-fine os-reveal" style={{ marginTop: 32, maxWidth: "64ch" }}>
              Each company&apos;s own accounts and lists stay private. Only public records and referrals a company approves are shared.
            </p>
          </div>
        </section>

        {/* How it works. */}
        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="How it works." />
            <ShortSteps />
            <div style={{ marginTop: 40 }}><TextLink href="/how-it-works">See every step</TextLink></div>
          </div>
        </section>

        {/* Systems. */}
        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title="Works with what you already run.">
              We connect to your systems. We don&apos;t replace them. If you have no CRM, we set one up inside your system.
            </Head>
            <SystemsTable />
            <p className="os-fine" style={{ marginTop: 20, maxWidth: "70ch" }}>
              &ldquo;Built during setup&rdquo; means we build that connection for you as part of your setup. It is not a ready-made integration, and these names do not imply a partnership.
            </p>
          </div>
        </section>

        {/* Sample stories. */}
        <section className="os-section os-section--soft">
          <div className="os-wrap">
            <Head title="What a system looks like at work.">
              These are sample scopes with illustrative numbers. They show what we build and how we would measure it. They are not client results.
            </Head>
            <div className="os-stories os-reveal">
              {HOME_STORIES.map((s) => {
                const who = storyWho(s);
                return <StoryCard key={s.id} story={s} who={who.title} />;
              })}
            </div>
            <div style={{ marginTop: 36 }}><TextLink href="/success-stories">Read all five sample stories</TextLink></div>
          </div>
        </section>

        {/* Why owners pick Simpl. */}
        <section className="os-section os-section--ruled">
          <div className="os-wrap">
            <Head title={`Why owners pick ${BRAND}.`} />
            <Statements items={WHY} />
            <div style={{ marginTop: 36 }}><TextLink href="/why-simpl">More on how we work</TextLink></div>
          </div>
        </section>

        {/* FAQ, top five. */}
        <section className="os-section os-section--soft">
          <div className="os-wrap os-wrap--narrow">
            <Head title="Questions owners ask first." />
            <FaqList items={FAQ_TOP} />
            <div style={{ marginTop: 36 }}><TextLink href="/faq">All twelve answers</TextLink></div>
          </div>
        </section>

        <FloatingCTA />
      </main>
      <Footer />
    </div>
  );
}
