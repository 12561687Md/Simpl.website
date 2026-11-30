import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTA } from "../lib/os/site";

/**
 * The closing band, rendered above the footer on every page that does not opt
 * out. One headline, the one primary button, and the live sample as a text
 * link. It replaced the embedded contact form and its "Fix my business" label.
 *
 * "By the next business day" is a delivery promise: someone has to send that
 * plan. It matches the reply window the site already commits to. If that ever
 * stops being true, change the line here, not the reality.
 */
export default function PreFooterCTA(_props: { sourcePage?: string }) {
  return (
    <section className="os os-close" aria-labelledby="os-close-h">
      <div className="os-wrap">
        <div className="os-close-inner os-reveal">
          <div>
            <h2 id="os-close-h" className="os-h2">Four minutes now. A build plan by the next business day.</h2>
            <p className="os-lead">{CTA.primary.under}</p>
          </div>
          <div className="os-close-actions">
            <Link href={CTA.primary.href} className="os-btn">
              {CTA.primary.label}
              <span className="os-btn-arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
            </Link>
            <Link href={CTA.secondary.href} className="os-textlink">
              {CTA.secondary.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
