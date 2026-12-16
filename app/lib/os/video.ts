import { BRAND, SITE_URL } from "./site";

/**
 * The brand film slot on the homepage.
 *
 * 2026-12-16, v3.7 (Matt: "remove the simpl logo reveal at 33 seconds", then cut the client story and
 * homepage screens, put the why card on handshake footage, and let the outro's heartbeat line run
 * edge to edge): 54.4 s. The mid-film wordmark beat is gone (the clouds H1 cross-fades in at 32.0),
 * the "THAT'S WHY COMPANIES CHOOSE" + wordmark card sits on graded Pexels footage of a handshake
 * (36.2-39.6), two site screens follow (call list, numbers; 39.6-48.0), then the outro. The music
 * is the same bed re-cut to fit.
 *   brand.mp4          launch-film/final/simpl-launch-film-v3.7-1920x1080-web.mp4
 *   brand-vertical.mp4 simpl-launch-film-v3.7-720x1280-web.mp4; posters frame 0 (unchanged opening).
 * Source projects: launch-film/project-v37h and -v37v, built by tools/brand_reveal/
 * film_v37_make.py + film_v37.py in the Simpl repo.
 *
 * Before that, 2026-12-16, v3.6 (Matt: "around the 35 to 40 second mark ... that's why companies choose
 * Simpl. Just put Simpl and then black ... from 40 to 50 the screenshots need to be better ...
 * make it look premium"; and the outro's ECG line "stops at the P"): v3.5 with a new card at
 * 39.0-42.4 ("THAT'S WHY COMPANIES CHOOSE", then the wordmark alone on black), the eight
 * dashboard captures replaced by four big screens of this site (captured at 2x, in a dark
 * browser or phone frame, no tint) from 42.4 to 59.6, and the outro's ECG line now ending
 * right after the pulse I. Same music, same 66.0 s.
 *   brand.mp4          launch-film/final/simpl-launch-film-v3.6-1920x1080-web.mp4
 *   brand-vertical.mp4 simpl-launch-film-v3.6-720x1280-web.mp4; posters frame 0 (unchanged opening).
 * Source projects: launch-film/project-v36h and -v36v, built by tools/brand_reveal/
 * film_v36_make.py + film_v36.py in the Simpl repo.
 *
 * Before that, 2026-12-15 night, v3.5 (Matt: "should just be straight music and no voiceover ...
 * the subtitles need to be more aggressive ... the simpl outro is also the old one"):
 * a music-only track (synthesized for the film, no voice), every caption uppercase,
 * heavy and punched in word by word, and a new outro: an ECG line spikes into the
 * pulse I of the current wordmark, the dot lands, then "The Growth & Automation
 * Partner for Commercial Services". 66.0 s.
 *   brand.mp4          1920x1080, H.264 + AAC, faststart (launch-film/final/
 *                      simpl-launch-film-v3.5-1920x1080-web.mp4)
 *   brand-vertical.mp4 720x1280, the 9:16 cut (simpl-launch-film-v3.5-720x1280-web.mp4)
 *   posters            frame 0 of each cut (re-exported; the opening shade is darker).
 * Source projects: Desktop/status-video/launch-film/project-v35h and -v35v, built by
 * tools/brand_reveal/film_v35_make.py + music_v35.py + film_v35.py in the Simpl repo.
 *
 * Before that, 2026-12-15 (Matt: "put the simpl launch video in that section, with all the new
 * shit"): the site now plays the newest cut, v3.4-reveal, which is v3.4 with the
 * new radar brand reveal as its ending and the film's sound track (the player
 * starts muted; sound only plays when the visitor turns it on).
 *   brand.mp4          1920x1080, H.264 + AAC, faststart, from
 *                      launch-film/final/simpl-launch-film-v3.4-reveal-1920x1080-master.mp4
 *   brand-vertical.mp4 the 9:16 reveal cut (720x1280) for phones.
 * Frame 0 is unchanged, so both posters still match.
 *
 * Before that: v3.4, 2026-12-14: v3.3 with the record screen's source heading masked;
 * v3.3 = v3.1 of 2026-12-01 with three lines re-cut so it
 * never says how we get our information: "5,056 elevators in Montgomery County",
 * "The proof behind it" twice): a 65 s launch film, silent on purpose (it reads
 * with the sound off; a voiceover script exists for a later cut).
 *   brand.mp4            1920x1080, H.264, no audio, faststart, about 10.4 MB.
 *   brand-poster.jpg     its first frame (the $18,587,410 hook).
 *   brand-vertical.mp4   the 9:16 cut, 1080x1920, about 8.2 MB, for phones.
 *   brand-poster-vertical.jpg
 * Act 1 is real Pexels footage (credits in public/video/CREDITS.txt) with the
 * verified numbers from records.ts; Act 2 shows Simpl's own product screens.
 * Frame 0 is the poster; the last frame is the end card, so the loop wraps.
 * Source projects: Desktop/status-video/launch-film/project-v34h and -v34v.
 *
 * Not made yet, so set to null: a full cut with sound (brand-full.mp4 and its
 * captions file). Fill in `full` and `captions` when it exists.
 *
 * The VideoObject structured data is only written once `ready` is true, so
 * search engines are never told about a video that does not exist.
 */
