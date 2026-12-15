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
  { value: "121,035", label: "elevators across five states" },
  { value: "615,814", label: "inspection citations tracked" },
  { value: "99,908", label: "building permits tracked" },
  { value: "29,133", label: "senior living communities with 16 or more beds" },
] as const;

export const ELEVATOR_STATES = [
  { st: "New Jersey", n: "43,298" },
  { st: "Ohio", n: "38,520" },
  { st: "Maryland", n: "26,249" },
  { st: "Iowa", n: "12,229" },
  { st: "Virginia", n: "739" },
] as const;
