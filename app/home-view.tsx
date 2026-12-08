import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import Hero from "./components/os/home/Hero";
import WhatWeDo from "./components/os/home/WhatWeDo";
import "./home.css";
import Marquee from "./components/os/Marquee";
import LogoMarquee from "./components/os/LogoMarquee";
import { TOOLS } from "./lib/os/tools";
import { FaqList } from "./components/os/Sections";
import { Btn, JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, THead } from "./components/os/x";
import { BRAND, CATEGORY_LINE, CONSULT, OFFERS, SITE_URL, webPageLd } from "./lib/os/site";
import { FAQS, FAQ_TOP, faqLd } from "./lib/os/faq";
import { brandVideoLd } from "./lib/os/video";
import { IMG, imgUrl, type ImgKey } from "./lib/os/images";
import { NICHES } from "./lib/os/niches";
import { modulesFor, moduleHref } from "./lib/os/modules";
import { COUNTS, ELEVATOR_STATES } from "./lib/os/counts";

// The category line is the title tag (Matt, 2026-11-30). It reads from the same
// constants as the H1, so the claim slot changes both at once.
const TITLE = CATEGORY_LINE;
const DESCRIPTION =
  "Simpl spots the commercial buildings about to buy before your competitors hear about it, then runs the follow-through for you: call lists, CRM follow-up, morning briefs and a 24/7 support line.";

export const HOME_METADATA: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, images: [{ url: imgUrl("tradeElevator"), width: 1080, height: 1350, alt: IMG.tradeElevator.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("tradeElevator")] },
  alternates: { canonical: SITE_URL },
};

/** Who we build for, right after the hero (Matt, 2026-12-07). */
const TRADES: { k: ImgKey; name: string; watch: string }[] = [
  { k: "tradeNetwork", name: "IT, network and low voltage", watch: "Permits, contract renewals and phone lines on a retirement notice." },
  { k: "tradeFire", name: "Fire and life safety", watch: "New construction, ownership changes and inspection findings." },
  { k: "tradeElevator", name: "Elevator service and modernization", watch: "Inspections, funded modernizations and contracts ending." },
  { k: "tradeConcretePour", name: "Construction and concrete", watch: "Filed plans and permits, before the first core is drilled." },
  { k: "tradeSeniorCommunity", name: "Suppliers to senior living", watch: "Federal facility data, new communities and new owners." },
];

/** The three offers (docs/strategy/SIMPL_OS_FRAMEWORK.md section 1). No prices. */
const SERVICES: { k: ImgKey; offer: (typeof OFFERS)[keyof typeof OFFERS]; title: string; text: string; mods: { name: string; href?: string }[] }[] = [
  {
    k: "shotHome", offer: OFFERS.growth, title: "Win more of the right accounts",
    text: "We find the buildings about to buy, rank them, and hand your sales team a short list every morning with the reason to call.",
    mods: modulesFor("growth").map((m) => ({ name: m.name, href: moduleHref(m) })),
  },
  {
    k: "opsFieldTech", offer: OFFERS.operations, title: "Get your evenings and Mondays back",
    text: "We take the repeat work off your people one workflow at a time, inside the tools you already use.",
    mods: modulesFor("operations").map((m) => ({ name: m.name, href: moduleHref(m) })),
  },
  {
    k: "entMarbleLobby", offer: OFFERS.enterprise, title: "Run every branch from one system",
    text: "Growth and Operations together in one private portal under your brand, with a view for the owner and each office.",
    mods: [{ name: "Everything in Growth and Operations" }, { name: "One portal under your brand" }, { name: "A view for the owner and every branch" }],
  },
];

const MARQUEE = ["Sales call lists", "Field reports", "24/7 support lines", "Morning briefs", "Renewal calendars", "CRM follow-ups", "Branded portals", "Weekly releases"];

