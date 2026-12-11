import { CloseBand } from "./os/x";

/**
 * The closing band above the footer on every page that does not opt out: a
 * photograph, one question, the report button. Pages can pass their own
 * question through Footer's `close` prop.
 */
export default function PreFooterCTA({ title, text }: { sourcePage?: string; title?: string; text?: string }) {
  return (
    <div className="os">
      <CloseBand title={title} text={text} />
    </div>
  );
}
