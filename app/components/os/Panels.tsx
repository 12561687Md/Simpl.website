import { Shell, Tag } from "./ui";

/**
 * Sample screens. These show the SHAPE of what a client sees: a ticket, a
 * report, a morning brief. Every one is tagged "Sample screen" on the panel
 * itself, uses made-up placeholder buildings ("Example Tower"), and names no
 * real person or company. The call list is the exception: it is real public
 * records and lives in CallList.tsx.
 */

function Bar({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="os-panel-bar">
      <strong>{title}</strong>
      <span style={{ display: "inline-flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {right}
        <Tag>Sample screen</Tag>
      </span>
    </div>
  );
}

/** Who to ask for: a role only shows as proven when two sources agree. */
export function ContactPanel() {
  return (
    <Shell label="Sample screen: who to ask for">
      <Bar title="Who to ask for" />
      <ul className="os-lines">
        <li>
          <span>
            Director of Facilities
            <span className="os-lines-sub">Named on the company's staff page and on a state filing</span>
          </span>
          <span className="os-lines-end"><Tag tone="ok">Two sources agree</Tag></span>
        </li>
        <li>
          <span>
            Property manager
            <span className="os-lines-sub">Found in one directory only</span>
          </span>
          <span className="os-lines-end"><Tag tone="warn">Not proven, not shown</Tag></span>
        </li>
        <li>
          <span>
            Main office line
            <span className="os-lines-sub">From the company's own website</span>
          </span>
          <span className="os-lines-end"><Tag tone="ok">Shown</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">When we cannot prove the person, you see the company and we say so.</div>
    </Shell>
  );
}

/** A field report: numbered, paired, with the unsure line flagged for a person. */
export function ReportPanel() {
  return (
    <Shell label="Sample screen: a field report">
      <Bar title="Report 0142, ready to review" right={<Tag tone="accent">Word and PDF</Tag>} />
      <ul className="os-lines">
        <li>
          <span>
            Location 1, slab at grid C4
            <span className="os-lines-sub">Scan paired with its photo</span>
          </span>
          <span className="os-lines-end"><Tag tone="ok">Paired</Tag></span>
        </li>
        <li>
          <span>
            Location 2, wall at stair B
            <span className="os-lines-sub">Scan paired with its photo</span>
          </span>
          <span className="os-lines-end"><Tag tone="ok">Paired</Tag></span>
        </li>
        <li>
          <span>
            Location 3, slab at grid F2
            <span className="os-lines-sub">Depth note is hard to read. A person checks this one.</span>
          </span>
          <span className="os-lines-end"><Tag tone="warn">Flagged</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">On your letterhead. A person reads, edits and sends it. Nothing goes to a customer unreviewed.</div>
    </Shell>
  );
}

/** An after-hours call turned into a ticket. */
export function TicketPanel() {
  return (
    <Shell label="Sample screen: an after-hours ticket">
      <Bar title="Ticket 2087" right={<Tag tone="warn">Urgent</Tag>} />
      <div className="os-panel-pad">
        <dl className="os-kv">
          <dt>Came in</dt><dd>11:42 PM, answered on the first ring</dd>
          <dt>Caller said</dt><dd>Guest Wi-Fi is down in Building B</dd>
          <dt>Tried on the call</dt><dd>Two known fixes. Neither worked.</dd>
          <dt>Sorted as</dt><dd>Urgent, building-wide</dd>
          <dt>Next step</dt><dd>Your on-call tech was paged at 11:46 PM</dd>
        </dl>
      </div>
      <div className="os-panel-foot">Every call becomes a numbered ticket. Nothing lives in a voicemail box.</div>
    </Shell>
  );
}

/** An account pushed into the CRM the client already runs. */
export function CrmPanel() {
  return (
    <Shell label="Sample screen: pushed to your CRM">
      <Bar title="Sent to your CRM" right={<Tag tone="ok">Logged</Tag>} />
      <div className="os-panel-pad">
        <dl className="os-kv">
          <dt>Account</dt><dd>Example Tower</dd>
          <dt>Reason</dt><dd>Failed inspection in July, with the record attached</dd>
          <dt>Call note</dt><dd>Spoke with the front office. Manager is back Thursday.</dd>
          <dt>Follow-up</dt><dd>Task created for Thursday, 9:00 AM</dd>
        </dl>
      </div>
      <div className="os-panel-foot">Your team keeps the software it already knows. The notes and the next step write themselves in.</div>
    </Shell>
  );
}

/** The owner's morning brief. */
export function BriefPanel() {
  return (
    <Shell label="Sample screen: the morning brief">
      <Bar title="Morning brief, 6:30 AM" />
      <ul className="os-lines">
        <li>
          <span>
            Yesterday
            <span className="os-lines-sub">Accounts worked, conversations had, jobs closed out</span>
          </span>
        </li>
        <li>
          <span>
            Still open
            <span className="os-lines-sub">Tickets waiting on parts, quotes not yet sent</span>
          </span>
        </li>
        <li>
          <span>
            Needs you
            <span className="os-lines-sub">One quote to approve. One customer to call back.</span>
          </span>
          <span className="os-lines-end"><Tag tone="accent">2 items</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">One email. No asking five people what happened this week.</div>
    </Shell>
  );
}

/** Deadlines and renewals on one calendar. */
export function DeadlinePanel() {
  return (
    <Shell label="Sample screen: deadlines and renewals">
      <Bar title="Coming up" />
      <ul className="os-lines">
        <li>
          <span>
            Insurance certificate
            <span className="os-lines-sub">Needed for three customer packets</span>
          </span>
          <span className="os-lines-end"><Tag tone="warn">12 days</Tag></span>
        </li>
        <li>
          <span>
            Annual inspection, Example Tower
            <span className="os-lines-sub">Car 3</span>
          </span>
          <span className="os-lines-end"><Tag>21 days</Tag></span>
        </li>
        <li>
          <span>
            Service contract renewal
            <span className="os-lines-sub">Notice window opens</span>
          </span>
          <span className="os-lines-end"><Tag>45 days</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">A warning before each one, sent to the person who owns it.</div>
    </Shell>
  );
}

/** One manager, the rest of the portfolio. */
export function PortfolioPanel() {
  return (
    <Shell label="Sample screen: the rest of the portfolio">
      <Bar title="Same manager, other buildings" />
      <ul className="os-lines">
        <li>
          <span>
            Example Tower
            <span className="os-lines-sub">You serve this one</span>
          </span>
          <span className="os-lines-end"><Tag tone="ok">Customer</Tag></span>
        </li>
        <li>
          <span>
            Example Plaza
            <span className="os-lines-sub">Same management company, 4 miles away</span>
          </span>
          <span className="os-lines-end"><Tag tone="accent">Has a reason</Tag></span>
        </li>
        <li>
          <span>
            Nine more buildings
            <span className="os-lines-sub">Listed with their own reasons and records</span>
          </span>
          <span className="os-lines-end"><Tag>Open the list</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">Win one building and see every other building that owner or manager runs.</div>
    </Shell>
  );
}

/** Enterprise: the client's own name on the portal, a view per branch. */
export function PortalPanel() {
  return (
    <Shell label="Sample screen: your branded portal">
      <Bar title="Your company" />
      <ul className="os-lines">
        <li>
          <span>
            Owner view
            <span className="os-lines-sub">Every branch, sales and service together</span>
          </span>
          <span className="os-lines-end"><Tag tone="accent">All branches</Tag></span>
        </li>
        <li>
          <span>
            Branch office A
            <span className="os-lines-sub">Its own call list, tickets and morning brief</span>
          </span>
          <span className="os-lines-end"><Tag>Branch view</Tag></span>
        </li>
        <li>
          <span>
            Branch office B
            <span className="os-lines-sub">Its own call list, tickets and morning brief</span>
          </span>
          <span className="os-lines-end"><Tag>Branch view</Tag></span>
        </li>
      </ul>
      <div className="os-panel-foot">Your colors and your name on every screen, with &ldquo;Powered by Simpl&rdquo; underneath.</div>
    </Shell>
  );
}

/** Real county totals from the state's inspection records. Not a sample. */
export function InspectionStats({ title, facts, source, window, url, urlLabel }: {
  title: string;
  facts: readonly { value: string; label: string }[];
  source: string;
  window: string;
  url: string;
  urlLabel: string;
}) {
  return (
    <Shell label={title}>
      <div className="os-panel-bar">
        <strong>{title}</strong>
        <Tag tone="accent">Public record</Tag>
      </div>
      <div className="os-stats" style={{ marginTop: -1 }}>
        {facts.map((f) => (
          <div key={f.label}>
            <div className="os-stat-num">{f.value}</div>
            <div className="os-stat-label">{f.label}</div>
          </div>
        ))}
      </div>
      <div className="os-panel-foot">
        {window}. Source: {source}{" "}
        <a href={url} target="_blank" rel="noopener noreferrer">{urlLabel}</a>.
      </div>
    </Shell>
  );
}
