"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BRAND_VIDEO, clock } from "../../lib/os/video";
import { IMG } from "../../lib/os/images";

/**
 * The brand film on the homepage.
 *
 * Two cuts, two behaviors:
 *   - The AMBIENT loop plays muted, inline and looping, like a moving poster.
 *     It only loads when the box scrolls near the screen, and it pauses when it
 *     scrolls away.
 *   - The FULL cut has sound. It never starts by itself: the visitor presses a
 *     clearly labeled button, and then gets normal player controls and captions.
 *
 * It holds its shape before, during and after loading (a fixed aspect-ratio
 * box), so nothing on the page moves.
 *
 * The loop does not autoplay for a visitor who has asked for reduced motion or
 * has Save-Data switched on. They see the poster and the same play button.
 *
 * Until the film exists (BRAND_VIDEO.ready is false) the same box holds a coded
 * poster, so the page is whole today and swapping the film in is one change in
 * app/lib/os/video.ts.
 */
export default function BrandVideo() {
  const v = BRAND_VIDEO;
  const box = useRef<HTMLDivElement>(null);
  const ambient = useRef<HTMLVideoElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"poster" | "ambient" | "full">("poster");
  const [vertical, setVertical] = useState(false);
  // True while the silent loop is actually running.
  const [moving, setMoving] = useState(false);

  // Decide once, on the client: phone-shaped cut or not, and whether an
  // autoplaying loop is welcome at all.
  useEffect(() => {
    if (!v.ready) return;
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const useVertical = !!v.loopVertical && window.matchMedia("(max-width: 640px)").matches;
    setVertical(useVertical);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return; // poster and a play button, nothing moves by itself

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMode((m) => (m === "poster" ? "ambient" : m));
          ambient.current?.play().catch(() => { /* autoplay refused: the poster stays, which is fine */ });
        } else {
          ambient.current?.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [v.ready, v.loopVertical]);

  // The loop element mounts when mode flips to "ambient"; start it then.
  useEffect(() => {
    if (mode === "ambient") ambient.current?.play().catch(() => {});
  }, [mode]);

  const hasVertical = !!(v.loopVertical && v.posterVertical);
  const poster = vertical && v.posterVertical ? v.posterVertical : v.poster;
  const loopSrc = vertical && v.loopVertical ? v.loopVertical : v.loop;
  const fullSrc = (vertical && v.fullVertical ? v.fullVertical : v.full) || loopSrc;
  // The click: the full film from the start, with sound (a user gesture, so the browser allows it).
  const startFull = () => {
    ambient.current?.pause();
    setMoving(false);
    setMode("full");
    window.setTimeout(() => {
      const el = full.current;
      if (!el) return;
      el.currentTime = 0;
      el.muted = false;
      el.play().catch(() => { /* the controls are there; the visitor can press play */ });
    }, 30);
  };
  // The cut with sound when it exists; until then the same cut the box is
  // shaped for (the phone cut on a phone, never the wide one cropped).
  const fullLabel = v.full
    ? `Watch the film with sound${v.fullSeconds ? ` (${clock(v.fullSeconds)})` : ""}`
    : "Play the film";

  // Until the film exists: a real photograph in the same 16:9 frame and an
  // honest line about where the film is, with somewhere useful to go instead.
  // No fake play button. Nothing on the page moves when the film arrives.
  if (!v.ready) {
    const still = IMG.rpSales;
    return (
      <div className="x-film-frame os-reveal" ref={box}>
        <Image src={still.src} alt={still.alt} width={still.w} height={still.h} sizes="(max-width: 900px) 100vw, 60vw" loading="lazy" />
        <p className="x-film-note">
          The film is in the edit. Until it lands, <Link href="/success-stories" style={{ color: "var(--accent)", textUnderlineOffset: 4 }}>our success stories</Link> show the same system at work.
        </p>
        {process.env.NODE_ENV !== "production" ? (
          <span className="os-video-devnote">
            Brand film slot. Add public/video/brand.mp4, then set ready to true in app/lib/os/video.ts. This note only shows on localhost.
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className="os-reveal">
      {/* The box takes its phone shape from CSS, not from script, so it is the
          right shape on the first paint and nothing below it moves. */}
      <div id="film-player" data-no-float className={`os-video x-film-frame${hasVertical ? " os-video--phone-cut" : ""}${mode === "full" ? " os-video--playing" : ""}`} ref={box}>
        {(
          <>
            <picture>
              {hasVertical ? <source media="(max-width: 640px)" srcSet={v.posterVertical!} /> : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="os-video-el" src={v.poster} alt={v.posterAlt} loading="lazy" decoding="async" />
            </picture>
            {mode === "ambient" ? (
              // Before a click: only the clouds headline, muted, looping, no controls. Clicking it plays the film.
              <video
                key="ambient"
                ref={ambient}
                className="os-video-el os-video-ambient"
                src={loopSrc}
                poster={poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
                onClick={startFull}
                onPlaying={() => setMoving(true)}
                onPause={() => setMoving(false)}
              />
            ) : null}
            {mode === "full" ? (
              <video
                key="full"
                ref={full}
                className="os-video-el"
                src={fullSrc}
                poster={poster}
                autoPlay
                playsInline
                controls
                controlsList="nodownload noremoteplayback"
                preload="auto"
                aria-label={`${v.title} (film with sound)`}
              />
            ) : null}
            {mode !== "full" ? (
              <button type="button" className={`os-btn os-video-play${moving ? " os-video-play--corner" : ""}`} onClick={startFull}>
                <span className="os-btn-arrow" aria-hidden="true"><Play size={16} strokeWidth={1.75} /></span>
                {fullLabel}
              </button>
            ) : null}
          </>
        )}
      </div>
      {/* Round 7 (Matt, 2026-12-07): a normal embed. It still starts muted as
          the loop, and the browser's own control bar (play and pause, the
          scrubber, fullscreen) shows on hover and on tap; a click pauses it.
          The film has no spoken words, so its on-screen lines are kept for
          screen readers. */}
      <ol className="sr-only">
        {v.transcript.map((line) => <li key={line}>{line}</li>)}
      </ol>
    </div>
  );
}
