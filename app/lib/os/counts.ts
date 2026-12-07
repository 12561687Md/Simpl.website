/**
 * Company-wide counts from the databases our systems run on (round 4,
 * 2026-12-07). Plain totals, no client named, no per-client framing.
 * Recounted read-only on 2026-12-07:
 *  - Elevators: our elevator store, Ohio added 2026-12-07 (NJ 43,298, OH 38,520,
 *    MD 26,249, IA 15,056, VA 739).
 *  - Senior living: our senior living engine, snapshot of 2026-11-29. Only
 *    communities with 16 or more beds are counted (49,816 records in all).
 *    CMS citations and fines from the same snapshot.
 *  - Permits (distinct permit numbers), organizations scored (distinct), state
 *    inspection findings, E-Rate requests and HUD-assisted housing contracts:
 *    our market intelligence database for building services, 2026-12-07.
 * To refresh: recount, change the value, move the date above.
 */
export const COUNTS = [
  { value: "123,862", label: "elevators across five states" },
  { value: "29,133", label: "senior living communities with 16 or more beds" },
  { value: "615,814", label: "federal inspection citations" },
  { value: "99,908", label: "building permits tracked" },
  { value: "21,227", label: "organizations scored and ranked" },
  { value: "67,914", label: "state inspection findings" },
  { value: "14,620", label: "E-Rate funding requests read" },
  { value: "12,309", label: "federal fines on record" },
  { value: "2,511", label: "federal housing contracts tracked to their end dates" },
] as const;

export const ELEVATOR_STATES = [
  { st: "New Jersey", n: "43,298" },
  { st: "Ohio", n: "38,520" },
  { st: "Maryland", n: "26,249" },
  { st: "Iowa", n: "15,056" },
  { st: "Virginia", n: "739" },
] as const;
