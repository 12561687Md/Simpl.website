import { BRAND, SITE_URL } from "./site";

/**
 * The brand film slot on the homepage.
 *
 * THE FILM IS IN (v2.1, 2026-12-01): public/video/brand.mp4, 40 s, 1920x1080,
 * H.264, no audio track, faststart, about 7.6 MB. Silent on purpose; it reads
 * with the sound off. Real footage from Pexels (free license, credits in
 * public/video/CREDITS.txt), graded to the brand, with every number from
 * records.ts (checked November 30, 2026). Frame 0 is the poster
 * (brand-poster.jpg); the last frame is the Simpl end card, so the loop wraps.
 * Source project: Desktop/status-video/launch-film/project-v2 (HyperFrames).
 *
 * Not made yet, so set to null: a 9:16 phone cut and a full cut with sound.
 * To add one later, put the file in public/video/ and fill in its field:
 *   brand-vertical.mp4 + brand-poster-vertical.jpg   1080x1920, for phones.
 *   brand-full.mp4 + brand-full.en.vtt               the full cut with sound.
 *
 * The VideoObject structured data is only written once `ready` is true, so
 * search engines are never told about a video that does not exist.
 */
export const BRAND_VIDEO = {
  ready: true,

  loop: "/video/brand.mp4",
  poster: "/video/brand-poster.jpg",
  loopVertical: null as string | null,
  posterVertical: null as string | null,
  full: null as string | null,
  captions: null as string | null,

  title: `${BRAND}: who to call, why now, and the record behind it`,
  description:
    "A 40-second film: Maryland's FY2027 budget funds $18,587,410 across 8 elevator projects, the state's inspections show 624 Montgomery County elevators that failed and have not passed since, and Simpl turns records like these into who to call, why now, and the record behind it.",
  /** ISO date the film was published, for example "2026-12-08". */
  uploadDate: "2026-12-01",
  /** Seconds. The loop, then the full cut. */
  loopSeconds: 40,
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
