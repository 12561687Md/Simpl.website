/**
 * The eight shared problems as tappable picks (the "Build your system" picker
 * and the audit, which reads ?picks=... so a visitor never answers twice).
 *
 * `state` is honest about what exists: "ready" pieces are built, "built-with-you"
 * pieces are built for a client during setup.
 *
 * Safe to import from client components: there is nothing private here.
 */

export interface SystemPick {
  id: string;
  problem: string;
  piece: string;
  offer: "Growth" | "Operations";
  state: "ready" | "built-with-you";
}

export const PICKS: SystemPick[] = [
  { id: "who-to-call", problem: "My reps don't know who to call today.", piece: "A morning call list with the reason and the record", offer: "Growth", state: "ready" },
  { id: "right-person", problem: "We can't find the right person at the account.", piece: "Contacts shown only when two sources agree", offer: "Growth", state: "ready" },
  { id: "reports", problem: "Every job turns into a report I write at night.", piece: "Field reports written for a person to review", offer: "Operations", state: "ready" },
  { id: "after-hours", problem: "After-hours calls go nowhere.", piece: "An answered line that turns every call into a ticket", offer: "Operations", state: "ready" },
  { id: "follow-ups", problem: "Follow-ups get forgotten. The CRM is always behind.", piece: "Accounts, notes and next tasks pushed into your CRM", offer: "Growth", state: "ready" },
  { id: "what-happened", problem: "I ask five people what happened this week.", piece: "A morning brief by email for the owner", offer: "Operations", state: "ready" },
  { id: "deadlines", problem: "Renewals and inspections sneak up on us.", piece: "One calendar for contracts, inspections and certificates", offer: "Operations", state: "built-with-you" },
  { id: "portfolio", problem: "We serve one of their buildings and never hear about the other eleven.", piece: "The rest of every customer's portfolio", offer: "Growth", state: "ready" },
];

const IDS = new Set(PICKS.map((p) => p.id));

/** Read ?picks=a,b,c safely: only known ids survive. */
export function parsePicks(raw: string | null | undefined): SystemPick[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const out: SystemPick[] = [];
  for (const id of raw.split(",").slice(0, 16)) {
    const t = id.trim();
    if (IDS.has(t) && !seen.has(t)) {
      seen.add(t);
      out.push(PICKS.find((p) => p.id === t)!);
    }
  }
  return out;
}
