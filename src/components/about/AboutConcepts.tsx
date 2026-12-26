"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SweepButton } from "@/components/ui/SweepButton";
import {
  ABOUT_EXPERTISE,
  ABOUT_HERO,
  ABOUT_SKILLS,
  ABOUT_STATS,
  ORBIT_NODES,
  OUR_STORY_HEADER,
  STORY_CHAPTERS,
} from "@/data/about";

/* -------------------------------------------------------------------------- */
/* Section 1 — Orbital Growth Partner Hub Hero (Dark Grid)                    */
/* -------------------------------------------------------------------------- */
export function AboutOrbitHero() {
  const [selectedNode, setSelectedNode] = useState<string>(
    ORBIT_NODES[0]?.id ?? "strategy",
  );
  const [isPaused, setIsPaused] = useState(false);

  // Smoothly auto-cycle clockwise around the capabilities unless hovered
  useEffect(() => {
    if (isPaused || ORBIT_NODES.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setSelectedNode((prev) => {
        const idx = ORBIT_NODES.findIndex((n) => n.id === prev);
        const nextIdx = (idx + 1) % ORBIT_NODES.length;
        return ORBIT_NODES[nextIdx]?.id ?? ORBIT_NODES[0].id;
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeNode =
    ORBIT_NODES.find((n) => n.id === selectedNode) ?? ORBIT_NODES[0];

  return (
    <section
      className="relative -mt-[108px] flex min-h-[88vh] items-center overflow-hidden pt-[148px] pb-20 text-white sm:pt-[160px] sm:pb-24 lg:pt-[132px] lg:pb-24"
      style={{
        backgroundColor: "#0c051a",
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "52px 52px",
      }}
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 58% at 72% 48%, rgba(136,68,216,0.28) 0%, transparent 72%), radial-gradient(38% 45% at 15% 15%, rgba(156,92,236,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 bg-mz-purple-bright"
              />
              <span className="text-[11px] font-bold tracking-[0.16em] text-mz-purple-bright uppercase">
                {ABOUT_HERO.eyebrow}
              </span>
            </div>

            <h1 className="font-display mt-5 text-[clamp(2.15rem,3.7vw,3.45rem)] leading-[1.08] font-bold tracking-[-0.035em] text-white">
              <span className="block sm:whitespace-nowrap">
                {ABOUT_HERO.headlineLines.line1}
              </span>
              <span className="block text-mz-purple-bright sm:whitespace-nowrap">
                {ABOUT_HERO.headlineLines.line2}
              </span>
              <span className="block sm:whitespace-nowrap">
                {ABOUT_HERO.headlineLines.line3}
              </span>
              <span className="block text-white/65 italic sm:whitespace-nowrap">
                {ABOUT_HERO.headlineLines.line4}
              </span>
            </h1>

            <p className="mt-6 max-w-[510px] text-[15px] leading-[1.68] text-white/65">
              {ABOUT_HERO.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <SweepButton
                href={ABOUT_HERO.primaryCta.href}
                label={ABOUT_HERO.primaryCta.label}
                size="md"
              />
              <a
                href={ABOUT_HERO.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:border-mz-purple-bright hover:text-mz-purple-bright"
              >
                <span>{ABOUT_HERO.secondaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Interactive Orbital Ecosystem */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative flex aspect-square w-full max-w-[440px] items-center justify-center"
            >
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full overflow-visible"
                aria-label="Markzyn connected capabilities diagram"
              >
                <defs>
                  <filter
                    id="mz-node-glow"
                    x="-100%"
                    y="-100%"
                    width="300%"
                    height="300%"
                  >
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outer dashed ring slowly rotating clockwise */}
                <g className="mz-orbit-spin-slow">
                  <circle
                    cx="200"
                    cy="200"
                    r="176"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeDasharray="3 7"
                  />
                </g>

                {/* Primary ring */}
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="rgba(156,92,236,0.42)"
                  strokeWidth="1.2"
                />

                {/* Smoothly gliding satellite light arc + dot on primary ring */}
                <g className="mz-orbit-spin-sat">
                  <path
                    d="M 200 58 A 142 142 0 0 1 285 86"
                    fill="none"
                    stroke="rgba(196,154,255,0.75)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    filter="url(#mz-node-glow)"
                  />
                  <circle
                    cx="285"
                    cy="86"
                    r="3.2"
                    fill="#FFFFFF"
                    filter="url(#mz-node-glow)"
                  />
                </g>

                {/* Inner ring + counter-rotating highlight arc */}
                <circle
                  cx="200"
                  cy="200"
                  r="86"
                  fill="none"
                  stroke="rgba(156,92,236,0.28)"
                  strokeWidth="1"
                />
                <g className="mz-orbit-spin-mid-ccw">
                  <path
                    d="M 114 200 A 86 86 0 0 1 200 114"
                    fill="none"
                    stroke="rgba(156,92,236,0.85)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>

                {/* Spokes + animated pulse + clickable nodes */}
                {ORBIT_NODES.map((node) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const cos = Math.cos(rad);
                  const sin = Math.sin(rad);
                  const x = 200 + cos * 142;
                  const y = 200 + sin * 142;
                  const isTop = node.angle === -90;
                  const isBottom = node.angle === 90;
                  const labelRadius = isTop || isBottom ? 166 : 162;
                  const labelX = 200 + cos * labelRadius;
                  const labelY = 200 + sin * labelRadius;
                  const textAnchor =
                    isTop || isBottom ? "middle" : cos > 0 ? "start" : "end";
                  const isActive = node.id === selectedNode;

                  return (
                    <g
                      key={node.id}
                      onMouseEnter={() => setSelectedNode(node.id)}
                      onFocus={() => {
                        setIsPaused(true);
                        setSelectedNode(node.id);
                      }}
                      onBlur={() => setIsPaused(false)}
                      onClick={() => setSelectedNode(node.id)}
                      tabIndex={0}
                      role="button"
                      aria-label={node.label}
                      className="cursor-pointer outline-none"
                    >
                      {/* Base spoke */}
                      <line
                        x1="200"
                        y1="200"
                        x2={x}
                        y2={y}
                        stroke={
                          isActive
                            ? "rgba(156,92,236,0.92)"
                            : "rgba(156,92,236,0.24)"
                        }
                        strokeWidth={isActive ? "2" : "1.1"}
                        style={{
                          transition:
                            "stroke 350ms ease, stroke-width 350ms ease",
                        }}
                      />

                      {/* Animated light pulse travelling from MZ hub out to active node */}
                      {isActive && (
                        <line
                          key={`pulse-${node.id}`}
                          x1="200"
                          y1="200"
                          x2={x}
                          y2={y}
                          stroke="#E5D1FF"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeDasharray="24 142"
                          filter="url(#mz-node-glow)"
                          className="mz-spoke-pulse pointer-events-none"
                        />
                      )}

                      {/* Expanding radar ripple ring around active node */}
                      {isActive && (
                        <circle
                          key={`ripple-${node.id}`}
                          cx={x}
                          cy={y}
                          r="9"
                          fill="none"
                          stroke="#9C5CEC"
                          strokeWidth="1.8"
                          className="mz-node-ripple pointer-events-none"
                        />
                      )}

                      {/* Node dot */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? "9" : "6.5"}
                        fill={isActive ? "#9C5CEC" : "#0c051a"}
                        stroke={isActive ? "#E5D1FF" : "#9C5CEC"}
                        strokeWidth="2"
                        filter={isActive ? "url(#mz-node-glow)" : undefined}
                        style={{
                          transition: "all 320ms cubic-bezier(0.22,1,0.36,1)",
                        }}
                      />

                      <text
                        x={labelX}
                        y={labelY + 4}
                        textAnchor={textAnchor}
                        fill={isActive ? "#FFFFFF" : "rgba(255,255,255,0.62)"}
                        fontSize="10.5"
                        fontWeight={isActive ? "700" : "500"}
                        letterSpacing="1.3"
                        style={{ transition: "fill 300ms ease" }}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Center MZ Hub with subtle rotating rim & breathing halo */}
              <div className="mz-hub-halo pointer-events-none absolute flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-mz-purple-bright/50 bg-[#110622]">
                <span
                  aria-hidden="true"
                  className="mz-glow-beam absolute -inset-4 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgba(156,92,236,0.9)_320deg,transparent_360deg)] opacity-75"
                />
                <span className="relative flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#110622]">
                  <span className="font-display text-3xl font-black tracking-[-0.06em]">
                    <span className="text-white">
                      {ABOUT_HERO.hubLetters.left}
                    </span>
                    <span className="text-mz-purple-bright">
                      {ABOUT_HERO.hubLetters.right}
                    </span>
                  </span>
                </span>
              </div>
            </div>

            {/* Active node caption with smooth crossfade */}
            {activeNode && (
              <p
                key={activeNode.id}
                className="mz-panel-in mt-2 min-h-[24px] max-w-[380px] text-center text-[13px] text-white/75"
              >
                <span className="font-semibold text-mz-purple-bright">
                  {activeNode.label}:
                </span>{" "}
                {activeNode.note}
              </p>
            )}

            {/* Bottom flow line */}
            <p className="mt-8 text-center font-mono text-[10.5px] tracking-[0.2em] text-white/45 uppercase sm:text-[11px]">
              {ABOUT_HERO.flowSteps.map((step, idx) => {
                const isLast = idx === ABOUT_HERO.flowSteps.length - 1;
                return (
                  <Fragment key={step}>
                    {idx > 0 && (
                      <span className="text-mz-purple-bright"> → </span>
                    )}
                    <span
                      className={
                        isLast ? "font-bold text-mz-purple-bright" : undefined
                      }
                    >
                      {step}
                    </span>
                  </Fragment>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 2 — Stacked Photos, Rotating Stamp & Ring Progress Bars            */
/* -------------------------------------------------------------------------- */
export function AboutExpertiseSection() {
  return (
    <section className="bg-white py-20 text-[#17052b] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-[60px]">
        {/* Centered Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-flex items-center">
              <span className="h-3.5 w-3.5 rounded-full bg-mz-purple-bright" />
              <span className="-ml-1.5 h-3.5 w-2 rounded-r-full bg-[#17052b]" />
            </span>
            <span className="text-[13.5px] font-semibold tracking-[0.04em] text-[#17052b]">
              {ABOUT_EXPERTISE.eyebrow}
            </span>
          </div>

          <h2 className="font-display mt-4 text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#17052b]">
            {ABOUT_EXPERTISE.headlineLine1}
            <br />
            {ABOUT_EXPERTISE.headlineLine2}
          </h2>
        </div>

        {/* Left Stacked Photos + Rotating Badge | Right Copy + Ring Progress */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-9">
                <ImageSlot
                  label={ABOUT_EXPERTISE.topPhoto.label}
                  fileHint={ABOUT_EXPERTISE.topPhoto.fileHint}
                  theme="light"
                  compact
                  className="aspect-[16/10] w-full rounded-[22px] bg-[#f4f1f8]"
                />
              </div>
              <div className="col-span-3 flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="aspect-[2/1] w-full rounded-t-full border border-[#17052b]/12 border-b-0"
                />
                <div
                  aria-hidden="true"
                  className="aspect-[2/1] w-full rounded-t-full border border-[#17052b]/12 border-b-0"
                />
                <div className="relative mx-auto flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#17052b] text-white shadow-lg sm:h-[100px] sm:w-[100px]">
                  <svg
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    className="mz-orbit-ring-cw absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <path
                        id="mz-hire-badge-path"
                        d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text
                      fill="#ffffff"
                      fontSize="9.5"
                      fontWeight="700"
                      letterSpacing="2.4"
                    >
                      <textPath href="#mz-hire-badge-path">
                        {ABOUT_EXPERTISE.badgeText}
                      </textPath>
                    </text>
                  </svg>
                  <Link
                    href={ABOUT_EXPERTISE.badgeHref}
                    aria-label={ABOUT_EXPERTISE.badgeAriaLabel}
                    className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-mz-purple-bright text-white transition-transform hover:scale-110"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="col-span-12">
                <ImageSlot
                  label={ABOUT_EXPERTISE.bottomPhoto.label}
                  fileHint={ABOUT_EXPERTISE.bottomPhoto.fileHint}
                  theme="light"
                  compact
                  className="aspect-[16/7.2] w-full rounded-[22px] bg-[#f4f1f8]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[14.5px] leading-[1.72] text-[#5c5368]">
              {ABOUT_EXPERTISE.description}
            </p>

            <div className="mt-9 space-y-7">
              {ABOUT_SKILLS.map((skill) => (
                <div key={skill.label}>
                  <div className="mb-3 flex items-center justify-between text-[13.5px] font-semibold text-[#17052b]">
                    <span>{skill.label}</span>
                    <span>{skill.pct}%</span>
                  </div>
                  <div className="relative h-[6px] w-full rounded-full bg-[#efe8f8]">
                    <div
                      className="relative h-full rounded-full bg-[#17052b]"
                      style={{ width: `${skill.pct}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 right-0 h-5 w-5 translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-mz-purple-bright bg-white shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <SweepButton
                href={ABOUT_EXPERTISE.cta.href}
                label={ABOUT_EXPERTISE.cta.label}
                size="md"
              />
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Stats Bar */}
        <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-[#17052b]/12 pt-10 sm:mt-20 sm:grid-cols-4 sm:gap-y-0">
          {ABOUT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`relative px-4 text-left sm:px-7 ${
                idx > 0 ? "sm:border-l sm:border-[#17052b]/14" : ""
              }`}
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -left-[11px] hidden -translate-y-1/2 items-center sm:inline-flex"
                >
                  <span className="h-3 w-3 rounded-full bg-mz-purple-bright" />
                  <span className="-ml-1 h-3 w-1.5 rounded-r-full bg-[#17052b]" />
                </span>
              )}
              <p className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-none font-bold tracking-[-0.03em] text-[#17052b]">
                {stat.value}
              </p>
              <p className="mt-2 text-[13px] text-[#5c5368]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 3 — Our Story: 6-Chapter Vertical Timeline                         */
/* -------------------------------------------------------------------------- */
export function OurStoryTimeline() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="our-story"
      className="scroll-mt-[88px] bg-[#f5f3fa] py-20 text-[#17052b] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-[60px]">
        {/* Eyebrow + Heading */}
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[1.5px] w-7 bg-mz-purple" />
          <span className="text-[11px] font-bold tracking-[0.16em] text-mz-purple uppercase">
            {OUR_STORY_HEADER.eyebrow}
          </span>
        </div>

        <h2 className="font-display mt-3 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.04] font-bold tracking-[-0.035em] text-[#17052b]">
          {OUR_STORY_HEADER.heading}
          <span className="text-mz-purple">.</span>
        </h2>
        <p className="mt-3 max-w-[600px] text-[15px] text-[#584f65]">
          {OUR_STORY_HEADER.subtitle}
        </p>

        {/* Connected Story Rows */}
        <div className="relative mt-12 space-y-3 sm:mt-14">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div
                key={chapter.num}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                tabIndex={0}
                className={`group relative grid grid-cols-1 items-start gap-4 rounded-xl border bg-white px-6 py-7 transition-all duration-300 outline-none sm:grid-cols-[56px_220px_1fr] sm:items-center sm:gap-6 sm:px-8 sm:py-8 ${
                  isActive
                    ? "border-mz-purple/40 shadow-[0_14px_36px_-18px_rgba(136,68,216,0.32)]"
                    : "border-[#17052b]/6 shadow-[0_4px_18px_-14px_rgba(23,5,43,0.18)] hover:border-mz-purple/30"
                }`}
              >
                {/* Node dot */}
                <div className="hidden items-center justify-center sm:flex">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "border-mz-purple bg-mz-purple/12"
                        : "border-[#17052b]/18 bg-white"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-mz-purple" : "bg-[#17052b]/25"
                      }`}
                    />
                  </span>
                </div>

                {/* Number + Chapter Title */}
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-mz-purple">
                    {chapter.num}
                  </span>
                  <h3 className="font-display mt-1 text-[18px] leading-snug font-bold tracking-[-0.02em] text-[#17052b]">
                    {chapter.title}
                  </h3>
                </div>

                {/* Copy */}
                <p className="text-[14px] leading-[1.68] text-[#554c61]">
                  {chapter.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
