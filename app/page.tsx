import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import HeadlineRotator from "./components/os/HeadlineRotator";
import Marquee from "./components/os/Marquee";
import { FaqList } from "./components/os/Sections";
import { Btn, JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, Boxes, Photo, ReportCtas, THead } from "./components/os/x";
import { BRAND, CATEGORY_LINE, CTA, ONE_LINE, OFFERS, POSITIONING, SITE_URL, webPageLd } from "./lib/os/site";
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

/** The public sources we read, named as sources (not partners): the template's logo strip, made honest. */
const SOURCES = ["Maryland Dept. of Labor", "Maryland capital budget", "County capital plans", "USAspending.gov", "CMS facility data", "HUD multifamily", "County permit offices"];

const PAINS = [
  { t: "Your reps call from memory and old lists.", p: "So the first ten seconds of every call are spent guessing why the building should care." },
  { t: "You hear about the failing building after someone else has the contract.", p: "The inspection was public for months. Nobody on your team was reading it." },
  { t: "The report from today's job gets written at nine tonight.", p: "Photos, scans and notes turn into paperwork that eats the evening your best tech should have off." },
  { t: "The after-hours call goes to a voicemail nobody checks until Monday.", p: "And the customer decides what kind of company you are before you ever call back." },
];

const RULES = [
  { title: "It names one place", text: "A building or a project, not a region or a market segment." },
  { title: "It has a date", text: "Your rep can say when it happened: failed in July, funded this fiscal year." },
  { title: "It opens its record", text: "The public source is linked on the line. No source, no line." },
  { title: "It is still true", text: "Records are re-read on a schedule, and a reason that expires comes off." },
];

const SERVICES: { k: ImgKey; offer: (typeof OFFERS)[keyof typeof OFFERS]; title: string; text: string; go: string }[] = [
  { k: "growthRepCall", offer: OFFERS.growth, title: "Know who to call this morning, and why", text: "A private call list for your sales team: buildings with a dated reason to buy, the record behind each reason, and who to ask for.", go: "Learn more" },
  { k: "opsFieldTech", offer: OFFERS.operations, title: "Get your evenings and your Mondays back", text: "Field reports, after-hours calls, the morning brief and renewal dates, taken off your people one workflow at a time.", go: "Learn more" },
  { k: "entMarbleLobby", offer: OFFERS.enterprise, title: "Both, under your own brand, for every branch", text: "One private portal in your colors, a view for the owner and each office, and more of your systems connected.", go: "Learn more" },
];

