import { BRAND, SITE_URL } from "./site";

/**
 * The brand film slot on the homepage.
 *
 * THE FILM IS IN (v3.1, 2026-12-01): a 65 s launch film, silent on purpose (it
 * reads with the sound off; a voiceover script exists for a later cut).
 *   brand.mp4            1920x1080, H.264, no audio, faststart, about 10.6 MB.
 *   brand-poster.jpg     its first frame (the $18,587,410 hook).
 *   brand-vertical.mp4   the 9:16 cut, 1080x1920, about 8.2 MB, for phones.
 *   brand-poster-vertical.jpg
 * Act 1 is real Pexels footage (credits in public/video/CREDITS.txt) with the
 * verified numbers from records.ts; Act 2 shows Simpl's own product screens.
 * Frame 0 is the poster; the last frame is the end card, so the loop wraps.
 * Source projects: Desktop/status-video/launch-film/project-v3h and -v3v.
 *
 * Not made yet, so set to null: a full cut with sound (brand-full.mp4 and its
 * captions file). Fill in `full` and `captions` when it exists.
 *
 * The VideoObject structured data is only written once `ready` is true, so
 * search engines are never told about a video that does not exist.
 */
export const BRAND_VIDEO = {
  ready: true,

  loop: "/video/brand.mp4",
  poster: "/video/brand-poster.jpg",
  loopVertical: "/video/brand-vertical.mp4" as string | null,
  posterVertical: "/video/brand-poster-vertical.jpg" as string | null,
  full: null as string | null,
  captions: null as string | null,

  title: `${BRAND}: know who's buying first`,
  description:
    "A 65-second film: Maryland's FY2027 budget funds $18,587,410 across 8 elevator projects and the state's inspections show 624 Montgomery County elevators that failed and have not passed since; then the Simpl system that turns records like these into who to call, why now, and the record behind it.",
  /** ISO date the film was published, for example "2026-12-08". */
  uploadDate: "2026-12-01",
  /** Seconds. The loop, then the full cut. */
  loopSeconds: 65,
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
