import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { JsonLd } from "../../components/os/ui";
import { Crumbs, Photo, ReportCtas } from "../../components/os/x";
import { BRAND, CONSULT, OFFERS, ORG_REF, SITE_URL, breadcrumb, webPageLd } from "../../lib/os/site";
import { IMG, imgUrl } from "../../lib/os/images";
import { SUPPORT_STORY_FACTS, SUPPORT_STORY_HEADLINE } from "../../lib/os/stories";

/**
 * SUPPORT LINE STORY (Matt, 2026-12-15: one story per service we sell).
 * Live since Dec 15 on a client's guest hotline. Every claim comes from our
 * internal launch record. Unnamed until the client's written OK;
 * no vendors, no call counts or savings until real weekly numbers exist.
 */

const PATH = "/success-stories/support-line";
const TITLE = "Case Study: A 24/7 Support Line Live in About Two Hours | Simpl";
const DESCRIPTION =
  "How Simpl put a 24/7 support line on a managed network provider's guest hotline: live in about two hours on one call, every call turned into a ticket in their own system.";
const PUBLISHED = "2026-12-15";

const DOES = [
  "Answers every guest call, day and night, on the hotline number already printed on the Wi-Fi stickers.",
  "Finds the property by name and walks the guest through the client's approved Wi-Fi steps.",
  "Gets the caller's name and callback number on every call and reads the number back.",
  "Opens a ticket in the client's own system within about a minute, formatted the way their techs asked for it.",
  "Marks the ticket resolved when the guest is back online, and sends anything urgent straight to the client's desk.",
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { type: "article", title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("opsAfterHours"), width: IMG.opsAfterHours.w, height: IMG.opsAfterHours.h, alt: IMG.opsAfterHours.alt }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("opsAfterHours")] },
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

export default function SupportLineStory() {
  const crumbs = [{ name: "Success Stories", path: "/success-stories" }, { name: "24/7 support line", path: PATH }];
  return (
    <div className="os">
      <Header />
      <main className="os-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            breadcrumb(crumbs),
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "@id": `${SITE_URL}${PATH}#article`,
              articleSection: "Case study",
              headline: SUPPORT_STORY_HEADLINE,
              description: DESCRIPTION,
              image: [imgUrl("opsAfterHours")],
              datePublished: PUBLISHED,
              dateModified: PUBLISHED,
              mainEntityOfPage: `${SITE_URL}${PATH}`,
              author: ORG_REF,
              publisher: ORG_REF,
              about: [{ "@type": "Service", name: "24/7 support line", url: `${SITE_URL}/operations/support-line` }],
            },
          ]}
        />

        <article>
          <section className="x-phero x-panel">
            <div className="os-wrap x-phero-grid">
              <div className="x-phero-copy">
                <Crumbs items={crumbs} />
                <h1 className="os-h1">How a managed network provider put a <span className="x-hl">24/7 support line</span> on its guest hotline in about two hours.</h1>
                <p className="x-lede">
                  Guests at the campgrounds this client serves call a number on a Wi-Fi sticker when they cannot get online. After hours, nobody picked up. Now every call is answered, walked through the fix, and turned into a ticket in the client&apos;s own system.
                </p>
                <p className="os-fine">Published December 15, 2026. Written by the {BRAND} team.</p>
              </div>
              <Photo k="opsAfterHours" offset className="x-phero-photo" priority sizes="(max-width: 960px) 100vw, 46vw" caption="After hours is when guest calls used to go unanswered. Photograph for illustration." />
            </div>
          </section>

          <section className="t-results" aria-label="The support line in numbers">
            <div className="os-wrap">
              <ul className="t-results-grid t-results-grid--4">
                {SUPPORT_STORY_FACTS.map((f) => (
                  <li key={f.label}>
                    <span className="t-results-num">{f.value}</span>
                    <span className="t-results-label">{f.label}</span>
                  </li>
                ))}
              </ul>
              <p className="t-results-by">From launch day. Weekly call and time-saved numbers go here once a full week of real calls is in.</p>
            </div>
          </section>

          <section className="x-sec x-tone-graphite">
            <div className="os-wrap x-story">
              <aside className="x-story-side os-reveal" aria-label="At a glance">
                <dl>
                  <div><dt>Client</dt><dd>A managed network provider for campgrounds and senior living</dd></div>
                  <div><dt>Live since</dt><dd>December 15, 2026</dd></div>
                  <div><dt>Built on</dt><dd><Link href={OFFERS.operations.href}>{OFFERS.operations.name}</Link>, <Link href="/operations/support-line">24/7 support line</Link></dd></div>
                  <div><dt>Setup</dt><dd>One video call, no site visit</dd></div>
                </dl>
              </aside>

              <div className="x-story-body">
                <section aria-labelledby="s-before">
                  <h2 id="s-before">Before: a sticker, a code menu and an empty desk after hours.</h2>
                  <p>Each property has a Wi-Fi sticker with a hotline number. Guests called it, went through a code menu, and reached the help desk. Most of those calls follow the same few steps, but a tech still had to take each one, and after hours nobody answered at all.</p>
                </section>

                <section aria-labelledby="s-built">
                  <h2 id="s-built">What we set up: one support line that answers and writes the ticket.</h2>
                  <ul>
                    {DOES.map((s) => <li key={s}><Check size={16} aria-hidden="true" /><span>{s}</span></li>)}
                  </ul>
                </section>

                <section aria-labelledby="s-launch">
                  <h2 id="s-launch">Launch day: live in about two hours, changed on the same call.</h2>
                  <p>Our team and the client&apos;s team got on one video call. Their phone admin pointed the hotline at the new line, the first call came through within the hour, and the first ticket landed in their queue minutes later. Their techs asked for a different ticket subject, a read-back of every phone number and an updated property list. We made each change on the same call, and the next test ran clean from start to finish.</p>
                </section>

                <section aria-labelledby="s-next">
                  <h2 id="s-next">What we will add here, said plainly.</h2>
                  <p>The line has only been live since December 15. We do not publish call counts, share solved on the call or hours saved until there is a full week of real guest calls behind them. They go on this page as soon as they are in.</p>
                </section>

                <section aria-labelledby="s-you">
                  <h2 id="s-you">What the same line would do for your company.</h2>
                  <p>Any company with a support or after-hours number can run the same setup: we learn your steps, answer on your existing number, and file every call into the system your team already uses. <Link href="/operations/support-line">See the 24/7 support line</Link>, or <Link href={CONSULT.href}>talk to our team</Link>.</p>
                  <ReportCtas secondary={{ label: "See Simpl Operations", href: OFFERS.operations.href }} />
                </section>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