export const BRAND_VIDEO = {
  ready: true,

  /**
   * 2026-12-16 (Matt: "until someone clicks on it i want you to only play the section with the
   * clouds background"): the muted loop is only the clouds headline (film 32.25-36.15, no audio);
   * a click plays the full film from the start with sound.
   */
  loop: "/video/brand-clouds.mp4",
  poster: "/video/brand-clouds-poster.jpg",
  loopVertical: "/video/brand-clouds-vertical.mp4" as string | null,
  posterVertical: "/video/brand-clouds-poster-vertical.jpg" as string | null,
  full: "/video/brand.mp4" as string | null,
  fullVertical: "/video/brand-vertical.mp4" as string | null,
  captions: null as string | null,

  title: `${BRAND}: the Growth & Automation Partner for Commercial Services`,
  description:
    "A 54-second film: Maryland's FY2027 budget funds $18,587,410 across 8 elevator projects and 624 Montgomery County elevators failed and have not passed since; then the Simpl system that turns moments like these into who to call, why now, and the proof behind it, ending on the Simpl wordmark. Music only, no voice; every line is on screen.",
  /** What is in the poster frame, for anyone who cannot see it. */
  posterAlt:
    "Looking up at skyscrapers into the clouds, under the words Simpl: the #1 automation and intelligence platform businesses use to scale cleanly",
  /**
   * The film's on-screen lines, in order. Its sound is music only, no spoken
   * words, so this is the whole message: shown under the film as its text version
   * and written into the VideoObject. Keep it in step with the cut.
   */
  transcript: [
    "Maryland's FY2027 budget funds $18,587,410 across 8 elevator projects. All funded this fiscal year.",
    "A funded need, with a date on it.",
    "$8,477,414.05: Fort Detrick, Building 8100. Contract signed July 30, 2026 to modernize elevators 1 through 12.",
    "5,056 elevators in Montgomery County. 624 failed their newest inspection and have not passed since. 353 properties hold those 624 elevators. 127 of them failed on two or more days this year.",
    "Who to call. Why now. The proof behind it.",
    "Simpl: the #1 automation and intelligence platform businesses use to grow sales, run efficiently and scale cleanly.",
    "That's why companies choose Simpl.",
    "Your call list, every morning. Every building, tracked.",
    "A heartbeat line spikes into the Simpl wordmark: the Growth & Automation Partner for Commercial Services.",
  ],
  /** ISO date the film was published, for example "2026-12-08". */
  uploadDate: "2026-12-16",
  /** Seconds. The loop, then the full cut. */
  loopSeconds: 3.9,
  fullSeconds: 54.4,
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
    transcript: v.transcript.join(" "),
    publisher: { "@type": "Organization", name: BRAND, url: SITE_URL },
  };
}

export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
