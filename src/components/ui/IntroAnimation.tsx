"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const SESSION_KEY = "mz_intro_seen";
const REVEAL_TRIGGER_MS = 1550;
const TOTAL_DURATION_MS = 2150;

/**
 * Production Markzyn opening intro (auto-plays once per session):
 * 1. Markzyn logo + Elms Sans wordmark + tagline fade/scale in on pure #000000.
 * 2. Thin purple gradient progress bar sweeps smoothly 0 -> 100%.
 * 3. A pure circular cutout punches open from the exact center (no ring border),
 *    firing `mz-intro-complete` so HeroSculpture pours the purple ball live right
 *    as the hero appears.
 */
export function IntroAnimation() {
  const [playing, setPlaying] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const timersRef = useRef<{ trigger?: number; end?: number }>({});

  const clearTimers = () => {
    if (timersRef.current.trigger) {
      window.clearTimeout(timersRef.current.trigger);
    }
    if (timersRef.current.end) {
      window.clearTimeout(timersRef.current.end);
    }
    timersRef.current = {};
  };

  const playIntro = useCallback(() => {
    clearTimers();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      delete document.documentElement.dataset.mzIntroPending;
      delete document.documentElement.dataset.mzIntroActive;
      window.dispatchEvent(new CustomEvent("mz-intro-complete"));
      return;
    }

    document.documentElement.dataset.mzIntroActive = "true";
    window.dispatchEvent(new CustomEvent("mz-intro-start"));
    setRunKey((prev) => prev + 1);
    setPlaying(true);

    // Clear pre-paint cover on the next frame once our z-[120] black aperture is painted
    window.requestAnimationFrame(() => {
      delete document.documentElement.dataset.mzIntroPending;
    });

    timersRef.current.trigger = window.setTimeout(() => {
      delete document.documentElement.dataset.mzIntroActive;
      window.dispatchEvent(new CustomEvent("mz-intro-complete"));
    }, REVEAL_TRIGGER_MS);

    timersRef.current.end = window.setTimeout(() => {
      setPlaying(false);
    }, TOTAL_DURATION_MS);
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      delete document.documentElement.dataset.mzIntroPending;
      delete document.documentElement.dataset.mzIntroActive;
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors in restricted browsing modes
    }

    playIntro();
    return clearTimers;
  }, [playIntro]);

  return (
    <>
      {playing && (
        <div
          key={`intro-${runKey}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Pure circular cutout expanding from the exact center (no ring border) */}
          <div className="mz-hybrid-aperture pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-transparent" />

          {/* Logo + Wordmark + Progress bar + Tagline */}
          <div className="mz-hybrid-logo-phase relative z-10 flex flex-col items-center">
            <div className="mz-intro-logo-in flex items-center gap-4">
              <Image
                src="/images/logo/markzyn-logo.png"
                alt=""
                width={54}
                height={54}
                priority
                className="h-12 w-12 object-contain sm:h-14 sm:w-14"
              />
              <span className="font-logo text-[38px] leading-none font-bold tracking-[0.05em] text-white sm:text-[48px]">
                Markzyn
              </span>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <div className="h-[2px] w-[200px] overflow-hidden rounded-full bg-white/12 sm:w-[240px]">
                <div className="mz-intro-bar h-full w-full bg-gradient-to-r from-mz-purple via-mz-purple-bright to-white" />
              </div>
              <p className="mz-eyebrow mt-5 text-white/40">
                BUILD | GROW | SOLUTION PARTNER
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Replay trigger (remove whenever ready for final launch) */}
      <button
        type="button"
        onClick={playIntro}
        aria-label="Replay opening animation"
        className="fixed right-4 bottom-4 z-[110] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-3.5 py-2 text-[11px] font-medium text-white/75 shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors hover:border-mz-purple-bright hover:text-white"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Replay</span>
      </button>
    </>
  );
}
