import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MonitorSmartphone } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import BrandVideo from "./components/os/BrandVideo";
import Hero from "./components/os/home/Hero";
import WhatWeDo from "./components/os/home/WhatWeDo";
import "./home.css";
import "./home-sections.css";
import ToolRow from "./components/os/home/ToolRow";
import NicheStrip from "./components/os/home/NicheStrip";
import { TOOLS } from "./lib/os/tools";
import { FaqList } from "./components/os/Sections";
import { Btn, JsonLd, TextLink } from "./components/os/ui";
import { BgPhoto, THead } from "./components/os/x";
import { BRAND, CATEGORY_LINE, CONSULT, LABEL_TAIL, OFFERS, SITE_URL, webPageLd } from "./lib/os/site";
import { FAQS, FAQ_TOP, faqLd } from "./lib/os/faq";
import { brandVideoLd } from "./lib/os/video";
import { IMG, imgUrl, type ImgKey } from "./lib/os/images";
import { NICHES } from "./lib/os/niches";
import { modulesFor, moduleHref } from "./lib/os/modules";
import { HOME_STATS } from "./lib/os/counts";
import CountUp from "./components/os/CountUp";
import MorningList from "./components/os/home/MorningList";

// The category line is the title tag (Matt, 2026-11-30). It reads from the same
// constants as the H1, so the claim slot changes both at once.
const TITLE = CATEGORY_LINE;
const DESCRIPTION =
  "Know who's buying first. Simpl finds the commercial buildings about to buy before your competitors do, then runs the follow-through: call lists, CRM follow-up and a 24/7 support line.";

export const HOME_METADATA: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, images: [{ url: imgUrl("techControlPanel"), width: 1600, height: 1000, alt: IMG.techControlPanel.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("techControlPanel")] },
  alternates: { canonical: SITE_URL },
};


/**
 * The three offers (docs/strategy/SIMPL_OS_FRAMEWORK.md section 1). No prices.
 *
 * The split, said plainly on every card (Matt, 2026-12-15): Growth and
 * Operations run in the Simpl-branded portal; Enterprise is both in a
 * custom-branded portal (your logo, your colors, your web address). Each card
 * has the same shape: headline, one promise, the portal line, four checks.
 */
