import { BRAND, SITE_URL } from "./site";

/**
 * The brand film slot on the homepage.
 *
 * THE FILM IS NOT MADE YET. Until it is, `ready` stays false and the homepage
 * shows a coded poster in the same box, so nothing is broken and nothing jumps
 * when the real file arrives.
 *
 * TO SWITCH IT ON (one change, after the files are in place):
 *   1. Put the files in public/video/ with exactly these names:
 *        brand.mp4            the hero loop. 16:9, 1920x1080, H.264, no audio
 *                             track, 15 to 25 seconds, cut so the last frame
 *                             meets the first. Aim for under 6 MB.
 *        brand-poster.jpg     1920x1080, the loop's first frame.
 *      Optional, set the matching field below to null if you skip one:
 *        brand-vertical.mp4   the same loop cut 9:16, 1080x1920, for phones.
 *        brand-poster-vertical.jpg   1080x1920.
 *        brand-full.mp4       the full cut with sound, 16:9, 45 to 60 seconds.
 *        brand-full.en.vtt    captions for the full cut (WebVTT).
 *   2. Fill in `uploadDate` and the two durations below.
 *   3. Set `ready` to true.
 *
 * The VideoObject structured data is only written once `ready` is true, so
 * search engines are never told about a video that does not exist.
 */
export const BRAND_VIDEO = {
  ready: false,

  loop: "/video/brand.mp4",
  poster: "/video/brand-poster.jpg",
  loopVertical: "/video/brand-vertical.mp4" as string | null,
  posterVertical: "/video/brand-poster-vertical.jpg" as string | null,
  full: "/video/brand-full.mp4" as string | null,
  captions: "/video/brand-full.en.vtt" as string | null,

  title: `${BRAND}: one system that finds the work and takes the busywork`,
  description:
    "A short film on what a Simpl system does for a B2B service company: it finds the accounts with a reason to buy now, and it takes the reports, calls and follow-ups off the team.",
  /** ISO date the film was published, for example "2026-12-08". */
  uploadDate: "",
  /** Seconds. The loop, then the full cut. */
  loopSeconds: 0,
  fullSeconds: 0,
};

function iso8601(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `PT${Math.floor(s / 60)}M${s % 60}S`;
}

/** Null until the film exists. Never describes a file that is not there. */
export function brandVideoLd() {
  const v = BRAND_VIDEO;
  if (!v.ready || !v.uploadDate) return null;
  const main = v.full || v.loop;
  const seconds = v.full ? v.fullSeconds : v.loopSeconds;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: [`${SITE_URL}${v.poster}`],
    uploadDate: v.uploadDate,
    contentUrl: `${SITE_URL}${main}`,
    ...(seconds > 0 ? { duration: iso8601(seconds) } : {}),
    publisher: { "@type": "Organization", name: BRAND, url: SITE_URL },
  };
}

export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
