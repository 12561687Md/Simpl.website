import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import HeadlineRotator from "./components/os/HeadlineRotator";
import HeroVideo from "./components/os/HeroVideo";
import Marquee from "./components/os/Marquee";
import { BuiltOn, ResultsBand, Screen, Testimonials } from "./components/os/Proof";
import { FaqList } from "./components/os/Sections";
import { Btn, JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, Boxes, Photo, ReportCtas, THead } from "./components/os/x";
import { BRAND, CATEGORY_LINE, CTA, ONE_LINE, OFFERS, POSITIONING, SITE_URL, webPageLd } from "./lib/os/site";
import { FAQS, FAQ_TOP, faqLd } from "./lib/os/faq";
import { STORY, STORY_FACTS } from "./lib/os/casestudy";
import { BRAND_VIDEO, brandVideoLd, clock } from "./lib/os/video";
import { imgUrl, screensLd, type ImgKey } from "./lib/os/images";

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

/** What Simpl does, in plain words, with the outcome first (services first, Matt 2026-12-01). */
const SERVICES: { k: ImgKey; offer: (typeof OFFERS)[keyof typeof OFFERS]; title: string; text: string; gets: string[] }[] = [
  {
    k: "growthRepCall", offer: OFFERS.growth, title: "More of the right accounts, every morning",
    text: "A private call list for your sales team: buildings with a dated reason to buy from you, why now, and who to ask for.",
    gets: ["Ranked by how ready each account is", "Notes and next steps land in your CRM"],
  },
  {
    k: "opsFieldTech", offer: OFFERS.operations, title: "Your evenings and your Mondays back",
    text: "The repeat work your people do by hand, taken off them one workflow at a time, inside the tools you already use.",
    gets: ["Field reports drafted for a person to approve", "After-hours calls turned into tickets"],
  },
  {
    k: "entMarbleLobby", offer: OFFERS.enterprise, title: "One system for every branch, under your brand",
    text: "Growth and Operations together in one private portal in your colors, with a view for the owner and each office.",
    gets: ["Your name on the door", "More of your systems connected"],
  },
];

const STEPS = [
  { title: "The audit", text: "Six questions online, then one call. We find where the deals and the hours are, and you get a one-page build plan." },
  { title: "The build", text: "We read the records for your trade and your state, and connect the tools you already use. Your team does not switch software." },
  { title: "Launch", text: "Your people sign in with an emailed code and take a short guided tour of what is there." },
  { title: "Every week", text: "Something gets better, and you get plain notes on what changed. Once a month we decide together what comes next." },
];

const TRADES: { k: ImgKey; name: string; watch: string }[] = [
  { k: "tradeLowVoltage", name: "IT, network and low voltage", watch: "Permits, contract renewals and phone lines on a retirement notice." },
  { k: "tradeLifeSafety", name: "Fire and life safety", watch: "New construction, ownership changes and inspection findings." },
  { k: "tradeSeniorLiving", name: "Suppliers to senior living", watch: "Federal facility data, new communities and new owners." },
  { k: "tradeConcrete", name: "Concrete scanning and locating", watch: "Filed plans and permits, before the first core is drilled." },
  { k: "tradeElevator", name: "Elevator service and modernization", watch: "Inspections, funded modernizations and contracts ending." },
];

/** The product screens on this page. The same list feeds the structured data. */
const WORK_LEAD: { k: ImgKey; name: string; caption: string }[] = [
  { k: "shotHome", name: "The home screen, under your name", caption: "The elevator system we built on Maryland's public inspection records, shown under a sample company name: the best call right now, this week's work and what is coming due." },
];
const WORK_SHOTS: { k: ImgKey; name: string; caption: string }[] = [
  { k: "shotCall", name: "The call list", caption: "Buildings ranked by the strongest reason to call, with the reason written out beside each one." },
  { k: "shotRecord", name: "The record behind the reason", caption: "Every reason opens the state's own record: each inspection, its result and the certificate date." },
];

const MARQUEE = ["Sales call lists", "Field reports", "After-hours lines", "Morning briefs", "Renewal calendars", "CRM follow-ups", "Branded portals", "Weekly releases"];

