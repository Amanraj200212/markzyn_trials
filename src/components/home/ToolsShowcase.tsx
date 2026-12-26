"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TOOLS_SEEN_KEY = "mz_tools_showcase_seen";

function readToolsSeen(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(TOOLS_SEEN_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function markToolsSeen() {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(TOOLS_SEEN_KEY, "1");
    }
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

const CRM_OPTIONS = [
  {
    label: "Lead follow-up",
    lines: [
      "Capture every enquiry in one pipeline so nothing slips.",
      "Trigger automated reminders and WhatsApp/email nudges.",
      "Track response times and conversion rates per rep.",
    ],
  },
  {
    label: "Sales visibility",
    lines: [
      "See live deal stages, owners, and stalled enquiries clearly.",
      "Compare monthly targets against real pipeline velocity.",
      "Turn scattered spreadsheets into one clear forecast.",
    ],
  },
  {
    label: "Customer service",
    lines: [
      "Log every ticket, call note, and history in one place.",
      "Route urgent requests to the right teammate instantly.",
      "Follow up after resolution to build repeat customer trust.",
    ],
  },
] as const;

const DEMAND_BARS = [
  { height: 42, top: 28, delay: "0s" },
  { height: 68, top: 10, delay: "0.18s" },
  { height: 86, top: 2, delay: "0.35s" },
  { height: 52, top: 20, delay: "0.12s" },
  { height: 78, top: 8, delay: "0.42s" },
  { height: 82, top: 6, delay: "0.24s" },
  { height: 48, top: 18, delay: "0.5s" },
] as const;

/**
 * Staggered 3-card editorial showcase matching the Markzyn Figma reference:
 * 01 CRM Requirement Finder (Orange, tallest, interactive 3-line expandable pills)
 * 02 Product Demand Analyzer (Indigo, medium, lime animated bars)
 * 03 Product Name Planner (Acid lime, shortest, rotating counter-clockwise orbit)
 */
export function ToolsShowcase() {
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || readToolsSeen()) {
      setInstant(true);
      setRevealed(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          markToolsSeen();
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed || settled || instant) return;
    const timer = window.setTimeout(() => setSettled(true), 1300);
    return () => window.clearTimeout(timer);
  }, [revealed, settled, instant]);

  const cardMotionStyle = (index: number): CSSProperties => ({
    transform: revealed ? "translate3d(0, 0, 0)" : "translate3d(0, 72px, 0)",
    opacity: revealed ? 1 : 0,
    transitionProperty: instant ? "none" : "transform, opacity",
    transitionDuration: instant ? "0ms" : "920ms, 760ms",
    transitionTimingFunction:
      "cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: revealed && !instant ? `${index * 140}ms` : "0ms",
    willChange: settled ? "auto" : "transform, opacity",
  });

  const toggleOption = (label: string) => {
    setActiveOption((prev) => (prev === label ? null : label));
  };

  return (
    <div
      ref={gridRef}
      className="mt-14 grid grid-cols-1 items-end gap-6 sm:mt-16 lg:grid-cols-[1.52fr_1fr_1fr] lg:gap-7"
    >
      {/* 01 — CRM REQUIREMENT FINDER */}
      <article
        style={cardMotionStyle(0)}
        className="relative flex flex-col overflow-hidden bg-[#EB4A1C] p-7 text-white sm:p-9 lg:h-[680px]"
      >
        {/* Organic wavy ribbon SVG pattern */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 680"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M-30,60 C80,20 120,160 220,110 C320,60 360,-20 450,40 M-40,210 C60,170 110,310 210,250 C310,190 360,300 460,240 M-20,390 C90,320 150,470 250,410 C350,350 380,460 470,410 M-30,570 C80,500 160,640 280,560 C380,490 400,620 470,580"
            fill="none"
            stroke="#FF8D68"
            strokeWidth="52"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full border border-white/65 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-white uppercase">
            PROTOTYPE
          </span>
          <span className="font-mono text-[11px] text-white/85">01</span>
        </div>

        {/* Fixed anchor offset so headline never jumps when pills expand/collapse */}
        <div className="relative z-10 mt-12 sm:mt-16">
          <h3 className="font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-[0.98] font-normal tracking-[-0.035em] text-white uppercase">
            CRM REQUIREMENT
            <br />
            FINDER
          </h3>

          <div className="mt-4 h-px w-full bg-white/35" />

          <p className="mt-6 text-[13.5px] font-medium text-white/95">
            What should your CRM improve first?
          </p>

          <div className="mt-5 space-y-3">
            {CRM_OPTIONS.map((option) => {
              const isOpen = activeOption === option.label;
              return (
                <div
                  key={option.label}
                  className={`overflow-hidden rounded-[22px] border transition-colors duration-300 ${
                    isOpen
                      ? "border-white/90 bg-white/15"
                      : "border-white/45 bg-transparent hover:border-white/80 hover:bg-white/10"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleOption(option.label)}
                    className="flex w-full items-center justify-between px-5 py-3 text-left text-[13px] font-medium text-white"
                  >
                    <span>{option.label}</span>

                    {/* Crisp rotating + / - toggle icon */}
                    <span
                      aria-hidden="true"
                      className="relative flex h-4 w-4 shrink-0 items-center justify-center"
                    >
                      <span
                        className={`absolute h-[1.5px] w-3 rounded-full bg-white transition-transform duration-300 ease-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                      <span
                        className={`absolute h-3 w-[1.5px] rounded-full bg-white transition-all duration-300 ease-out ${
                          isOpen
                            ? "scale-y-0 rotate-90 opacity-0"
                            : "scale-y-100 rotate-0 opacity-100"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Smooth CSS grid height animation pushes sibling pills down cleanly */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-1.5 border-t border-white/25 px-5 pt-3 pb-4 text-[12px] leading-snug text-white/90">
                        {option.lines.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/85"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-auto pt-8">
          <Link
            href="/tools?tool=crm-requirement-finder"
            className="group inline-flex items-center gap-1.5 border-b border-white/80 pb-1 text-[13px] font-medium text-white transition-opacity hover:opacity-85"
          >
            <span>Explore prototype</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>

      {/* 02 — PRODUCT DEMAND ANALYZER */}
      <article
        style={cardMotionStyle(1)}
        className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#1C124F] p-7 text-white sm:min-h-[590px] sm:p-8 lg:min-h-[600px]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 360 620"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <path
            d="M-30,110 C60,60 120,210 210,140 C300,70 330,190 400,130 M-40,340 C70,270 140,420 230,360 C310,300 350,410 410,360 M-20,520 C90,460 160,590 270,520 C350,470 370,560 410,530"
            fill="none"
            stroke="#130B3A"
            strokeWidth="48"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full border border-white/60 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-white uppercase">
            COMING SOON
          </span>
          <span className="font-mono text-[11px] text-white/80">02</span>
        </div>

        <div className="relative z-10 my-8">
          <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.55rem)] leading-[0.98] font-normal tracking-[-0.035em] text-white uppercase">
            PRODUCT
            <br />
            DEMAND
            <br />
            ANALYZER
          </h3>

          <div
            aria-hidden="true"
            className="mt-8 flex h-[116px] items-start gap-[8px]"
          >
            {DEMAND_BARS.map((bar, idx) => (
              <span
                key={idx}
                className="mz-eq-bar block w-[2.5px] rounded-full bg-[#C8FF2E]"
                style={{
                  height: `${bar.height}%`,
                  marginTop: `${bar.top}%`,
                  animationDelay: bar.delay,
                }}
              />
            ))}
          </div>

          <p className="mt-5 max-w-[240px] text-[13px] leading-[1.55] text-white/75">
            Explore possible demand indicators before making the next move.
          </p>
        </div>

        <div className="relative z-10">
          <Link
            href="/tools?tool=product-demand-analyzer"
            className="group inline-flex items-center gap-1.5 border-b border-white/80 pb-1 text-[13px] font-medium text-white transition-opacity hover:opacity-85"
          >
            <span>Join the waitlist</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>

      {/* 03 — PRODUCT NAME PLANNER */}
      <article
        style={cardMotionStyle(2)}
        className="relative flex min-h-[480px] flex-col justify-between overflow-hidden bg-[#D4FF2B] p-7 text-[#1B0733] sm:min-h-[515px] sm:p-8 lg:min-h-[525px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(140, 185, 0, 0.55) 1px, transparent 1px), radial-gradient(rgba(255, 255, 160, 0.65) 1px, transparent 1px)",
            backgroundSize: "14px 14px, 21px 21px",
            backgroundPosition: "0 0, 7px 9px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full border border-[#1B0733]/70 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#1B0733] uppercase">
            CONCEPT
          </span>
          <span className="font-mono text-[11px] text-[#1B0733]/85">03</span>
        </div>

        <div className="relative z-10 mt-8 mb-4">
          <h3 className="font-display text-[clamp(1.85rem,2.5vw,2.45rem)] leading-[0.98] font-normal tracking-[-0.035em] text-[#1B0733] uppercase">
            PRODUCT
            <br />
            NAME
            <br />
            PLANNER
          </h3>

          {/* Counter-clockwise rotating orbit ring with outer/inner motion arcs */}
          <div className="mz-orbit-container relative mx-auto mt-10 flex h-[180px] w-[180px] items-center justify-center sm:h-[192px] sm:w-[192px]">
            {/* Outer rotating organic arcs — varied width & length, clear gap outside main circle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 248 248"
              className="mz-orbit-ring-ccw-slow pointer-events-none absolute -inset-[28px] h-[calc(100%+56px)] w-[calc(100%+56px)]"
            >
              {/* Upper-left: bold short-medium arc (r=112 vs main r=96) */}
              <path
                d="M 32.3 60.0 A 112 112 0 0 1 100.7 14.5"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.62"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Upper-right: thin delicate arc */}
              <path
                d="M 176.6 25.2 A 112 112 0 0 1 217.5 61.3"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.4"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              {/* Bottom-right: medium long sweeping arc */}
              <path
                d="M 227.8 166.0 A 112 112 0 0 1 135.7 235.4"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.52"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Bottom-left: thin short accent arc */}
              <path
                d="M 58.2 214.4 A 112 112 0 0 1 27.0 179.5"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.38"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Primary crisp orbit circle (r=96 in 248x248 space) */}
            <div
              aria-hidden="true"
              className="h-full w-full rounded-full border border-[#1B0733]/85"
            />

            {/* Inner counter-rotating organic arcs — varied width & length, clear gap inside main circle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 248 248"
              className="mz-orbit-ring-cw pointer-events-none absolute -inset-[28px] h-[calc(100%+56px)] w-[calc(100%+56px)]"
            >
              {/* Top: medium sweeping arc (r=77 vs main r=96) */}
              <path
                d="M 85.5 57.3 A 77 77 0 0 1 164.8 58.6"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.46"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              {/* Right: thin short tick */}
              <path
                d="M 199.4 108.0 A 77 77 0 0 1 198.0 145.2"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.35"
                strokeWidth="1.0"
                strokeLinecap="round"
              />
              {/* Left: bold longer arc */}
              <path
                d="M 58.6 164.8 A 77 77 0 0 1 57.3 85.5"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.54"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Bottom: ultra-thin short arc */}
              <path
                d="M 140.0 199.3 A 77 77 0 0 1 107.9 199.3"
                fill="none"
                stroke="#1B0733"
                strokeOpacity="0.32"
                strokeWidth="0.95"
                strokeLinecap="round"
              />
            </svg>

            <div className="mz-orbit-ring pointer-events-none absolute inset-0">
              {/* Top: 0deg (CLEAR) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="mz-orbit-label block bg-[#23073E] px-2.5 py-1 text-[8.5px] font-bold tracking-[0.1em] text-white uppercase">
                  CLEAR
                </span>
              </div>

              {/* Bottom-left: ~240deg (MEMORABLE) */}
              <div
                className="absolute"
                style={{
                  top: "75%",
                  left: "6.7%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <span className="mz-orbit-label block bg-[#23073E] px-2.5 py-1 text-[8.5px] font-bold tracking-[0.1em] text-white uppercase">
                  MEMORABLE
                </span>
              </div>

              {/* Bottom-right: ~120deg (OWNABLE) */}
              <div
                className="absolute"
                style={{
                  top: "75%",
                  left: "93.3%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <span className="mz-orbit-label block bg-[#23073E] px-2.5 py-1 text-[8.5px] font-bold tracking-[0.1em] text-white uppercase">
                  OWNABLE
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-4">
          <Link
            href="/tools?tool=product-name-planner"
            className="group inline-flex items-center gap-1.5 border-b border-[#1B0733]/80 pb-1 text-[13px] font-medium text-[#1B0733] transition-opacity hover:opacity-75"
          >
            <span>Preview the idea</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
