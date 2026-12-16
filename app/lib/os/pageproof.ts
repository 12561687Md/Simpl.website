/**
 * Proof lines and "built for" lines for the service pages (round 8, 2026-12-08,
 * docs/research/SERVICE_PAGE_PLAYBOOK.md A1, B3, D1). Every proof line is taken
 * from lib/os/casestudy.ts, which carries the source of each fact. Matt (12-08):
 * name Noovis "a little bit", so each page names it once, here in the proof
 * line, and every other reference on the page stays generic.
 */
import { STORY_FACTS } from "./casestudy";
import type { Proof } from "../../components/os/Offer";

const STORY = "/success-stories/noovis";
const READ = "Read the success story";

const fact = (v: string) => {
  const f = STORY_FACTS.find((x) => x.value.replace(/\+$/, "") === v.replace(/\+$/, ""));
  if (!f) throw new Error(`pageproof: no story fact ${v}`);
  return { value: f.value, label: f.label };
};

export const PROOF_GROWTH: Proof = {
  text: "Running today: Noovis, a Maryland network integrator, works a six-state market from a private portal we built and run.",
  facts: [fact("5,045"), fact("352")],
  href: STORY,
  label: READ,
};

export const PROOF_OPERATIONS: Proof = {
  text: "Every client system gets a release each week. In one October round Noovis' team asked for five changes, and all five shipped that week.",
  href: STORY,
  label: READ,
};

export const PROOF_ENTERPRISE: Proof = {
  text: "Running today: Noovis, a Maryland network integrator, works from a private portal under its own brand, at its own address, with printed briefs in its own colors.",
  href: STORY,
  label: READ,
};

/** Live modules only: what the running system does today (casestudy STORY_LIVE). */
export const PROOF_MODULE: Record<string, Proof> = {
  "market-intelligence": { text: "Running today: one map of a six-state market, with permits, contracts and outages in layers, for Noovis, a Maryland network integrator.", href: STORY, label: READ },
  "buying-signals": { text: "Running today: every account on the call list at Noovis, a Maryland network integrator, carries a dated reason and the proof behind it.", href: STORY, label: READ },
  "call-lists": { text: "Running today: reps at Noovis, a Maryland network integrator, prep each call from one printable page: who decides, how to open, and the next move.", href: STORY, label: READ },
};

export const FOR_WHO = {
  growth: "Built for owners and sales leads at elevator, fire and life safety, low-voltage, security, HVAC, concrete scanning and senior living supply companies.",
  operations: "Built for field and building service companies whose office and techs lose hours every week to paperwork, phone tag and chasing dates.",
  enterprise: "Built for elevator, fire and life safety, low-voltage, security, HVAC and concrete scanning companies with several offices or brands, a sales team and a service desk.",
} as const;

/** Three objection questions per module page (playbook A5, C5). Ids from lib/os/faq.ts. */
export const MODULE_FAQ: Record<string, string[]> = {
  "market-intelligence": ["what-we-know", "how-current", "which-states"],
  "buying-signals": ["buying-signals", "is-any-of-it-made-up", "competitor-same-data"],
  "call-lists": ["call-list-each-morning", "right-contact", "lead-list-vs-simpl"],
  "crm-follow-up": ["change-crm", "automation-people", "data-safe"],
  "account-expansion": ["client-lists", "who-sees-data", "how-current"],
  "morning-briefs": ["what-operations-automates", "change-crm", "how-long"],
  "field-reports": ["field-reports", "automation-people", "how-long"],
  "support-line": ["support-line", "automation-people", "support"],
  "renewal-calendars": ["what-operations-automates", "change-crm", "improvements"],
};

/** The same "built for" line, as a schema.org audience (no "Built for"). */
export const audienceOf = (line: string) => line.replace(/^Built for /, "").replace(/\.$/, "");
