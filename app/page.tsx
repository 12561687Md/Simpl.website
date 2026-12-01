import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleAlert } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import HeadlineRotator from "./components/os/HeadlineRotator";
import { FaqList } from "./components/os/Sections";
import { JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, Photo, ReportCtas } from "./components/os/x";
import { BRAND, CATEGORY_LINE, ONE_LINE, OFFERS, SITE_URL, webPageLd } from "./lib/os/site";
import { INSPECTION_FACTS, MD_BUDGET_TOTAL, PUBLIC_RECORDS, RECORDS_CHECKED, REASON_LABEL, usd } from "./lib/os/records";
import { FAQS, FAQ_TOP, faqLd } from "./lib/os/faq";
import { STORY, STORY_FACTS } from "./lib/os/casestudy";
import { brandVideoLd } from "./lib/os/video";
import { imgUrl, type ImgKey } from "./lib/os/images";

// The category line is the title tag (Matt, 2026-11-30). It reads from the same
// constants as the H1, so the claim slot changes both at once.
const TITLE = CATEGORY_LINE;
const DESCRIPTION =
  "Simpl finds the commercial buildings with a dated, public reason to buy from you, and takes the reports, calls and follow-ups off your team. Built and run for you.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, images: [{ url: imgUrl("heroFacade"), width: 1997, height: 1123, alt: "A commercial office tower at dusk" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("heroFacade")] },
  alternates: { canonical: SITE_URL },
};

const rec = (id: string) => PUBLIC_RECORDS.find((r) => r.id === id)!;
const FAILED = INSPECTION_FACTS.montgomery[1];
const FORT = rec("fort-detrick");
const RECORD_ROWS = ["miller-senate", "montgomery-cip", "fort-detrick", "greenbelt"].map(rec);

const PAINS = [
  { t: "Your reps call from memory and old lists.", p: "So the first ten seconds of every call are spent guessing why the building should care." },
  { t: "You hear about the failing building after someone else has the contract.", p: "The inspection was public for months. Nobody on your team was reading it." },
  { t: "The report from today's job gets written at nine tonight.", p: "Photos, scans and notes turn into paperwork that eats the evening your best tech should have off." },
  { t: "The after-hours call goes to a voicemail nobody checks until Monday.", p: "And the customer decides what kind of company you are before you ever call back." },
];

const TRADES: { k: ImgKey; name: string; watch: string }[] = [
  { k: "tradeElevator", name: "Elevator service and modernization", watch: "Failed inspections, funded modernizations and contracts ending." },
  { k: "tradeLowVoltage", name: "IT, network and low voltage", watch: "Permits, E-Rate filings and phone lines on a retirement notice." },
  { k: "tradeLifeSafety", name: "Fire and life safety", watch: "New construction, ownership changes and inspection findings." },
  { k: "tradeConcrete", name: "Concrete scanning and locating", watch: "Filed plans and permits, before the first core is drilled." },
  { k: "tradeSeniorLiving", name: "Suppliers to senior living", watch: "Federal facility data, new communities and new owners." },
];

