/**
 * The "book a call" calendar link (Simpl's CRM calendar share link).
 *
 * Set BOOKING_URL in the host's environment to the calendar's https share link.
 * Until it is set, the next-steps screen and the confirmation email say "we
 * will email you two times" instead of showing a button. Only https links are
 * ever used, so a bad value cannot turn the button into something else.
 *
 * SERVER ONLY: read this in a server component or route and pass the result
 * down. The link is not a secret, but keeping the read on the server means one
 * place decides what the button opens.
 */
export function bookingUrl(): string | null {
  const raw = (process.env.BOOKING_URL || process.env.NEXT_PUBLIC_BOOKING_URL || "").trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}
