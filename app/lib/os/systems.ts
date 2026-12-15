/**
 * "Works with what you already run." Replaces the old "platforms your business
 * wins on" logo wall.
 *
 * Text names only, no vendor logos, and no implied partnership. "Connected
 * today" is something running now. "Built during setup" is a promise to build
 * for a client, not a live integration, and the page says so in words.
 */

export interface SystemRow {
  group: string;
  today: string;
  setup: string;
}

export const SYSTEMS: SystemRow[] = [
  {
    group: "CRM",
    today: "GoHighLevel. Spreadsheets and CSV in your CRM's import format.",
    setup: "Salesforce, HubSpot, and others with an open connection.",
  },
  {
    group: "Field service and ticketing",
    today: "Our own ticket flow.",
    setup: "FieldBoss, Jira, and ServiceTitan-style tools.",
  },
  {
    group: "Phone",
    today: "An answered support line with tickets and on-call paging.",
    setup: "Your existing numbers and call routing.",
  },
  {
    group: "Documents",
    today: "Word and PDF reports on your letterhead.",
    setup: "Your shared drive and templates.",
  },
  {
    group: "Your market",
    today: "Inspections, buildings changing hands, new construction, contracts ending and funded projects.",
    setup: "What matters for your trade and state.",
  },
  {
    group: "Sign-in",
    today: "Emailed code, one login per person.",
    setup: "",
  },
];
