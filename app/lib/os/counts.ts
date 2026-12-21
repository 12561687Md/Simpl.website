/**
 * Company-wide counts from the databases our systems run on (round 4,
 * 2026-12-07). Plain totals, no client named, no per-client framing.
 * Recounted read-only on 2026-12-07:
 *  - Elevators: our elevator store (NJ 43,298, OH 38,520, MD 26,249,
 *    IA 12,229, VA 739). Iowa corrected 2026-12-11: one row per permit,
 *    dormant and pending permits hidden (was 15,056); total 123,862 -> 121,035.
 *    Source of truth: Simpl.master products/elevator-intel/README.md.
 *  - Senior living: our senior living engine, snapshot of 2026-11-29. Only
 *    communities with 16 or more beds are counted (49,816 records in all).
 *    CMS citations and fines from the same snapshot.
 *  - Permits (distinct permit numbers), organizations scored (distinct), state
 *    inspection findings, E-Rate requests and HUD-assisted housing contracts:
 *    our market intelligence database for building services, 2026-12-07.
 * Round 5 (2026-12-07): Matt asked for the four strongest only. Also on
 * record, not shown: 21,227 organizations scored, 67,914 state inspection
 * findings, 14,620 E-Rate requests, 12,309 federal fines, 2,511 HUD contracts.
 * To refresh: recount, change the value, move the date above.
 */
export const COUNTS = [
  { value: "121,035+", label: "elevators across five states" },
  { value: "615,814+", label: "inspection citations tracked" },
  { value: "99,908+", label: "building permits tracked" },
  { value: "29,133+", label: "senior living communities with 16 or more beds" },
] as const;

/**
 * PROOF the systems work for a client (Matt, 2026-12-15: "better stats... that
 * prove we can help companies and not just pull records"). All four are
 * already published on /success-stories/noovis (casestudy.ts STORY_FACTS and
 * STORY_HOW), each from Simpl's own project files (paths in Simpl.master):
 *  - 5,045: clients/noovis/NOOVIS_PLAYBOOK.md:61
 *  - 17,509: clients/noovis/RELEASE_2026-10-16.md:34
 *  - 352 with zero mismatches: clients/noovis/outbound/DEMO_2026-10-09.md:41-42
 * No sales or revenue result is claimed: none is documented yet.
 * The "5 of 5" tile was removed for good (Matt, 2026-12-15).
 */
export const PROOF = [
  { value: "5,045+", label: "organizations found for one network integrator across its six-state market" },
  { value: "17,509+", label: "scored accounts re-checked, line by line, against the proof behind each score" },
  { value: "352", label: "facts on a client's top 50 accounts checked against the originals, with zero mismatches" },
] as const;

/**
 * THE FOUR NUMBERS ON THE HOMEPAGE (Matt, 2026-12-15: bigger numerals, short
 * labels, and the "5 of 5" tile gone). Three are the scale of what our systems
 * track (COUNTS above, same recount), one is what that turned into for a
 * client (PROOF above, clients/noovis/NOOVIS_PLAYBOOK.md:61). Labels are three
 * to seven words. Change a value here only together with its source above.
 * 2026-12-20 (Matt): elevator tile swapped for something more general,
 * 21,227 organizations scored (the round 5 "on record, not shown" count above).
 */
export const HOME_STATS = [
  { value: "21,227+", label: "Organizations scored" },
  { value: "615,814+", label: "Inspection citations tracked" },
  { value: "99,908+", label: "Building permits tracked" },
  { value: "5,045+", label: "Organizations found for one client" },
] as const;

export const ELEVATOR_STATES = [
  { st: "New Jersey", n: "43,298" },
  { st: "Ohio", n: "38,520" },
  { st: "Maryland", n: "26,249" },
  { st: "Iowa", n: "12,229" },
  { st: "Virginia", n: "739" },
] as const;
