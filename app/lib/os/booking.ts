/**
 * The "book a call" calendar link (Simpl's CRM calendar share link).
 *
 * BOOKING_URL in the host's environment overrides it. When it is not set, the
 * public calendar share link below is used (2026-12-17: the env var was never
 * set in production, so /get-started, /report and the confirmation email were
 * showing "we will email you two times" instead of a booking button). Only https links are
 * ever used, so a bad value cannot turn the button into something else.
 *
 * SERVER ONLY: read this in a server component or route and pass the result
 * down. The link is not a secret, but keeping the read on the server means one
 * place decides what the button opens.
 */
export const DEFAULT_BOOKING_URL = "https://calendar.app.google/tcU6fbWgs8kvdVcS9";

export function bookingUrl(): string | null {
  const raw = (process.env.BOOKING_URL || process.env.NEXT_PUBLIC_BOOKING_URL || DEFAULT_BOOKING_URL).trim();
  try {
    const u = new URL(raw);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}
