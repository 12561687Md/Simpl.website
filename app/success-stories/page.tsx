import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { JsonLd } from "../components/os/ui";
import { Crumbs } from "../components/os/x";
import { BRAND, CONSULT, SITE_URL, breadcrumb, webPageLd } from "../lib/os/site";
import { STORY, STORY_FACTS, STORY_HEADLINE, STORY_HOME } from "../lib/os/casestudy";
import { IMG, imgUrl } from "../lib/os/images";
import "../blog.css";

/**
 * SUCCESS STORIES HUB (round 6, 2026-12-07). Laid out like the blog index:
 * one card per story. Noovis is the only story today; add the next one to
 * STORIES and it takes the lead slot or joins the grid. The "your company"
 * card is an invitation, not a story, so it stays out of the ItemList schema.
 */

const PATH = "/success-stories";
const TITLE = "Success Stories: Systems We Built for Clients | Simpl";
const DESCRIPTION =
  "What our team built for clients who sell to commercial buildings, what each system reads, and how their teams use it every week.";

/* Round 8 (playbook C2, NN/g): each story card reads Challenge, What we built,
   Results, so a buyer can compare stories at a glance. Facts from casestudy.ts. */
type Story = { href: string; title: string; description: string; img: keyof typeof IMG; tag: string; date: string; glance?: { k: string; v: string }[] };

const STORIES: Story[] = [
  {
    href: "/success-stories/noovis",
    title: STORY_HEADLINE,
    description: `${STORY_HOME.who} ${STORY_HOME.uses}`,
    img: "tradeLowVoltage",
    tag: "Network and low-voltage",
    date: STORY.updated,
    glance: [
      { k: "The challenge", v: "Sales cycles of six to eighteen months across six states, won through relationships, referrals and public bids." },
      { k: "What we built", v: "A private portal under their own brand, at their own address, read from public records." },
      { k: "Running today", v: "A call list with a dated reason on every row, call prep on one page, and a release every week." },
      { k: "Checked", v: `${STORY_FACTS[3].value} ${STORY_FACTS[3].label}.` },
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
  const [lead, ...rest] = STORIES;
  const leadImg = IMG[lead.img];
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
              itemListElement: STORIES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${s.href}`, name: s.title, description: s.glance ? s.glance.map((g) => `${g.k}: ${g.v}`).join(" ") : s.description })),
            },
            breadcrumb(crumbs),
          ]}
        />

        <section className="x-phero x-panel b-hero">
          <div className="os-wrap">
            <div className="x-phero-copy" style={{ maxWidth: 860 }}>
              <Crumbs items={crumbs} />
              <span className="x-pill">Success stories</span>
              <h1 className="os-h1">What we built, and <span className="x-hl">how our clients use it</span>.</h1>
              <p className="x-lede">Each story covers one client: what they sell, the records their system reads, and what their team does with it every week.</p>
            </div>
          </div>
        </section>

        <section className="x-sec--tight x-tone-ink b-list" aria-label="All success stories">
          <div className="os-wrap">
            <Link href={lead.href} className="b-lead">
              <div className="b-lead-photo"><Image src={leadImg.src} alt={leadImg.alt} width={leadImg.w} height={leadImg.h} sizes="(max-width: 900px) 100vw, 55vw" priority /></div>
              <div className="b-lead-body">
                <span className="b-meta"><span className="b-tag">{lead.tag}</span>Updated {fmt(lead.date)}</span>
                <h2>{lead.title}</h2>
                <p>{lead.description}</p>
                {lead.glance ? (
                  <dl className="b-glance">
                    {lead.glance.map((g) => (
                      <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>
                    ))}
                  </dl>
                ) : null}
                <span className="b-go">Read the story</span>
              </div>
            </Link>

            <ul className="b-grid">
              {rest.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="b-card">
                    <div className="b-card-body">
                      <span className="b-meta"><span className="b-tag">{s.tag}</span>Updated {fmt(s.date)}</span>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
              <li>
                <Link href={CONSULT.href} className="b-card b-card--next">
                  <div className="b-card-body">
                    <span className="b-meta"><span className="b-tag">Next story</span></span>
                    <h3>Your company could be the next story.</h3>
                    <p>Tell us what you sell and where. We will show you which buildings in your market are ready to buy.</p>
                    <span className="b-go">{CONSULT.label}</span>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
