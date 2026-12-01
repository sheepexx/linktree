"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * A short, muted recording of the editor. It shows its poster (the clip's
 * first frame) until it is on screen, then loads and plays, and pauses again
 * off screen. With reduced motion it waits for a click. A button pauses it
 * at any time, and a pause sticks until the visitor resumes it.
 */
export function LoopVideo({
  src,
  label,
  poster,
  eager = false,
  controls = "overlay",
  frameClassName = "cx-frame",
  minWidth,
}: {
  /** Path without extension; `.webm` and `.mp4` must both exist. */
  src: string;
  /** What the clip shows, for screen readers. */
  label: string;
  /** The first frame, as a Picture, shown underneath until the clip plays. */
  poster: ReactNode;
  /** The hero: start loading once the page has loaded, not on scroll. */
  eager?: boolean;
  /** Where the pause button sits: over the clip, or under it for a thin strip. */
  controls?: "overlay" | "below";
  /** The frame around the clip; it clips its contents, so the button stays outside it. */
  frameClassName?: string;
  /** Below this window width the clip waits for a tap instead of playing by itself. */
  minWidth?: number;
}) {
  const video = useRef<HTMLVideoElement | null>(null);
  const box = useRef<HTMLDivElement | null>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const wantPlay = useRef(false);
  const onScreen = useRef(false);

  /**
   * Clips play by themselves unless motion is reduced, data is being saved or
   * the screen is narrow. Read at the moment it is asked, so the first render
   * after hydration can never start a clip before the preference is known.
   */
  const allowAuto = useCallback(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) return false;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return false;
    return !minWidth || window.innerWidth >= minWidth;
  }, [minWidth]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting;
        if (entry.isIntersecting && allowAuto()) setLoad(true);
        const v = video.current;
        if (!v) return;
        if (entry.isIntersecting && !userPaused.current && (allowAuto() || wantPlay.current)) {
          void v.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [allowAuto]);

  useEffect(() => {
    if (!eager || !allowAuto()) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [eager, allowAuto]);

  // Once the sources are in, start if the clip is on screen.
  useEffect(() => {
    const v = video.current;
    if (!load || !v) return;
    v.load();
    if (onScreen.current && !userPaused.current && (allowAuto() || wantPlay.current)) {
      void v.play().catch(() => {});
    }
  }, [load, allowAuto]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    wantPlay.current = true;
    if (!load) {
      // The sources go in first; the effect above starts it once they have.
      setLoad(true);
      userPaused.current = false;
      return;
    }
    if (v.paused) {
      userPaused.current = false;
      void v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div ref={box} className="relative">
      <div className={frameClassName}>
        {poster}
        <video
          ref={video}
          className="cx-video"
          data-playing={playing}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {load && <source src={`${src}.webm`} type="video/webm" />}
          {load && <source src={`${src}.mp4`} type="video/mp4" />}
        </video>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the clip" : "Play the clip"}
        className={`absolute grid place-items-center rounded-full bg-black/55 text-cx-100 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-black/75 ${
          controls === "below" ? "-bottom-10 right-0 h-8 w-8" : "bottom-3 right-3 h-9 w-9"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden className="ml-0.5 h-4 w-4" fill="currentColor">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
