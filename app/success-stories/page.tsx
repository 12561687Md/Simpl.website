import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd } from "../components/os/ui";
import CountUp from "../components/os/CountUp";
import { LeadFormCard, LeadFormCopy } from "../components/os/LeadForm";
import { Crumbs } from "../components/os/x";
import { BRAND, OFFERS, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { STORY, STORY_FACTS, STORY_HEADLINE, STORY_HOME } from "../lib/os/casestudy";
import { IMG, imgUrl } from "../lib/os/images";
import "../blog.css";
import { SUPPORT_STORY_HEADLINE } from "../lib/os/stories";
import "./stories.css";

/**
 * SUCCESS STORIES HUB (round 6, 2026-12-07). Laid out like the blog index:
 * one card per story. Noovis is the only story today; add the next one to
 * STORIES and it takes the lead slot or joins the grid. The "your company"
 * card is an invitation, not a story, so it stays out of the ItemList schema.
 *
 * Matt 12-15: bigger hero with the story's real counts, and the lead form in
 * a right-hand rail that follows the scroll and lands beside the closing
 * pitch at the bottom (so the footer form is off on this page).
 */

const PATH = "/success-stories";
const TITLE = "Success Stories: Systems We Built for Clients | Simpl";
const DESCRIPTION =
  "What our team built for clients who sell to commercial buildings, what each system reads, and how their teams use it every week.";

/* Matt 12-15: one story per service we sell, so every offer on the services
   page has proof behind it. Each card names the service it proves. Next in
   line: the field reports story, once that client is live. */
type Story = { href: string; title: string; description: string; img: keyof typeof IMG; service: { name: string; href: string }; date: string; glance: { k: string; v: string }[] };

const STORIES: Story[] = [
  {
    href: "/success-stories/noovis",
    title: STORY_HEADLINE,
    description: `${STORY_HOME.who} ${STORY_HOME.uses}`,
    img: "tradeLowVoltage",
    service: { name: `${OFFERS.growth.name}: market intelligence`, href: OFFERS.growth.href },
    date: STORY.updated,
    glance: [
      { k: "Built", v: "A private portal under their own brand, refreshed every hour." },
      { k: "Running", v: "A call list with a dated reason on every row." },
      { k: "Checked", v: `${STORY_FACTS[3].value} ${STORY_FACTS[3].label}.` },
    ],
  },
  {
    href: "/success-stories/support-line",
    title: SUPPORT_STORY_HEADLINE,
    description: "Guests who could not get online called a hotline nobody answered after hours. Now every call is answered, walked through the fix and filed as a ticket.",
    img: "opsAfterHours",
    service: { name: `${OFFERS.operations.name}: 24/7 support line`, href: "/operations/support-line" },
    date: "2026-12-15",
    glance: [
      { k: "Live in", v: "About two hours, on one video call." },
      { k: "Answers", v: "24/7, on the number guests already have." },
      { k: "Files", v: "A ticket in the client's own system in about a minute." },
    ],
  },
];

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("tradeLowVoltage"), width: IMG.tradeLowVoltage.w, height: IMG.tradeLowVoltage.h, alt: IMG.tradeLowVoltage.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("tradeLowVoltage")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

export default function SuccessStoriesHub() {
  const crumbs = [{ name: "Success Stories", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION, "CollectionPage"),
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${BRAND} success stories`,
              numberOfItems: STORIES.length,
              itemListElement: STORIES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${s.href}`, name: s.title, description: `${s.service.name}. ${s.glance.map((g) => `${g.k}: ${g.v}`).join(" ")}` })),
            },
            breadcrumb(crumbs),
          ]}
        />

        <section className="ss-hero" aria-labelledby="ss-h">
          <div className="ss-hero-bg" aria-hidden="true" />
          <div className="os-wrap ss-hero-in">
            <Crumbs items={crumbs} />
            <h1 id="ss-h" className="ss-h1">What we built, and <span className="x-hl">how our clients use it</span>.</h1>
            <p className="ss-lede">Each story covers one client: what they sell, what their system tracks, and what their team does with it every week.</p>
            <ul className="ss-stats" aria-label="From the Noovis story">
              {STORY_FACTS.map((f, i) => (
                <li key={f.label}>
                  <span className="ss-num"><CountUp value={f.value} delay={i * 160} /></span>
                  <span className="ss-num-label">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ss-body" aria-label="All success stories">
          <div className="os-wrap ss-split">
            <div className="ss-main">
              <ul className="ss-cards">
                {STORIES.map((st, i) => {
                  const im = IMG[st.img];
                  return (
                    <li key={st.href}>
                      <article className="ss-card">
                        <Link href={st.href} className="ss-card-photo" tabIndex={-1} aria-hidden="true">
                          <Image src={im.src} alt="" width={im.w} height={im.h} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 30vw" priority={i === 0} />
                        </Link>
                        <div className="ss-card-body">
                          <Link href={st.service.href} className="ss-chip">{st.service.name}</Link>
                          <h2><Link href={st.href}>{st.title}</Link></h2>
                          <p>{st.description}</p>
                          <dl className="ss-glance">
                            {st.glance.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
                          </dl>
                          <span className="ss-card-foot"><span className="b-meta">Updated {fmt(st.date)}</span><Link href={st.href} className="b-go">Read the story</Link></span>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>

              <div className="ss-end">
                <p className="ss-end-k">Your company could be the next story.</p>
                <LeadFormCopy headingId="ss-lf-h" />
              </div>
            </div>

            <aside className="ss-rail" aria-label={`Talk to the ${BRAND} team`}>
              <div className="ss-rail-in">
                <p className="ss-rail-k">Talk to our team. We reply within one business day.</p>
                <LeadFormCard idPrefix="ss" />
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