const STEPS = [
  { title: "The audit", text: "Six questions online, then one call. We find where the deals and the hours are, and you get a one-page build plan." },
  { title: "The build", text: "We read your state's records for your trade and connect the tools you already use. Your team does not switch software." },
  { title: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there." },
  { title: "Every week", text: "Something gets better, and you get plain notes on what changed. Once a month we decide together what comes next." },
];

const TRADES: { k: ImgKey; name: string; watch: string }[] = [
  { k: "tradeElevator", name: "Elevator service and modernization", watch: "Failed inspections, funded modernizations and contracts ending." },
  { k: "tradeLowVoltage", name: "IT, network and low voltage", watch: "Permits, E-Rate filings and phone lines on a retirement notice." },
  { k: "tradeLifeSafety", name: "Fire and life safety", watch: "New construction, ownership changes and inspection findings." },
  { k: "tradeConcrete", name: "Concrete scanning and locating", watch: "Filed plans and permits, before the first core is drilled." },
  { k: "tradeSeniorLiving", name: "Suppliers to senior living", watch: "Federal facility data, new communities and new owners." },
];

const MARQUEE = ["Failed inspections", "Funded capital projects", "Federal contract awards", "Permits and filed plans", "Property sales", "Contracts ending", "Phone lines on retirement notice", "New senior living communities"];

export default function HomePage() {
  const videoLd = brandVideoLd();

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd data={[webPageLd("/", TITLE, DESCRIPTION), faqLd(FAQ_TOP, "/"), ...(videoLd ? [videoLd] : [])]} />

        {/* 1. Hero: full-bleed photo under a heavy scrim, a label, the H1, one
            line, the accent button and its outlined twin (both references). */}
        <section className="x-hero">
          <div className="x-hero-media"><BgPhoto k="heroFacade" priority /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + clamp(56px, 11vh, 128px))" }}>
            <span className="x-pill os-enter">{POSITIONING}</span>
            <HeadlineRotator className="os-hero-h1" />
            <p className="x-lede os-enter" style={{ "--i": 1 } as React.CSSProperties}>{ONE_LINE}</p>
            <div className="os-enter" style={{ "--i": 2 } as React.CSSProperties}>
              <ReportCtas />
            </div>
          </div>
        </section>

        {/* 2. Proof band: three numbers split by rules (Shop Positioner), then a
            strip of the public sources we read (Haydn's logo strip, made honest:
            these are sources, not partners). */}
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
            <div className="x-sources" aria-label="Public sources Simpl reads">
              {SOURCES.map((s) => <span key={s}>{s}</span>)}
              <em>Public sources we read. Not partners or clients. Records checked {RECORDS_CHECKED}.</em>
            </div>
          </div>
        </section>

        {/* 3. About split: photo in an offset accent frame, then the two-tone
            heading and the pains in two columns (Haydn split + Shop pains). */}
        <section className="x-sec x-tone-graphite" aria-labelledby="problem-h">
          <div className="os-wrap">
            <div className="x-row">
              <Photo k="recordsFileCabinet" offset className="x-row-photo" sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="x-row-copy os-reveal">
                <span className="x-pill">Why buildings go to someone else</span>
                <h2 id="problem-h" className="os-h2">Your next contract is already on the <span className="x-hl">public record</span>.</h2>
                <p>
                  <strong style={{ color: "var(--fg)" }}>{FAILED.value} elevators</strong> in a single Maryland county failed their newest state inspection and have not passed since. Every one of them is in a public file. <a href={INSPECTION_FACTS.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>See the source</a>. Is anyone on your team reading it?
                </p>
                <div className="x-hero-ctas">
                  <Btn href={CTA.primary.href}>{CTA.primary.label}</Btn>
                  <Btn href="/growth" variant="ghost" arrow={false}>How Growth reads it</Btn>
                </div>
              </div>
            </div>
            <ul className="x-pains x-pains--two os-reveal" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
              {PAINS.map((x) => (
                <li key={x.t}>
                  <Plus size={20} strokeWidth={2} aria-hidden="true" />
                  <div><strong>{x.t}</strong><p>{x.p}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. The film: centered heading over a framed video (Haydn). */}
        <section className="x-sec x-tone-ink" aria-labelledby="film-h">
          <div className="os-wrap t-film">
            <THead id="film-h" center ghost="The film" title={<>See how {BRAND} finds the work and <span className="x-hl">takes the busywork</span>.</>} lede="One system, built and run for your company, in a short film. Then read how it runs for a real client." />
            <BrandVideo />
          </div>
        </section>

        {/* 5. Results: the one real client, with verified system counts in
            place of the template's revenue cards (we have no revenue results). */}
        <section className="x-sec x-tone-steel" aria-labelledby="case-h">
          <div className="os-wrap x-case">
            <Photo k="tradeLowVoltage" offset className="x-case-photo" sizes="(max-width: 900px) 100vw, 50vw" caption="Network and low-voltage work: the trade Noovis sells." />
            <div className="x-case-copy os-reveal">
              <span className="x-pill">Success story</span>
              <h2 id="case-h" className="os-h2">How <span className="x-hl">Noovis</span>, a Maryland network integrator, works a six-state market with {BRAND}.</h2>
              <p className="x-lede">A private portal under their own brand that reads public records every hour and tells their team which buildings to call, why, and when. A client since {STORY.signedLabel}.</p>
              <div className="x-case-facts">
                {STORY_FACTS.map((f) => <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>)}
              </div>
              <Btn href="/success-stories" variant="ghost" arrow={false}>Read the Noovis story</Btn>
            </div>
          </div>
        </section>

        {/* 6. The method, as numbered boxes (both references), with the real
            records that pass it underneath. */}
        <section className="x-sec x-tone-graphite" aria-labelledby="check-h">
          <div className="os-wrap">
            <THead id="check-h" ghost="Method" title={<>The {BRAND} Record Check: <span className="x-hl">four rules</span> every reason to call has to pass.</>} lede="A reason your rep can say out loud and defend. If a line fails any rule, it does not reach your team." />
            <Boxes items={RULES} />
            <div className="x-check" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
              <div className="os-reveal" style={{ display: "grid", gap: 14, alignContent: "start" }}>
                <h3 className="os-h3">Four real Maryland records that pass.</h3>
                <p className="os-fine">Opened and checked {RECORDS_CHECKED}. A signed contract is not an open bid; it shows what this work is worth and who buys it.</p>
                <TextLink href="/resources/public-records-that-show-a-building-is-about-to-buy">The five records worth reading</TextLink>
              </div>
              <ul className="x-records os-reveal">
                {RECORD_ROWS.map((r) => (
                  <li key={r.id}>
                    <b>{r.place}</b>
                    <em>{usd(r.amount)}</em>
                    <span>{REASON_LABEL[r.kind]}. {r.reason}</span>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">{r.sourceName}, {r.sourceWhere}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Services: three cards with photo, title, line and button (both). */}
        <section className="x-sec x-tone-navy" aria-labelledby="offers-h">
          <div className="os-wrap">
            <THead id="offers-h" center title={<>More work in, <span className="x-hl">less busywork</span> out.</>} lede="Three ways to work with us. Most companies start with the one that hurts most, then add the other." />
            <div className="t-services os-reveal">
              {SERVICES.map((s) => (
                <Link key={s.offer.href} href={s.offer.href} className="t-service" aria-label={`${s.offer.name}: ${s.title}`}>
                  <div className="t-service-photo"><BgPhoto k={s.k} sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  <div className="t-service-body">
                    <span className="x-offer-name">{s.offer.name}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="t-go">{s.go} <ArrowRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Process: four numbered boxes, the first filled (Haydn). */}
        <section className="x-sec x-tone-ink" aria-labelledby="how-h">
          <div className="os-wrap">
            <THead id="how-h" ghost="Process" title={<>From first call to <span className="x-hl">a working system</span>.</>} />
            <Boxes items={STEPS} />
            <div style={{ marginTop: 32 }}><TextLink href="/how-it-works">Every step, in detail</TextLink></div>
          </div>
        </section>

        {/* 9. Who we work with (Shop Positioner), as a row of trade portraits. */}
        <section className="x-sec x-tone-graphite" aria-labelledby="trades-h">
          <div className="os-wrap">
            <THead id="trades-h" title={<>Built for companies that sell to <span className="x-hl">commercial buildings</span>.</>} lede="Every trade buys on a different signal. We read the records that matter for yours, in your state, and nothing else." />
            <ul className="x-rail os-reveal" aria-label="Trades Simpl builds for">
              {TRADES.map((t) => (
                <li key={t.name} className="x-trade">
                  <BgPhoto k={t.k} sizes="(max-width: 560px) 78vw, (max-width: 1100px) 42vw, 20vw" />
                  <div className="x-trade-body"><h3>{t.name}</h3><p>{t.watch}</p></div>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 28 }}><TextLink href="/growth#records">The records we read, trade by trade</TextLink></div>
          </div>
        </section>

        {/* 10. The one marquee strip (Haydn). */}
        <div style={{ overflow: "hidden", padding: "12px 0" }}><Marquee items={MARQUEE} /></div>

        {/* 11. In place of reviews (we have none and fake none): the honesty
            block, which costs us something to say. */}
        <section className="x-sec x-tone-navy" aria-labelledby="honest-h">
          <div className="os-wrap">
            <THead id="honest-h" title={<>What happens fast, what takes time, and <span className="x-hl">the promise we will not make</span>.</>} />
            <div className="x-honest os-reveal">
              <div><h3>Fast, in the first weeks</h3><p>Your team calls with a dated reason and a linked record, and the first workflow comes off someone&apos;s plate.</p></div>
              <div><h3>Takes months</h3><p>Signed contracts. Building-service deals take months to close. A reason to call gets you in sooner; it does not skip the bid.</p></div>
              <div><h3>What we will not say</h3><p>&ldquo;Thousands of leads.&rdquo; A long list is easy to sell and useless to call. You get a short one you can defend.</p></div>
            </div>
          </div>
        </section>

        {/* 12. FAQ, split: heading and button left, boxed answers right (Haydn). */}
        <section className="x-sec x-tone-ink" aria-labelledby="faq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="faq-h" className="os-h2">Questions owners ask <span className="x-hl">before the first call</span>.</h2>
              <p className="x-lede">Straight answers, first sentence first.</p>
              <TextLink href="/faq">All {FAQS.length} answers, by topic</TextLink>
            </div>
            <FaqList items={FAQ_TOP} />
          </div>
        </section>

        <FloatingCTA />
      </main>
      <Footer />
    </div>
  );
}
