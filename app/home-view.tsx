import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import Hero from "./components/os/home/Hero";
import FollowRecord from "./components/os/home/FollowRecord";
import Smooth from "./components/os/home/Smooth";
import "./home.css";
import Marquee from "./components/os/Marquee";
import { BuiltOn, ResultsBand, Screen, Testimonials } from "./components/os/Proof";
import { FaqList } from "./components/os/Sections";
import { Btn, JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, Boxes, Photo, THead } from "./components/os/x";
import { BRAND, CATEGORY_LINE, CTA, OFFERS, SITE_URL, webPageLd } from "./lib/os/site";
import { FAQS, FAQ_TOP, faqLd } from "./lib/os/faq";
import { STORY, STORY_FACTS, STORY_HEADLINE, STORY_HOME } from "./lib/os/casestudy";
import { BRAND_VIDEO, brandVideoLd, clock } from "./lib/os/video";
import { imgUrl, screensLd, type ImgKey } from "./lib/os/images";
import { HERO_RECORD, HERO_SCENES } from "./lib/os/records";

// The category line is the title tag (Matt, 2026-11-30). It reads from the same
// constants as the H1, so the claim slot changes both at once.
const TITLE = CATEGORY_LINE;
const DESCRIPTION =
  "Simpl finds the commercial buildings with a dated, public reason to buy from you, and takes the reports, calls and follow-ups off your team. Built and run for you.";

export const HOME_METADATA: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, images: [{ url: imgUrl("heroElevator"), width: 2400, height: 1350, alt: "An elevator standing open in a dark lobby" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("heroElevator")] },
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

/** The client named on this page, and the case study it links to. Same facts as the visible section. */
const NOOVIS_LD = { "@type": "Organization", name: "Noovis, LLC", url: "https://noovis.com", address: { "@type": "PostalAddress", addressLocality: "Hanover", addressRegion: "MD", addressCountry: "US" } };
const storyLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE_URL}/success-stories#article`,
  articleSection: "Case study",
  headline: STORY_HEADLINE,
  url: `${SITE_URL}/success-stories`,
  abstract: `${STORY_HOME.who} ${STORY_HOME.uses} ${STORY_HOME.from} ${STORY_HOME.linked}`,
  about: [NOOVIS_LD, { "@type": "Service", name: OFFERS.growth.name, url: `${SITE_URL}${OFFERS.growth.href}` }],
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** The homepage body. app/page.tsx renders option A; app/hero-b/page.tsx (reached as /?hero=b) renders option B. */
export default function HomeView({ hero = "a" }: { hero?: "a" | "b" }) {
  const cited = hero === "b" ? HERO_SCENES.map((s) => s.record) : [HERO_RECORD];
  const videoLd = brandVideoLd();
  const filmLength = BRAND_VIDEO.ready && BRAND_VIDEO.fullSeconds ? clock(BRAND_VIDEO.fullSeconds) : BRAND_VIDEO.ready && BRAND_VIDEO.loopSeconds ? clock(BRAND_VIDEO.loopSeconds) : null;

  return (
    <div className="os">
      <Smooth />
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd data={[{ ...webPageLd("/", TITLE, DESCRIPTION), mentions: [NOOVIS_LD], citation: cited.map((r) => ({ "@type": "CreativeWork", name: r.sourceName, url: r.url, about: `${r.place}: ${r.reason}` })), significantLink: `${SITE_URL}/success-stories` }, storyLd, faqLd(FAQ_TOP, "/"), ...(videoLd ? [videoLd] : []), ...screensLd([...WORK_LEAD, ...WORK_SHOTS])]} />

        {/* 1. Hero (Matt's nine rules, 2026-12-07): one real subject on a real
            floor, one light, three depths, a huge plain header and one real
            record with its source. See components/os/home/Hero.tsx. */}
        <Hero variant={hero} />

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

        {/* 3b. Make it move (rule 9): the hero's record, followed to a call. */}
        <FollowRecord />

        {/* Proof band: what we have built and run. */}
        <ResultsBand />

        {/* 4. The film. */}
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

        {/* 7. The Noovis story (Matt approved naming Noovis, 2026-12-07).
            Every line reads from lib/os/casestudy.ts, each with its source. */}
        <section id="noovis" className="x-sec t-tone-lift" aria-labelledby="case-h">
          <div className="os-wrap x-case">
            <Photo k="tradeLowVoltage" offset className="x-case-photo t-par" sizes="(max-width: 900px) 100vw, 50vw" caption="Network and low-voltage work: the trade Noovis sells." />
            <div className="x-case-copy os-reveal">
              <span className="x-pill">Client story</span>
              <h2 id="case-h" className="os-h2"><span className="x-hl">Noovis</span> knows which buildings and practices to call, and why.</h2>
              <p className="x-lede">{STORY_HOME.who} {STORY_HOME.uses}</p>
              <p className="n-body">{STORY_HOME.from} {STORY_HOME.linked}</p>
              <ul className="n-facts">
                <li><strong>{STORY_FACTS[3].value}</strong><span>{STORY_FACTS[3].label}</span></li>
                <li><strong>Every week</strong><span>a new release of their portal, since {STORY.signedLabel}</span></li>
              </ul>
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