export default function HomePage() {
  const videoLd = brandVideoLd();
  const filmLength = BRAND_VIDEO.ready && BRAND_VIDEO.fullSeconds ? clock(BRAND_VIDEO.fullSeconds) : BRAND_VIDEO.ready && BRAND_VIDEO.loopSeconds ? clock(BRAND_VIDEO.loopSeconds) : null;

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd data={[webPageLd("/", TITLE, DESCRIPTION), faqLd(FAQ_TOP, "/"), ...(videoLd ? [videoLd] : []), ...screensLd([...WORK_LEAD, ...WORK_SHOTS])]} />

        {/* 1. Hero: a moving background (looping towers under a scrim, a still
            for reduced motion), a label, the H1, one line, two buttons. */}
        <section className="x-hero t-hero">
          <div className="x-hero-media"><HeroVideo poster="/media/hero-loop-poster.jpg" src="/media/hero-loop.mp4" /></div>
          <div className="os-wrap x-hero-in" style={{ paddingTop: "calc(var(--os-header-h) + clamp(56px, 11vh, 128px))" }}>
            <span className="x-pill os-enter">{POSITIONING}</span>
            <HeadlineRotator className="os-hero-h1" />
            <p className="x-lede os-enter" style={{ "--i": 1 } as React.CSSProperties}>{ONE_LINE}</p>
            <div className="os-enter" style={{ "--i": 2 } as React.CSSProperties}>
              <ReportCtas secondary={{ label: "Watch the film", href: "#film-player" }} />
            </div>
          </div>
        </section>

        {/* 2. Proof band, in the template's stat slot: what we have built and run. */}
        <ResultsBand />

        {/* 3. Services first: what Simpl does for you, in plain words. */}
        <section className="x-sec t-tone-lift" aria-labelledby="offers-h">
          <div className="os-wrap">
            <THead id="offers-h" center ghost="Services" title={<>What {BRAND} <span className="x-hl">does for you</span>.</>} lede="Three ways to work with us. Most companies start with the one that hurts most, then add the other." />
            <div className="t-services os-reveal">
              {SERVICES.map((s) => (
                <Link key={s.offer.href} href={s.offer.href} className="t-service" aria-label={`${s.offer.name}: ${s.title}`}>
                  <div className="t-service-photo"><BgPhoto k={s.k} sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  <div className="t-service-body">
                    <span className="x-offer-name">{s.offer.name}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul className="t-gets">{s.gets.map((g) => <li key={g}><Check size={15} aria-hidden="true" />{g}</li>)}</ul>
                    <span className="t-go">Learn more <ArrowRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. The film, early and impossible to miss. */}
        <section id="film" className="x-sec t-tone-blue" aria-labelledby="film-h" style={{ scrollMarginTop: "var(--os-header-h)" }}>
          <div className="os-wrap t-film">
            <div className="x-head x-head--center os-reveal">
              <span className="x-pill"><Play size={12} aria-hidden="true" /> {filmLength ? `The film, ${filmLength}` : "The film"}</span>
              <h2 id="film-h" className="os-h2">Watch how {BRAND} <span className="x-hl">finds the work and takes the busywork</span>.</h2>
            </div>
            <BrandVideo />
          </div>
        </section>

        {/* 5. Our work: real captures of the product (the same privacy-checked
            frames the film uses), then the portal that is live for a client,
            then the tools under it. No drawn UI, no browser bar. */}
        <section className="x-sec t-tone-lift" aria-labelledby="work-h">
          <div className="os-wrap">
            <THead id="work-h" ghost="Our work" title={<>Real screens from <span className="x-hl">the systems we build and run</span>.</>} lede="No mockups and no drawn dashboards. Every frame here is a capture of the product itself, with contact details cropped out." />
            {WORK_LEAD.map((s) => <Screen key={s.k} k={s.k} lead title={s.name} caption={s.caption} sizes="(max-width: 640px) 230vw, (max-width: 1240px) 94vw, 1120px" />)}
            <div className="t-shots t-shots--2">
              {WORK_SHOTS.map((s) => <Screen key={s.k} k={s.k} zoom title={s.name} caption={s.caption} sizes="(max-width: 640px) 210vw, (max-width: 900px) 135vw, 840px" />)}
            </div>

            <h3 className="t-work-sub">Live for a client today: the private portal {BRAND} built for {STORY.client}.</h3>
            <p className="t-work-note">{STORY.client} is a Mid-Atlantic network integrator. Their team signs in to this every morning.</p>
            <div className="t-work">
              <Screen k="workMapLayers" title="The map" caption="Every new reason to call, by ZIP code, with layers for security, water damage, outages, phone lines, Wi-Fi complaints, permits and contracts." />
              <div className="t-work-side">
                <Screen k="workSixState" title="The market" sizes="(max-width: 900px) 100vw, 40vw" caption="The whole six-state market at once, from Pennsylvania to Virginia." />
                <ul className="t-work-facts os-reveal">
                  {STORY_FACTS.slice(0, 2).map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}
                </ul>
              </div>
            </div>
            <BuiltOn />
          </div>
        </section>

        {/* 6. How it works: four numbered boxes, the first filled. */}
        <section className="x-sec t-tone-accent" aria-labelledby="how-h">
          <div className="os-wrap">
            <THead id="how-h" ghost="Process" title={<>From first call to <span className="x-hl">a working system</span>.</>} />
            <Boxes items={STEPS} />
            <div style={{ marginTop: 32 }}><TextLink href="/how-it-works">Every step, in detail</TextLink></div>
          </div>
        </section>

        {/* 7. The Noovis story. */}
        <section className="x-sec t-tone-lift" aria-labelledby="case-h">
          <div className="os-wrap x-case">
            <Photo k="tradeLowVoltage" offset className="x-case-photo t-par" sizes="(max-width: 900px) 100vw, 50vw" caption="Network and low-voltage work: the trade Noovis sells." />
            <div className="x-case-copy os-reveal">
              <span className="x-pill">Success story</span>
              <h2 id="case-h" className="os-h2">How <span className="x-hl">Noovis</span>, a Maryland network integrator, works a six-state market with {BRAND}.</h2>
              <p className="x-lede">A private portal under their own brand that tells their team which buildings to call, why, and when. A client since {STORY.signedLabel}, with a release every week.</p>
              <Btn href="/success-stories">Read the Noovis story</Btn>
            </div>
          </div>
        </section>

        {/* 9. Who we work with: every trade, not one. */}
        <section className="x-sec t-tone-lift" aria-labelledby="trades-h">
          <div className="os-wrap">
            <THead id="trades-h" title={<>Built for companies that sell to <span className="x-hl">commercial buildings</span>.</>} lede="Every trade buys on a different signal. We build your system around the ones that move your sales, in your state." />
            <ul className="x-rail os-reveal" aria-label="Trades Simpl builds for">
              {TRADES.map((t) => (
                <li key={t.name} className="x-trade">
                  <BgPhoto k={t.k} sizes="(max-width: 560px) 78vw, (max-width: 1100px) 42vw, 20vw" />
                  <div className="x-trade-body"><h3>{t.name}</h3><p>{t.watch}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div style={{ overflow: "hidden", padding: "12px 0" }}><Marquee items={MARQUEE} /></div>

        {/* 10. Real client words, when they exist. Renders nothing today. */}
        <Testimonials />

        {/* 11. The honesty block. */}
        <section className="x-sec t-tone-blue" aria-labelledby="honest-h">
          <div className="os-wrap">
            <THead id="honest-h" title={<>What happens fast, what takes time, and <span className="x-hl">the promise we will not make</span>.</>} />
            <div className="x-honest os-reveal">
              <div><h3>Fast, in the first weeks</h3><p>Your team calls with a dated reason, and the first workflow comes off someone&apos;s plate.</p></div>
              <div><h3>Takes months</h3><p>Signed contracts. Building-service deals take months to close. A reason to call gets you in sooner; it does not skip the bid.</p></div>
              <div><h3>What we will not say</h3><p>&ldquo;Thousands of leads.&rdquo; A long list is easy to sell and useless to call. You get a short one you can defend.</p></div>
            </div>
          </div>
        </section>

        {/* 12. FAQ, split. */}
        <section className="x-sec t-tone-lift" aria-labelledby="faq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="faq-h" className="os-h2">Questions owners ask <span className="x-hl">before the first call</span>.</h2>
              <p className="x-lede">Straight answers, first sentence first.</p>
              <Btn href={CTA.primary.href}>{CTA.primary.label}</Btn>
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
