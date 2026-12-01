/**
 * Social proof, kept honest (2026-12-01).
 *
 * Everything here is SWITCHED OFF until it is real. Nothing renders while a
 * switch is false or a list is empty: no placeholders, no sample quotes, no
 * stars. The day a real client says something we may publish (with their
 * written okay), add it to TESTIMONIALS and flip SHOW_TESTIMONIALS to true.
 *
 * Rules for an entry:
 *  - The exact words the person wrote or said, nothing tidied into a claim.
 *  - Their name, role and company as they approve them.
 *  - A date, and where it came from (a Google review link, a signed email).
 */

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  /** Verbatim. */
  text: string;
  /** ISO date the words were given. */
  date: string;
  /** A public link (Google review, LinkedIn post), or null if from a signed email kept on file. */
  sourceUrl: string | null;
}

/** ONE LINE TO SWITCH ON. Also requires at least one entry below. */
export const SHOW_TESTIMONIALS = false;

export const TESTIMONIALS: Testimonial[] = [];

/**
 * The Google reviews slot. Switch on only with a real Google Business Profile
 * link; the rating and count are typed in from the profile on the day it is
 * switched on and re-checked before every release (never rounded up).
 */
export const GOOGLE_REVIEWS: { show: boolean; profileUrl: string; rating: number | null; count: number | null; checked: string } = {
  show: false,
  profileUrl: "",
  rating: null,
  count: null,
  checked: "",
};
