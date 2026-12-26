"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed edge-to-edge footer watermark (`MARKZYN`) that fits the exact ink
 * bounding box of the letters to the SVG viewBox so the outer left edge of `M`
 * starts flush at the left screen edge and the outer right edge of `N` ends
 * flush at the right screen edge at every viewport width with zero distortion
 * and zero cutoff.
 */
export function FooterWatermark({ text = "MARKZYN" }: { text?: string }) {
  const textRef = useRef<SVGTextElement>(null);
  // Close SSR estimate for DM Sans 900 uppercase so first paint already fills cleanly
  const [viewBox, setViewBox] = useState("4 29 472 72");

  useEffect(() => {
    let active = true;

    const fit = () => {
      const el = textRef.current;
      if (!el || !active) return;
      try {
        const bbox = el.getBBox();
        if (bbox.width <= 0 || bbox.height <= 0) return;

        // Measure exact ink vertical bounds (removes empty SVG descender/ascender space)
        let top = bbox.y;
        let height = bbox.height;
        const computedFont = window.getComputedStyle(el).fontFamily;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.font = `900 100px ${computedFont}`;
          const metrics = ctx.measureText(text);
          if (
            typeof metrics.actualBoundingBoxAscent === "number" &&
            typeof metrics.actualBoundingBoxDescent === "number" &&
            metrics.actualBoundingBoxAscent > 0
          ) {
            // Baseline sits at y = 100 in SVG user space
            top = 100 - metrics.actualBoundingBoxAscent;
            height =
              metrics.actualBoundingBoxAscent +
              metrics.actualBoundingBoxDescent;
          }
        }

        setViewBox(
          `${bbox.x.toFixed(2)} ${top.toFixed(2)} ${bbox.width.toFixed(2)} ${height.toFixed(2)}`,
        );
      } catch {
        // Ignore if element is detached or hidden during measurement
      }
    };

    fit();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(fit);
    }

    return () => {
      active = false;
    };
  }, [text]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden leading-none select-none"
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        className="block h-auto w-full"
      >
        <text
          ref={textRef}
          x="0"
          y="100"
          className="font-display fill-mz-watermark font-black uppercase"
          style={{
            fontSize: "100px",
            letterSpacing: "-0.04em",
          }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
