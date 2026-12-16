/**
 * Support line story facts (Matt, 2026-12-15). Every claim comes from our
 * internal launch record. Client unnamed until its written OK; no call
 * counts or savings until a full week of real calls is in.
 */
export const SUPPORT_STORY_HEADLINE = "How a managed network provider put a 24/7 support line on its guest hotline in about two hours";

export const SUPPORT_STORY_FACTS = [
  { value: "~2 hours", label: "from the first ask to live calls, on one video call" },
  { value: "24/7", label: "answering, on the number guests already have" },
  { value: "~1 min", label: "from hang-up to a ticket in the client's own system" },
  { value: "0", label: "site visits or new phone numbers needed" },
] as const;