const STEPS = [
  { name: "The audit", text: "Six questions online, then one call. We find where the deals and the hours are, and you get a one-page build plan." },
  { name: "The build", text: "We read your state's records for your trade and connect the tools you already use. Your team does not switch software." },
  { name: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there." },
  { name: "Every week", text: "Something gets better, and you get plain notes on what changed. Once a month we decide together what comes next." },
];

export default function HomePage() {
  const videoLd = brandVideoLd();

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd
          data={[
            webPageLd("/", TITLE, DESCRIPTION),
            faqLd(FAQ_TOP, "/"),
            // Written only once the film exists (app/lib/os/video.ts).
            ...(videoLd ? [videoLd] : []),
          ]}
        />

        {/* 1. Hero: full-bleed photograph, copy bottom-left (the trades template
            hero anatomy), one H1, one subhead under 25 words, one button. */}
        <section className="x-hero">
          <div className="x-hero-media"><BgPhoto k="heroFacade" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + clamp(64px, 12vh, 140px))" }}>
            <HeadlineRotator className="os-hero-h1" />
            <p className="x-lede os-enter" style={{ "--i": 1 } as React.CSSProperties}>{ONE_LINE}</p>
            <div className="os-enter" style={{ "--i": 2 } as React.CSSProperties}>
              <ReportCtas />
            </div>
          </div>
        </section>

        {/* 2. Proof, straight under the hero: three public numbers, each one
            opens its record, and the one client we can name. */}
        <section className="x-proof" aria-label="Public records behind this page">
          <div className="os-wrap">
            <div className="x-proof-grid">
              <a href={rec("miller-senate").url.split("#")[0]} target="_blank" rel="noopener noreferrer">
                <span className="x-proof-num">{usd(MD_BUDGET_TOTAL)}</span>
                <span className="x-proof-label">in elevator work funded across 8 projects in Maryland&apos;s enacted FY2027 capital budget.</span>
                <span className="x-proof-src">Open the budget <ArrowUpRight size={13} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></span>
              </a>
              <a href={INSPECTION_FACTS.url} target="_blank" rel="noopener noreferrer">
                <span className="x-proof-num">{FAILED.value}</span>
                <span className="x-proof-label">Montgomery County elevators {FAILED.label}.</span>
                <span className="x-proof-src">The state&apos;s elevator list <ArrowUpRight size={13} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></span>
              </a>
              <a href={FORT.url} target="_blank" rel="noopener noreferrer">
                <span className="x-proof-num">{usd(FORT.amount)}</span>
                <span className="x-proof-label">Army contract signed July 30, 2026 to modernize 12 elevators in one Fort Detrick building.</span>
                <span className="x-proof-src">The federal award <ArrowUpRight size={13} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></span>
              </a>
            </div>
            <p className="x-trust">
              <span>Running today for <strong>{STORY.client}</strong>, a Mid-Atlantic network integrator and a client since {STORY.signedLabel}.</span>
              <Link href="/success-stories">Read the Noovis story</Link>
              <span style={{ marginLeft: "auto" }}>Records checked {RECORDS_CHECKED}.</span>
            </p>
          </div>
        </section>

        {/* 3. The film, near the top. */}
        <section className="x-sec x-tone-graphite" aria-labelledby="film-h">
          <div className="os-wrap x-film">
            <div className="x-film-copy os-reveal">
              <h2 id="film-h" className="os-h2">See how {BRAND} finds the work and takes the busywork.</h2>
              <p className="x-lede">One system, built and run for your company. The short film shows the whole idea; the story beside it shows it running for a real client.</p>
              <TextLink href="/success-stories">How it runs for Noovis</TextLink>
            </div>
            <BrandVideo />
          </div>
        </section>

        {/* 4. The problem, in the owner's words, beside one number. */}
        <section className="x-sec x-tone-ink" aria-labelledby="problem-h">
          <div className="os-wrap x-problem">
            <div className="os-reveal">
              <p className="x-bignum" aria-hidden="true">{FAILED.value}</p>
              <p className="x-bignum-cap">
                elevators in a single Maryland county failed their newest state inspection and have not passed since. Every one of them is in a public file. <a href={INSPECTION_FACTS.url} target="_blank" rel="noopener noreferrer">See the source</a>.
              </p>
              <Photo k="recordsFileCabinet" className="x-problem-photo" sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div className="os-reveal">
              <h2 id="problem-h" className="os-h2" style={{ marginBottom: 28 }}>Your next contract is already on the public record. Is anyone on your team reading it?</h2>
              <ul className="x-pains">
                {PAINS.map((x) => (
                  <li key={x.t}>
                    <CircleAlert size={20} strokeWidth={1.75} aria-hidden="true" />
                    <div><strong>{x.t}</strong><p>{x.p}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. The offers: two big photo cards and a wide Enterprise band. */}
        <section className="x-sec x-tone-navy" aria-labelledby="offers-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="offers-h" className="os-h2">More work in, less busywork out. Start with either one.</h2>
              <p className="x-lede">Two offers for B2B service companies. Most start with the one that hurts most, then add the other.</p>
            </div>
            <div className="x-offers">
              <Link href={OFFERS.growth.href} className="x-offer os-reveal">
                <BgPhoto k="growthRepCall" sizes="(max-width: 860px) 100vw, 50vw" />
                <div className="x-offer-body">
                  <span className="x-offer-name">{OFFERS.growth.name}</span>
                  <h3>Know who to call this morning, and why.</h3>
                  <p>A private call list for your sales team: buildings with a dated reason to buy, the record behind each reason, and who to ask for.</p>
                  <ul className="x-offer-list">
                    <li>Ranked by how ready each account is</li>
                    <li>A person named only when two sources agree</li>
                    <li>Notes and next steps land in your CRM</li>
                  </ul>
                  <span className="x-offer-go">See Simpl Growth <span aria-hidden="true"><ArrowRight size={18} /></span></span>
                </div>
              </Link>
              <Link href={OFFERS.operations.href} className="x-offer os-reveal">
                <BgPhoto k="opsFieldTech" sizes="(max-width: 860px) 100vw, 50vw" />
                <div className="x-offer-body">
                  <span className="x-offer-name">{OFFERS.operations.name}</span>
                  <h3>Get your evenings and your Mondays back.</h3>
                  <p>The repeat work your people do by hand, taken off them one workflow at a time, inside the tools you already use.</p>
                  <ul className="x-offer-list">
                    <li>Field reports drafted for a person to approve</li>
                    <li>After-hours calls turned into numbered tickets</li>
                    <li>One morning email with what needs you</li>
                  </ul>
                  <span className="x-offer-go">See Simpl Operations <span aria-hidden="true"><ArrowRight size={18} /></span></span>
                </div>
              </Link>
            </div>
            <Link href={OFFERS.enterprise.href} className="x-band os-reveal">
              <div className="x-band-copy">
                <span className="x-offer-name">{OFFERS.enterprise.name}</span>
                <h3>Both, under your own brand, for every branch.</h3>
                <p>One private portal in your colors for the owner and every office, with more of your systems connected.</p>
                <span className="os-textlink" style={{ textDecoration: "none" }}>See Simpl Enterprise <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
              <div className="x-band-photo"><BgPhoto k="entMarbleLobby" sizes="(max-width: 860px) 100vw, 45vw" /></div>
            </Link>
          </div>
        </section>

        {/* 6. The trades, as a row of portraits (a rail on smaller screens). */}
        <section className="x-sec x-tone-ink" aria-labelledby="trades-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="trades-h" className="os-h2">Built for the companies that sell to commercial buildings.</h2>
              <p className="x-lede">Every trade buys on a different signal. We read the records that matter for yours, in your state, and nothing else.</p>
            </div>
            <ul className="x-rail os-reveal" aria-label="Trades Simpl builds for">
              {TRADES.map((t) => (
                <li key={t.name} className="x-trade">
                  <BgPhoto k={t.k} sizes="(max-width: 560px) 78vw, (max-width: 1100px) 42vw, 20vw" />
                  <div className="x-trade-body">
                    <h3>{t.name}</h3>
                    <p>{t.watch}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 28 }}><TextLink href="/growth#records">The records we read, trade by trade</TextLink></div>
          </div>
        </section>

        {/* 7. The one real client story. */}
        <section className="x-sec x-tone-steel" aria-labelledby="case-h">
          <div className="os-wrap x-case">
            <Photo k="tradeLowVoltage" className="x-case-photo" sizes="(max-width: 900px) 100vw, 50vw" caption="Network and low-voltage work: the trade Noovis sells." />
            <div className="x-case-copy os-reveal">
              <p className="x-kicker">Success story</p>
              <h2 id="case-h" className="os-h2">How Noovis, a Maryland network integrator, works a six-state market with {BRAND}.</h2>
              <p className="x-lede">A private portal under their own brand that reads public records every hour and tells their team which buildings to call, why, and when.</p>
              <div className="x-case-facts">
                {STORY_FACTS.slice(0, 4).map((f) => (
                  <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>
                ))}
              </div>
              <TextLink href="/success-stories">Read the full Noovis story</TextLink>
            </div>
          </div>
        </section>

        {/* 8. The method, named and defined, with real records under it. */}
        <section className="x-sec x-tone-graphite" aria-labelledby="check-h">
          <div className="os-wrap x-check">
            <div className="os-reveal">
              <h2 id="check-h" className="os-h2" style={{ marginBottom: 16 }}>The {BRAND} Record Check: four rules every reason to call has to pass.</h2>
              <p className="x-lede" style={{ marginBottom: 32 }}>A reason your rep can say out loud and defend. If a line fails any rule, it does not reach your team.</p>
              <ol className="x-rules">
                <li><div><strong>It names one place.</strong><p>A building or a project, not a region or a market segment.</p></div></li>
                <li><div><strong>It has a date.</strong><p>Your rep can say when it happened: failed in July, funded this fiscal year.</p></div></li>
                <li><div><strong>It opens its record.</strong><p>The public source is linked on the line. No source, no line.</p></div></li>
                <li><div><strong>It is still true.</strong><p>Records are re-read on a schedule, and a reason that expires comes off.</p></div></li>
              </ol>
            </div>
            <div className="os-reveal">
              <h3 className="os-h3" style={{ marginBottom: 18 }}>Four real Maryland records that pass</h3>
              <ul className="x-records">
                {RECORD_ROWS.map((r) => (
                  <li key={r.id}>
                    <b>{r.place}</b>
                    <em>{usd(r.amount)}</em>
                    <span>{REASON_LABEL[r.kind]}. {r.reason}</span>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">{r.sourceName}, {r.sourceWhere}</a>
                  </li>
                ))}
              </ul>
              <p className="os-fine" style={{ marginTop: 16 }}>Opened and checked {RECORDS_CHECKED}. A signed contract is not an open bid; it shows what this work is worth and who buys it.</p>
            </div>
          </div>
        </section>

        {/* 9. How it works, beside a photograph of the audit conversation. */}
        <section className="x-sec x-tone-ink" aria-labelledby="how-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="how-h" className="os-h2">How a {BRAND} system goes from first call to working.</h2>
            </div>
            <div className="x-steps-wrap">
              <Photo k="auditConversation" className="x-steps-photo" sizes="(max-width: 900px) 100vw, 45vw" />
              <ol className="x-steps os-reveal">
                {STEPS.map((s, i) => (
                  <li key={s.name}>
                    <span className="x-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{s.name}</h3><p>{s.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div style={{ marginTop: 32 }}><TextLink href="/how-it-works">Every step, in detail</TextLink></div>
          </div>
        </section>

        {/* 10. The honesty block (SOP section 9): it has to cost us something. */}
        <section className="x-sec x-tone-navy" aria-labelledby="honest-h">
          <div className="os-wrap">
            <div className="x-head os-reveal">
              <h2 id="honest-h" className="os-h2">What happens fast, what takes time, and the promise we will not make.</h2>
            </div>
            <div className="x-honest os-reveal">
              <div><h3>Fast, in the first weeks</h3><p>Your team calls with a dated reason and a linked record, and the first workflow comes off someone&apos;s plate.</p></div>
              <div><h3>Takes months</h3><p>Signed contracts. Building-service deals take months to close. A reason to call gets you in sooner; it does not skip the bid.</p></div>
              <div><h3>What we will not say</h3><p>&ldquo;Thousands of leads.&rdquo; A long list is easy to sell and useless to call. You get a short one you can defend.</p></div>
            </div>
          </div>
        </section>

        {/* 11. Five questions, the same five the FAQPage schema lists. */}
        <section className="x-sec x-tone-ink" aria-labelledby="faq-h">
          <div className="os-wrap os-wrap--narrow">
            <div className="x-head os-reveal">
              <h2 id="faq-h" className="os-h2">Questions owners ask before the first call.</h2>
            </div>
            <FaqList items={FAQ_TOP} />
            <div style={{ marginTop: 32 }}><TextLink href="/faq">All {FAQS.length} answers, by topic</TextLink></div>
          </div>
        </section>

        <FloatingCTA />
      </main>
      <Footer />
    </div>
  );
}