const SERVICES: { k: ImgKey; offer: (typeof OFFERS)[keyof typeof OFFERS]; title: string; text: string; portal: string; mods: { name: string; href?: string }[] }[] = [
  {
    k: "svcGrowth", offer: OFFERS.growth, title: "Win more of the right accounts",
    text: "We find the buildings about to buy and hand your sales team a short, ranked call list every morning, with the reason to call.",
    portal: `In the ${BRAND} portal: ready-built, so you go live sooner`,
    mods: modulesFor("growth").slice(0, 4).map((m) => ({ name: m.name, href: moduleHref(m) })),
  },
  {
    k: "svcOperations", offer: OFFERS.operations, title: "Get your evenings and Mondays back",
    text: "We take the reports, after-hours calls and follow-ups off your people, one workflow at a time.",
    portal: `In the ${BRAND} portal: ready-built, so you go live sooner`,
    mods: modulesFor("operations").slice(0, 4).map((m) => ({ name: m.name, href: moduleHref(m) })),
  },
  {
    k: "svcEnterprise", offer: OFFERS.enterprise, title: "Growth and Operations, white-labeled to you",
    text: "Both offers in one custom-branded portal, so the system your team opens every morning carries your company's name.",
    portal: "In your own portal: your logo, colors and domain",
    mods: [{ name: "Growth and Operations together" }, { name: "Your logo and your colors" }, { name: "Your own web address" }, { name: "More logins and connections" }],
  },
];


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

        {/* 2. Who we build for, right after the hero. */}
        <section className="x-sec h-trades-sec" aria-labelledby="trades-h">
          <div className="os-wrap">
            <THead id="trades-h" title={<>Built for companies that sell to <span className="x-hl">commercial buildings</span>.</>} lede="Every trade buys on a different signal. We build your system around the ones that move your sales, in your state." />
          </div>
          <NicheStrip />
          <ToolRow />
        </section>

        {/* 3. Services: the three offers and what is inside each. */}
        <section id="services" className="x-sec h-svc-sec" aria-labelledby="offers-h" style={{ scrollMarginTop: "var(--os-header-h)" }}>
          <div className="os-wrap">
            <THead id="offers-h" center title={<>What {BRAND} <span className="x-hl">does for you</span>.</>} lede={`Three ways to work with us. Growth and Operations run in the ${BRAND} portal. Enterprise is both, custom-branded to your company.`} />
            <div className="h-svcs">
              {SERVICES.map((s, i) => (
                <article key={s.offer.href} className={`h-svc os-reveal h-svc--${i}`}>
                  <Link href={s.offer.href} className="h-svc-photo" tabIndex={-1} aria-hidden="true"><BgPhoto k={s.k} sizes="(max-width: 900px) 100vw, 33vw" /></Link>
                  <div className="h-svc-body">
                    <h3><Link href={s.offer.href}>{s.title}</Link></h3>
                    <p>{s.text}</p>
                    <p className="h-svc-portal"><MonitorSmartphone size={18} aria-hidden="true" />{s.portal}</p>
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

        {/* 5. About us on the left, the film on the right (Matt, 2026-12-15:
            the film moves up above the numbers, in a frame with two corners
            cut). Phones: the about text first, then the film at full width. */}
        <section id="film" className="x-sec h-film-sec" aria-labelledby="film-h" style={{ scrollMarginTop: "var(--os-header-h)" }}>
          <div className="os-wrap h-about">
            <div className="h-about-copy os-reveal">
              <h2 id="film-h" className="os-h2">We&apos;re {BRAND}, <span className="x-hl">{LABEL_TAIL}</span>.</h2>
              <p className="x-lede">Our team builds and runs the system that shows your sales team which commercial buildings to call, why now, and who runs them. Then we take the reports, after-hours calls and follow-ups off your people.</p>
              <ul className="h-about-facts">
                <li><Check size={18} aria-hidden="true" />Built and run for you, improved every week</li>
                <li><Check size={18} aria-hidden="true" />Every reason to call backed by proof we checked</li>
                <li><Check size={18} aria-hidden="true" />Three months, then month to month</li>
              </ul>
              <p className="h-about-note">The film shows how we find the work and take the busywork, in 66 seconds.</p>
              <TextLink href="/why-simpl">See why owners pick {BRAND}</TextLink>
            </div>
            <div className="h-about-film os-reveal">
              <div className="h-cut"><div className="h-cut-in"><BrandVideo /></div></div>
            </div>
          </div>
        </section>

        {/* 6. The numbers: four real counts, big, each climbing once with a
            slight stagger. Sources in app/lib/os/counts.ts. */}
        <section className="h-stats" aria-labelledby="stats-h">
          <div className="os-wrap">
            <div className="h-stats-head os-reveal">
              <h2 id="stats-h" className="os-h2">The systems we run, <span className="x-hl">by the numbers</span>.</h2>
            </div>
            <ul className="h-nums">
              {HOME_STATS.map((s, i) => (
                <li key={s.value} className="os-reveal" style={{ ["--i" as string]: i }}>
                  <span className="h-num"><CountUp value={s.value} delay={i * 160} /></span>
                  <span className="h-num-label">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Success stories teaser (no client named on the homepage). */}
        <section className="x-sec h-story-sec" aria-labelledby="story-h">
          <div className="os-wrap h-story">
            <div className="h-story-visual os-reveal"><MorningList /></div>
            <div className="h-story-copy os-reveal">
              <h2 id="story-h" className="os-h2">How a network integrator <span className="x-hl">finds its next accounts every morning</span>.</h2>
              <p className="x-lede">A Mid-Atlantic network integrator signs in to the system we built for them every morning: which buildings and practices to call, why now, and who runs them. A new release lands every week.</p>
              <Btn href="/success-stories/noovis">Read the success story</Btn>
            </div>
          </div>
        </section>

        {/* 9. FAQ. */}
        <section className="x-sec h-faq-sec" aria-labelledby="faq-h">
          <div className="os-wrap x-faq-split">
            <div className="os-reveal">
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
