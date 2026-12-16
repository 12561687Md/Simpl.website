import { LeadFormCard } from "./LeadForm";

/**
 * The lead form as a slim rail on the right of an article (Matt, 2026-12-16):
 * blog posts and success stories. It rides the scroll the whole way down and
 * stops at the end of the article. Hidden under 1100px, where the form above
 * the footer covers it.
 */
export default function FormRail({ idPrefix = "rail" }: { idPrefix?: string }) {
  return (
    <aside className="os fr-rail" aria-label="Talk to our team">
      <div className="fr-rail-in">
        <p className="fr-rail-k">Talk to our team. We reply within one business day.</p>
        <LeadFormCard idPrefix={idPrefix} />
      </div>
    </aside>
  );
}
