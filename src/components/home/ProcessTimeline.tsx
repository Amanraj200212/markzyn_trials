"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "@/data/site";

const LOOP_DURATION_MS = 22000; // Ultra-calm smooth 22s full sweep (~4.4s per step)
const DOT_CENTERS = [10, 30, 50, 70, 90] as const;

/**
 * Slow looping glowing timeline for "CLARITY IN. IMPACT OUT.":
 * - Beam travels continuously from the exact start (0%) through all 5 dots
 *   (10%, 30%, 50%, 70%, 90%) all the way to the exact end (100%), then loops.
 * - As the beam passes each step, its dot glows and a sleek rounded purple
 *   card border softly illuminates around that column (like an auto-hover).
 * - Hovering any card pauses the loop and focuses that step immediately.
 */
export function ProcessTimeline() {
  const [progress, setProgress] = useState(0); // 0 -> 100
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(100);
      return;
    }

    if (hoveredIndex !== null) return;

    let rafId = 0;
    let lastNow = performance.now();

    const tick = (now: number) => {
      const dt = now - lastNow;
      lastNow = now;

      let next = progressRef.current + (dt / LOOP_DURATION_MS) * 100;
      if (next > 100) next = 0;

      progressRef.current = next;
      setProgress(next);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hoveredIndex]);

  const effectiveProgress =
    hoveredIndex !== null ? DOT_CENTERS[hoveredIndex] : progress;

  // Determine which step is currently spotlighted along 0% -> 100%
  const autoActiveIndex =
    progress < 3
      ? -1
      : progress < 20
        ? 0
        : progress < 40
          ? 1
          : progress < 60
            ? 2
            : progress < 80
              ? 3
              : progress < 98
                ? 4
                : -1;

  const displayedIndex = hoveredIndex ?? autoActiveIndex;

  return (
    <div className="relative mt-20 sm:mt-24 lg:pl-[12%]">
      {/* Desktop horizontal rail running exact 0% -> 100% */}
      <div className="relative hidden lg:block">
        {/* Base muted hairline */}
        <div aria-hidden="true" className="h-px w-full bg-white/15" />

        {/* Luminous traveling beam gliding from 0% start to 100% end */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 h-[2px] -translate-y-1/2 rounded-full bg-gradient-to-r from-mz-purple/30 via-mz-purple to-mz-purple-bright ${
            hoveredIndex !== null
              ? "transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : ""
          }`}
          style={{
            width: `${effectiveProgress}%`,
            boxShadow:
              "0 0 14px rgba(156, 92, 236, 0.75), 0 0 28px rgba(136, 68, 216, 0.45)",
          }}
        >
          {/* Bright leading comet head riding cleanly along the rail */}
          {effectiveProgress > 0.4 && (
            <span
              className="absolute top-1/2 right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6ceff]"
              style={{
                boxShadow:
                  "0 0 12px 3px rgba(190, 140, 255, 0.95), 0 0 28px 6px rgba(136, 68, 216, 0.75)",
              }}
            />
          )}
        </div>
      </div>

      {/* 5 Process step columns (gap-0 on lg so dots align dead-center at 10/30/50/70/90%) */}
      <div
        className="grid grid-cols-1 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-0 lg:border-t-0 lg:pt-0"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = displayedIndex === idx;
          const isPassed =
            effectiveProgress >= DOT_CENTERS[idx] && !isActive;

          return (
            <div
              key={step.num}
              onMouseEnter={() => {
                progressRef.current = DOT_CENTERS[idx];
                setHoveredIndex(idx);
              }}
              className="group relative flex cursor-default flex-col lg:px-2 lg:pt-8"
            >
              {/* Node dot centered directly over each column along the top rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:flex lg:items-center lg:justify-center"
              >
                <span
                  className={`absolute h-7 w-7 rounded-full bg-mz-purple-bright/30 transition-all duration-500 ease-out ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0"
                  }`}
                />
                <span
                  className={`relative h-2.5 w-2.5 rounded-full border transition-all duration-500 ease-out ${
                    isActive
                      ? "scale-125 border-[#e8d2ff] bg-mz-purple-bright shadow-[0_0_16px_4px_rgba(156,92,236,0.9)]"
                      : isPassed
                        ? "border-mz-purple-bright/80 bg-mz-purple"
                        : "border-white/30 bg-[#0d0815]"
                  }`}
                />
              </div>

              {/* Card frame with glowing purple border when active/hovered */}
              <div
                className={`relative flex h-full flex-col rounded-xl border p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "-translate-y-1.5 border-mz-purple/55 bg-white/[0.035] shadow-[0_0_28px_-8px_rgba(136,68,216,0.55),inset_0_1px_0_rgba(255,255,255,0.12)]"
                    : "translate-y-0 border-white/[0.05] bg-transparent"
                }`}
              >
                {/* Soft radial purple glow descending from top center of active card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-xl transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, rgba(136, 68, 216, 0.28) 0%, rgba(136, 68, 216, 0.06) 55%, transparent 80%)",
                  }}
                />

                <div className="relative z-10">
                  <span
                    className={`font-mono text-[11px] transition-colors duration-400 ${
                      isActive
                        ? "text-mz-purple-bright"
                        : isPassed
                          ? "text-white/55"
                          : "text-white/35"
                    }`}
                  >
                    {step.num}
                  </span>

                  <h3
                    className={`font-display mt-9 text-[21px] leading-none font-normal tracking-[-0.025em] uppercase transition-colors duration-400 sm:text-[23px] ${
                      isActive ? "text-white" : "text-white/60"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-4 text-[13px] leading-[1.6] transition-colors duration-400 ${
                      isActive ? "text-white/85" : "text-mz-muted/75"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