/** The homepage body (app/page.tsx). */
export default function HomeView() {
  const videoLd = brandVideoLd();
  const servicesLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `What ${BRAND} does`,
    itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${s.offer.href}`, name: s.offer.name })),
  };
  const audienceLd = NICHES.slice(1).map((n) => ({ "@type": "BusinessAudience", audienceType: n.audience }));

  return (
    <div className="os">
      <Header />
      <main className="os-main" style={{ paddingTop: 0 }}>
        <JsonLd data={[
          { ...webPageLd("/", TITLE, DESCRIPTION), audience: audienceLd, significantLink: [`${SITE_URL}/growth`, `${SITE_URL}/operations`, `${SITE_URL}/enterprise`, `${SITE_URL}/success-stories`] },
          servicesLd,
          { "@context": "https://schema.org", "@type": "ItemList", name: "Tools our systems are built on", itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name })) },
          faqLd(FAQ_TOP, "/"),
          ...(videoLd ? [videoLd] : []),
        ]} />

        {/* 1. Hero: modern commercial buildings, moving. */}
        <Hero />

        {/* 1b. The tools we build on, in their own colors, right under the hero. */}
        <LogoMarquee />

        {/* 2. Who we build for, right after the hero. */}
        <section className="x-sec h-trades-sec" aria-labelledby="trades-h">
          <div className="os-wrap">
            <THead id="trades-h" title={<>Built for companies that sell to <span className="x-hl">commercial buildings</span>.</>} lede="Every trade buys on a different signal. We build your system around the ones that move your sales, in your state." />
            <ul className="h-rail" aria-label={`Trades ${BRAND} builds for`}>
              {TRADES.map((t, i) => (
                <li key={t.name} className="h-rail-card os-reveal" style={{ ["--i" as string]: i }}>
                  <BgPhoto k={t.k} sizes="(max-width: 560px) 80vw, (max-width: 1100px) 42vw, 22vw" />
                  <div className="h-rail-body"><h3>{t.name}</h3><p>{t.watch}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Services: the three offers and what is inside each. */}
        <section id="services" className="x-sec h-svc-sec" aria-labelledby="offers-h" style={{ scrollMarginTop: "var(--os-header-h)" }}>
          <div className="os-wrap">
            <THead id="offers-h" center ghost="Services" title={<>What {BRAND} <span className="x-hl">does for you</span>.</>} lede="Three ways to work with us. Most companies start with the one that pays back fastest, then add the next." />
            <div className="h-svcs">
              {SERVICES.map((s, i) => (
                <article key={s.offer.href} className={`h-svc os-reveal h-svc--${i}`}>
                  <Link href={s.offer.href} className="h-svc-photo" tabIndex={-1} aria-hidden="true"><BgPhoto k={s.k} sizes="(max-width: 900px) 100vw, 33vw" /></Link>
                  <div className="h-svc-body">
                    <span className="x-offer-name">{s.offer.name}</span>
                    <h3><Link href={s.offer.href}>{s.title}</Link></h3>
                    <p>{s.text}</p>
                    <ul className="h-svc-mods">
                      {s.mods.map((m) => <li key={m.name}><Check size={15} aria-hidden="true" />{m.href ? <Link href={m.href}>{m.name}</Link> : m.name}</li>)}
                    </ul>
                    <Link href={s.offer.href} className="h-svc-go">Explore {s.offer.name} <ArrowRight size={15} aria-hidden="true" /></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. What we do for you, step by step (replaces "Follow one record"). */}
        <WhatWeDo />

        {/* 5. The numbers behind the systems we run. */}
        <section className="h-stats" aria-labelledby="stats-h">
          <div className="h-stats-bg" aria-hidden="true" />
          <div className="os-wrap">
            <div className="h-stats-head os-reveal">
              <span className="x-pill">Proof, in real counts</span>
              <h2 id="stats-h" className="os-h2">The systems we run, <span className="x-hl">by the numbers</span>.</h2>
            </div>
            <ul className="h-stats-grid">
              {COUNTS.map((s, i) => (
                <li key={s.value} className="os-reveal" style={{ ["--i" as string]: i }}>
                  <span className="h-stats-num">{s.value}</span>
                  <span className="h-stats-label">{s.label}</span>
                </li>
              ))}
            </ul>
            <div className="h-states os-reveal">
              <span className="h-states-label">Elevators in our database, by state</span>
              <ul>{ELEVATOR_STATES.map((e) => <li key={e.st}><strong>{e.n}</strong><span>{e.st}</span></li>)}</ul>
            </div>
          </div>
        </section>

        <div className="h-marquee"><Marquee items={MARQUEE} /></div>

        {/* 6. The film: no caption, no player chrome. */}
        <section id="film" className="x-sec h-film-sec" aria-labelledby="film-h" style={{ scrollMarginTop: "var(--os-header-h)" }}>
          <div className="os-wrap t-film">
            <div className="x-head x-head--center os-reveal">
              <h2 id="film-h" className="os-h2">See how {BRAND} <span className="x-hl">finds the work and takes the busywork</span>.</h2>
            </div>
            <BrandVideo />
          </div>
        </section>

        {/* 8. Success stories teaser (no client named on the homepage). */}
        <section className="x-sec h-story-sec" aria-labelledby="story-h">
          <div className="os-wrap h-story">
            <div className="h-story-photo os-reveal"><BgPhoto k="tradeNetwork" sizes="(max-width: 900px) 100vw, 45vw" /></div>
            <div className="h-story-copy os-reveal">
              <span className="x-pill">Success stories</span>
              <h2 id="story-h" className="os-h2">How a network integrator <span className="x-hl">finds its next accounts every morning</span>.</h2>
              <p className="x-lede">A Mid-Atlantic network integrator signs in to the system we built for them every morning: which buildings and practices to call, why now, and who runs them. A new release lands every week.</p>
              <Btn href="/success-stories">Read the success story</Btn>
            </div>
          </div>
        </section>

        {/* 9. FAQ. */}
        <section className="x-sec t-tone-lift" aria-labelledby="faq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
              <span className="x-pill">Common questions</span>
              <h2 id="faq-h" className="os-h2">Questions owners ask <span className="x-hl">before the first call</span>.</h2>
              <p className="x-lede">Straight answers, first sentence first.</p>
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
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
