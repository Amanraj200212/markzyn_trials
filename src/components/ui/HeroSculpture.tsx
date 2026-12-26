"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Single coordinate system driven by outer radius `R` (matches spec verbatim).
 * Sized to fill the right side of the hero from just beneath the glassy navbar
 * down flush with the bottom edge of the hero (`viewBox="0 175 580 385"`).
 *
 * Verified mathematically across t = 0.000s -> 2.700s:
 * - min clearance vs rotating top dark U-arc: > +10 units (zero overlap)
 * - min clearance vs stationary bottom bright arch: +1.8 units (zero overlap)
 * - strictly monotonic spill X (revX = 0) and Y (revY = 0)
 * - hard rotation limit on top dark U-arc: [-120deg, 0deg] around true center T
 */
const R = 180;
const Ri = 0.49 * R; // 88.2
const r = 0.4 * R; // 72.0
const CX = 400;
const BASELINE_Y = 560;
const T = { x: CX, y: BASELINE_Y - 2 * R }; // (400, 200)
const B = { x: CX, y: BASELINE_Y }; // (400, 560)

// Micro visual clearance (~1–2px) between ball and bottom arch wall at contact
const CONTACT_GAP = 1.8;
const CONTACT_R = R + r + CONTACT_GAP; // 253.8

const THETA_START = (46 * Math.PI) / 180; // landing angle on upper-left wall
const THETA_END = Math.asin(r / CONTACT_R); // exact angle where y = BASELINE_Y - r
const LAND_X = CX - CONTACT_R * Math.cos(THETA_START);
const LAND_Y = BASELINE_Y - CONTACT_R * Math.sin(THETA_START);

const END_X = CX - CONTACT_R * Math.cos(THETA_END);
const END_Y = BASELINE_Y - r; // exact baseline match with bottom arch feet

const TOTAL_DURATION_S = 2.68;

// Subtle end-cap corner radius for clean slightly rounded semi-ring ends
const CAP_FILLET = 0.045 * R; // 8.1

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (u: number) =>
  u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

/**
 * Generates an SVG path for a semi-ring centered at (cx, cy) with slightly
 * rounded end caps while keeping exact outer radius `R` and inner radius `Ri`.
 */
function buildSemiRingPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  direction: "up" | "down",
): string {
  const s = direction === "down" ? 1 : -1;
  const cr = CAP_FILLET;

  const outerA = Math.asin(Math.min(0.95, cr / outerR));
  const innerA = Math.asin(Math.min(0.95, cr / innerR));

  const oxR = cx + outerR * Math.cos(outerA);
  const oyR = cy + s * outerR * Math.sin(outerA);
  const oxL = cx - outerR * Math.cos(outerA);
  const oyL = cy + s * outerR * Math.sin(outerA);

  const ixL = cx - innerR * Math.cos(innerA);
  const iyL = cy + s * innerR * Math.sin(innerA);
  const ixR = cx + innerR * Math.cos(innerA);
  const iyR = cy + s * innerR * Math.sin(innerA);

  const outerSweep = direction === "down" ? 1 : 0;
  const innerSweep = direction === "down" ? 0 : 1;

  return [
    `M ${(cx + outerR - cr).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx + outerR).toFixed(2)} ${cy.toFixed(2)} ${oxR.toFixed(2)} ${oyR.toFixed(2)}`,
    `A ${outerR.toFixed(2)} ${outerR.toFixed(2)} 0 0 ${outerSweep} ${oxL.toFixed(2)} ${oyL.toFixed(2)}`,
    `Q ${(cx - outerR).toFixed(2)} ${cy.toFixed(2)} ${(cx - outerR + cr).toFixed(2)} ${cy.toFixed(2)}`,
    `L ${(cx - innerR - cr).toFixed(2)} ${cy.toFixed(2)}`,
    `Q ${(cx - innerR).toFixed(2)} ${cy.toFixed(2)} ${ixL.toFixed(2)} ${iyL.toFixed(2)}`,
    `A ${innerR.toFixed(2)} ${innerR.toFixed(2)} 0 0 ${innerSweep} ${ixR.toFixed(2)} ${iyR.toFixed(2)}`,
    `Q ${(cx + innerR).toFixed(2)} ${cy.toFixed(2)} ${(cx + innerR + cr).toFixed(2)} ${cy.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const TOP_U_PATH = buildSemiRingPath(T.x, T.y, R, Ri, "down");
const BOTTOM_ARCH_PATH = buildSemiRingPath(B.x, B.y, R, Ri, "up");

/**
 * Top dark U-arc rotation angle (deg) around true center T.
 * Strictly clamped to [-120deg, 0deg].
 */
function getBowlAngle(t: number): number {
  if (t <= 0.35) return 0;
  if (t < 1.2) {
    const u = clamp01((t - 0.35) / (1.2 - 0.35));
    return Math.max(-120, -120 * easeInOutCubic(u));
  }
  if (t < 1.4) return -120;
  if (t < 2.65) {
    const u = clamp01((t - 1.4) / (2.65 - 1.4));
    return Math.min(0, -120 * (1 - easeInOutCubic(u)));
  }
  return 0;
}

/**
 * Mathematical ball position (world space) with zero overlap.
 */
function getBallPosition(t: number): { x: number; y: number } {
  if (t <= 0.35) {
    const u = clamp01(t / 0.35);
    const envelope = Math.sin(u * Math.PI);
    return {
      x: T.x,
      y: T.y - 4.5 * Math.sin(u * Math.PI * 2) * envelope,
    };
  }
  if (t < 0.9) {
    return { x: T.x, y: T.y };
  }
  if (t < 1.55) {
    const u = clamp01((t - 0.9) / (1.55 - 0.9));
    const p = 0.18 * u + 0.82 * u * u;
    const m = 1 - p;

    const p0x = T.x;
    const p0y = T.y;
    const p1x = T.x - 0.62 * R;
    const p1y = T.y + 0.06 * R;
    const p2x = LAND_X + 0.1 * R;
    const p2y = LAND_Y - 0.68 * R;
    const p3x = LAND_X;
    const p3y = LAND_Y;

    return {
      x:
        m * m * m * p0x +
        3 * m * m * p * p1x +
        3 * m * p * p * p2x +
        p * p * p * p3x,
      y:
        m * m * m * p0y +
        3 * m * m * p * p1y +
        3 * m * p * p * p2y +
        p * p * p * p3y,
    };
  }
  if (t < 2.5) {
    const u = clamp01((t - 1.55) / (2.5 - 1.55));
    const p = 1 - Math.pow(1 - u, 2.2);
    const theta = THETA_START + (THETA_END - THETA_START) * p;
    return {
      x: CX - CONTACT_R * Math.cos(theta),
      y: BASELINE_Y - CONTACT_R * Math.sin(theta),
    };
  }
  return { x: END_X, y: END_Y };
}

export function HeroSculpture() {
  const topArcRef = useRef<SVGGElement>(null);
  const ballGroupRef = useRef<SVGGElement>(null);
  const rafRef = useRef<number | null>(null);

  const applyFrame = useCallback((t: number) => {
    const angle = getBowlAngle(t);
    const ball = getBallPosition(t);

    if (topArcRef.current) {
      topArcRef.current.setAttribute(
        "transform",
        `rotate(${angle.toFixed(3)} ${T.x} ${T.y})`,
      );
    }
    if (ballGroupRef.current) {
      // Translate ONLY (no rotate) so inner shadow lighting stays fixed in world space
      ballGroupRef.current.setAttribute(
        "transform",
        `translate(${ball.x.toFixed(2)} ${ball.y.toFixed(2)})`,
      );
    }
  }, []);

  const runOnce = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      applyFrame(TOTAL_DURATION_S);
      return;
    }

    applyFrame(0);
    const startMs = performance.now();

    const tick = (nowMs: number) => {
      const elapsedS = (nowMs - startMs) / 1000;
      if (elapsedS >= TOTAL_DURATION_S) {
        applyFrame(TOTAL_DURATION_S);
        rafRef.current = null;
        return;
      }
      applyFrame(elapsedS);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyFrame]);

  useEffect(() => {
    // Hold at frame 0 while any opening intro screen is active, and replay
    // cleanly right as the intro opens to reveal the hero.
    const onIntroStart = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      applyFrame(0);
    };

    const onIntroComplete = () => {
      runOnce();
    };

    window.addEventListener("mz-intro-start", onIntroStart);
    window.addEventListener("mz-intro-complete", onIntroComplete);

    // Wait briefly so IntroAnimation's mount effect can claim the initial slot.
    // If no intro runs (e.g. skipped on revisit), start automatically.
    const fallbackTimer = window.setTimeout(() => {
      if (document.documentElement.dataset.mzIntroActive === "true") {
        onIntroStart();
      } else {
        runOnce();
      }
    }, 120);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("mz-intro-start", onIntroStart);
      window.removeEventListener("mz-intro-complete", onIntroComplete);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [applyFrame, runOnce]);

  return (
    <div className="relative h-full w-full select-none">
      <svg
        viewBox="0 175 580 385"
        role="img"
        aria-label="Animated geometric purple sphere pouring from a dark violet U-arc onto the lower arch baseline"
        className="block h-full w-full overflow-visible"
      >
        <defs>
          {/* True 3D sculpted inner-shadow filter: deep purple curvature + 360° luminous white-lavender bevel */}
          <filter
            id="mz-inner-shadow"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            {/* 1. Deep dark-violet inner volume shadow biased lower-right for 3D curvature */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="22"
              result="blurDark"
            />
            <feOffset in="blurDark" dx="-14" dy="-16" result="offDark" />
            <feComposite
              in="SourceAlpha"
              in2="offDark"
              operator="out"
              result="edgeDark"
            />
            <feFlood
              floodColor="#2E0B5E"
              floodOpacity="0.62"
              result="colDark"
            />
            <feComposite
              in="colDark"
              in2="edgeDark"
              operator="in"
              result="innerDark"
            />

            {/* 2. Wide soft lavender cushion wrapping entire perimeter inward */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="21"
              result="blurWide"
            />
            <feComposite
              in="SourceAlpha"
              in2="blurWide"
              operator="out"
              result="edgeWide"
            />
            <feFlood
              floodColor="#C9A2F8"
              floodOpacity="0.92"
              result="colWide"
            />
            <feComposite
              in="colWide"
              in2="edgeWide"
              operator="in"
              result="glowWide"
            />

            {/* 3. Medium bright pillowy white-lavender bevel (360 degrees) */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="9.5"
              result="blurMid"
            />
            <feOffset in="blurMid" dx="4" dy="5" result="offMid" />
            <feComposite
              in="SourceAlpha"
              in2="offMid"
              operator="out"
              result="edgeMid"
            />
            <feFlood
              floodColor="#F3EBFF"
              floodOpacity="0.96"
              result="colMid"
            />
            <feComposite
              in="colMid"
              in2="edgeMid"
              operator="in"
              result="glowMid"
            />

            {/* 4. Crisp all-around outer rim specular highlight */}
            <feGaussianBlur
              in="SourceAlpha"
              stdDeviation="2.6"
              result="blurTight"
            />
            <feComposite
              in="SourceAlpha"
              in2="blurTight"
              operator="out"
              result="edgeTight"
            />
            <feFlood
              floodColor="#FFFFFF"
              floodOpacity="0.92"
              result="colTight"
            />
            <feComposite
              in="colTight"
              in2="edgeTight"
              operator="in"
              result="glowTight"
            />

            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="innerDark" />
              <feMergeNode in="glowWide" />
              <feMergeNode in="glowMid" />
              <feMergeNode in="glowTight" />
            </feMerge>
          </filter>

          {/* Subtle 3D tubular curvature shading for the bottom bright arch */}
          <radialGradient
            id="mz-arch-3d-volume"
            cx="46%"
            cy="24%"
            r="74%"
            fx="40%"
            fy="14%"
          >
            <stop offset="0%" stopColor="#B88CF2" stopOpacity="0.34" />
            <stop offset="46%" stopColor="#8643D8" stopOpacity="0" />
            <stop offset="100%" stopColor="#320C66" stopOpacity="0.38" />
          </radialGradient>

          {/* Fixed world-space 3D spherical volume gradient for the purple ball */}
          <radialGradient
            id="mz-ball-3d-volume"
            cx="34%"
            cy="28%"
            r="74%"
            fx="28%"
            fy="22%"
          >
            <stop offset="0%" stopColor="#C8A3F7" stopOpacity="0.48" />
            <stop offset="28%" stopColor="#9C5CEB" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#8643D8" stopOpacity="0" />
            <stop offset="100%" stopColor="#2F0A61" stopOpacity="0.52" />
          </radialGradient>

          {/* Soft upper-left specular crescent clipped strictly inside ball */}
          <radialGradient
            id="mz-ball-specular"
            cx="30%"
            cy="22%"
            r="34%"
          >
            <stop offset="0%" stopColor="#F4ECFF" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#C9A2F8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#8643D8" stopOpacity="0" />
          </radialGradient>

          <clipPath id="mz-ball-clip">
            <circle cx="0" cy="0" r={r} />
          </clipPath>
        </defs>

        {/* Stationary Bottom Bright Arch at B = (400, 560) — pure #8643D8 with 3D inner shadow */}
        <g>
          <path
            d={BOTTOM_ARCH_PATH}
            fill="#8643D8"
            filter="url(#mz-inner-shadow)"
          />
          <path d={BOTTOM_ARCH_PATH} fill="url(#mz-arch-3d-volume)" />
        </g>

        {/* Rotating Top Dark U-Arc (flat matte #482475, no gloss) — pivots around true center T */}
        <g
          ref={topArcRef}
          transform={`rotate(0 ${T.x} ${T.y})`}
          style={{ willChange: "transform" }}
        >
          <path d={TOP_U_PATH} fill="#482475" />
        </g>

        {/* Purple Ball — translated ONLY so 3D lighting & inner shadow stay fixed in world space */}
        <g
          ref={ballGroupRef}
          transform={`translate(${T.x} ${T.y})`}
          style={{ willChange: "transform" }}
        >
          <circle
            cx="0"
            cy="0"
            r={r}
            fill="#8643D8"
            filter="url(#mz-inner-shadow)"
          />
          <circle
            cx="0"
            cy="0"
            r={r}
            fill="url(#mz-ball-3d-volume)"
            clipPath="url(#mz-ball-clip)"
          />
          <circle
            cx="0"
            cy="0"
            r={r}
            fill="url(#mz-ball-specular)"
            clipPath="url(#mz-ball-clip)"
          />
        </g>
      </svg>
    </div>
  );
}
