import type { Metadata } from "next";
import { Check } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ReportFlow from "../components/report/ReportFlow";
import { FaqList } from "../components/os/Sections";
import { JsonLd } from "../components/os/ui";
import { Photo } from "../components/os/x";
import { BRAND, SITE_URL, breadcrumb, serviceLd, webPageLd } from "../lib/os/site";
import { faqLd, type Faq } from "../lib/os/faq";
import { bookingUrl } from "../lib/os/booking";
import { CATALOG_CHECKED } from "../lib/os/report-catalog";
import { RECORDS_CHECKED } from "../lib/os/records";
import { imgUrl } from "../lib/os/images";
import "../report.css";

/**
 * /report: the free market report, the site's main conversion page (Matt,
 * 2026-12-01). Every "Get my market report" button reaches it through
 * REPORT.href in app/lib/os/site.ts.
 *
 * The landing copy and the FAQ are server-rendered and indexable. The report
 * itself only exists in the visitor's browser after the form is sent: it has
 * no address of its own, nothing about it is stored, and it is marked
 * data-nosnippet. The FAQPage schema is built from the same list the page shows.
 */

const PATH = "/report";
const TITLE = "Free Market Report for Building Service Companies | Simpl";
const DESCRIPTION =
  "See the public records that show buildings in your state are ready to buy, what your website tells a buyer, and three first moves. Opens instantly, free.";
const H1 = "Your free market report, open the moment you ask.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, images: [{ url: imgUrl("recordsFileCabinet"), alt: "An open drawer of a steel filing cabinet packed with index cards" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [imgUrl("recordsFileCabinet")] },
};

const INSIDE = [
  { t: "Your market on the public record", p: "Which public records in your state and trade show a building has a dated reason to buy, who publishes each one and how often it updates." },
  { t: "Your business online", p: "Site health, search basics, your Google listing and social profiles, read from your website when you ask." },
  { t: "Positioning and marketing audit", p: "Does your homepage say who you serve, where, why you, with proof and one clear next step? Every answer quotes your own page." },
  { t: "Three first moves", p: "What we would do first, taken only from what the report found." },
  { t: "A sales audit, if you want it", p: "Six questions about how your team works, answered in about four minutes and labeled as your own answers." },
];

const REPORT_FAQS: Faq[] = [
  {
    id: "report-what",
    group: "what-simpl-does",
    q: "What is in the free Simpl market report?",
    a: "Four sections built for your trade and state: the public records that show a building has a dated reason to buy, what your website and Google listing show a buyer, a positioning and marketing audit of your homepage with quotes from it, and three first moves taken from those findings. An optional six-question sales audit is at the end.",
  },
  {
    id: "report-when",
    group: "what-simpl-does",
    q: "How fast do I get the report?",
    a: "It opens on the page the moment you send the form, with no waiting for a person and no emailed link. The public-record section is ready at once. The scan of your website and the read of your homepage usually finish within a minute and fill in as they do. If either cannot finish, the report says so and shows the rest.",
  },
  {
    id: "report-sources",
    group: "data-and-proof",
    q: "Where does the market report's data come from?",
    a: "From three places, and the report says which on every line: public agency records that Simpl has opened and checked, a scan of your website run when you ask, and a read of your homepage's own text, quoted. Your answers to the optional sales audit are labeled as yours.",
  },
  {
    id: "report-estimates",
    group: "data-and-proof",
    q: "Is anything in the report estimated?",
    a: "No. There are no scores, rankings, competitor lists, traffic or revenue estimates. Where Simpl has verified counts, such as Maryland's elevator records, they are shown with a link to the record. Where we have no verified data for your state or trade, the report says exactly that and shows which records exist to be read.",
  },
  {
    id: "report-details",
    group: "terms-and-security",
    q: "What do you do with my details?",
    a: "Your name, work email, phone, role, company and website go to the Simpl team so we can follow up about your report, and nowhere else. We never sell or share them. The report itself is not stored: print it or save it as a PDF to keep it.",
    links: [{ href: "/privacy#report", label: "Our privacy policy" }],
  },
  {
    id: "report-call",
    group: "working-with-simpl",
    q: "What happens on the live walkthrough?",
    a: "You see a working Simpl demo built on your trade and territory, and we walk through a full business, sales, marketing and positioning audit of your company together. You book it from the end of your report. There is no price talk until you ask for one.",
  },
];

const SERVICE_DESCRIPTION =
  "A free market report for B2B companies that sell to commercial buildings: the public records in your state and trade that show a building is ready to buy, a read of your website and Google listing, a positioning and marketing audit of your homepage, and three first moves.";

export default function ReportPage() {
  const intro = (
    <>
      <p className="os-cat">Free market report</p>
      <h1 className="os-h1 rp-gate-h1">{H1}</h1>
      <p className="os-lead">
        Tell us your trade and territory. Your report opens on this page as soon as you send the form, built from public records and a live read of your website.
      </p>
      <ul className="rp-inside">
        {INSIDE.map((x) => (
          <li key={x.t}>
            <span aria-hidden="true"><Check size={16} strokeWidth={2.5} /></span>
            <div><strong>{x.t}</strong><p>{x.p}</p></div>
          </li>
        ))}
      </ul>
    </>
  );

  const after = (
    <>
      <section className="x-sec x-tone-graphite" aria-labelledby="rp-honest-h">
        <div className="os-wrap rp-honest">
          <div className="os-reveal">
            <h2 id="rp-honest-h" className="os-h2">Every line comes from somewhere you can check.</h2>
            <p className="x-lede">
              Agency pages in the report were opened {CATALOG_CHECKED}; the Maryland counts were recounted {RECORDS_CHECKED}. Your website is read when you ask, and every positioning finding quotes your own page. If we cannot tell, the report says so.
            </p>
            <ul className="rp-rules">
              <li><strong>No estimates.</strong> No scores, ranks, competitors, traffic or revenue guesses.</li>
              <li><strong>No guesses about your state.</strong> No verified data for your trade there? The report says exactly that.</li>
              <li><strong>Your answers stay yours.</strong> The sales audit is labeled as your own numbers.</li>
            </ul>
          </div>
          <Photo k="recordsFileCabinet" className="rp-honest-photo" sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
      </section>

      <section className="x-sec x-tone-ink" aria-labelledby="rp-faq-h">
        <div className="os-wrap os-wrap--narrow">
          <div className="x-head os-reveal">
            <h2 id="rp-faq-h" className="os-h2">Questions about the free market report.</h2>
          </div>
          <FaqList items={REPORT_FAQS} />
        </div>
      </section>
    </>
  );

  return (
    <div className="os">
      <Header />
      <main className="os-main rp-main">
        <JsonLd
          data={[
            webPageLd(PATH, TITLE, DESCRIPTION),
            serviceLd({ name: `${BRAND} Free Market Report`, promise: "See which buildings in your market have a reason to buy, and what your website tells them.", href: PATH }, SERVICE_DESCRIPTION, imgUrl("recordsFileCabinet").replace(SITE_URL, "")),
            faqLd(REPORT_FAQS, PATH),
            breadcrumb([{ name: "Free market report", path: PATH }]),
          ]}
        />
        <ReportFlow bookingUrl={bookingUrl()} intro={intro} after={after} />
      </main>
      <Footer showLeadForm={false} />
    </div>
  );
}
