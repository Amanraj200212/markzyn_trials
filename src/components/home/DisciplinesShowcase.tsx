"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";

interface CardPose {
  /** Collapsed offset relative to center deck */
  collapsedX: number;
  collapsedY: number;
  /** Fanned offset (in px relative to deck center on lg+) */
  fannedX: string;
  fannedY: string;
  fannedRotate: number;
  zIndex: number;
  hoverRotate: number;
}

/**
 * Resting poses matching the fan-out arc GIF:
 * - Initially centered AUTOMATE card over giant numeral `4`.
 * - Fans all 4 white square cards outward into an overlapping arc.
 */
const CARD_POSES: Record<string, CardPose> = {
  build: {
    collapsedX: 0,
    collapsedY: 0,
    fannedX: "clamp(-355px, -27vw, -195px)",
    fannedY: "clamp(48px, 6vw, 84px)",
    fannedRotate: -16,
    zIndex: 10,
    hoverRotate: -6,
  },
  grow: {
    collapsedX: 0,
    collapsedY: 0,
    fannedX: "clamp(-135px, -10.5vw, -72px)",
    fannedY: "clamp(-22px, -1.6vw, -12px)",
    fannedRotate: -4,
    zIndex: 20,
    hoverRotate: 0,
  },
  manage: {
    collapsedX: 0,
    collapsedY: 0,
    fannedX: "clamp(64px, 8.6vw, 112px)",
    fannedY: "clamp(-36px, -2.8vw, -20px)",
    fannedRotate: 6,
    zIndex: 30,
    hoverRotate: 0,
  },
  automate: {
    collapsedX: 0,
    collapsedY: 0,
    fannedX: "clamp(192px, 26vw, 342px)",
    fannedY: "clamp(38px, 4.8vw, 66px)",
    fannedRotate: 24,
    zIndex: 40,
    hoverRotate: 8,
  },
};

/** Blurred background scatter slots when a discipline card is expanded */
const BG_SCATTER_SLOTS = [
  { x: "-10px", y: "-82px", rotate: 2 },
  { x: "-145px", y: "120px", rotate: -22 },
  { x: "305px", y: "52px", rotate: 28 },
] as const;

/** Active card accent color (MANAGE matches exact sampled #3E97CF from reference) */
const PILLAR_COLORS: Record<string, string> = {
  build: "#7C2EE0",
  grow: "#10A37F",
  manage: "#3E97CF",
  automate: "#8844D8",
};

export function DisciplinesShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [fanned, setFanned] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openService, setOpenService] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setFanned(true);
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          timer = setTimeout(() => {
            setFanned(true);
          }, 380);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Close expanded view on Escape
  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
        setOpenService(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  const activeDiscipline = activeId
    ? SOLUTIONS.find((s) => s.id === activeId) ?? null
    : null;

  const inactiveIds = activeId
    ? SOLUTIONS.filter((s) => s.id !== activeId).map((s) => s.id)
    : [];

  const handleCardSelect = (id: string) => {
    if (!fanned) setFanned(true);
    setHoveredId(null);
    setOpenService(null);
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div ref={sectionRef} className="relative mt-10 pb-8 sm:mt-14 lg:mt-16">
      {/* Giant subtle background numeral "4" spanning full section height */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-[36%] -translate-y-[52%] leading-none font-black text-[#0d0518] select-none lg:left-[56%]"
        style={{ fontSize: "clamp(20rem, 48vw, 44rem)" }}
      >
        4
      </div>

      {/* Desktop / wide tablet: Fanned deck + click-to-expand active view */}
      <div
        className="relative z-10 mx-auto hidden h-[520px] w-full max-w-[1140px] items-center justify-center md:flex lg:h-[560px]"
        onMouseLeave={() => setHoveredId(null)}
      >
        {SOLUTIONS.map((item) => {
          const pose = CARD_POSES[item.id];
          const isTopCollapsed = item.id === "automate";
          const isHovered = !activeId && hoveredId === item.id;
          const isActive = activeId === item.id;
          const inactiveIndex = inactiveIds.indexOf(item.id);
          const bgSlot =
            inactiveIndex >= 0 ? BG_SCATTER_SLOTS[inactiveIndex] : null;

          let transform: string;
          let opacity = 1;
          let zIndex = pose.zIndex;
          let filter = "none";

          if (activeId) {
            if (isActive) {
              transform =
                "translate(clamp(-310px, -24vw, -220px), 0px) rotate(0deg) scale(1)";
              zIndex = 60;
              filter = "none";
            } else {
              const slot = bgSlot ?? BG_SCATTER_SLOTS[0];
              transform = `translate(${slot.x}, ${slot.y}) rotate(${slot.rotate}deg) scale(0.95)`;
              zIndex = 10 + inactiveIndex * 5;
              opacity = 0.62;
              filter = "blur(6px)";
            }
          } else {
            transform = fanned
              ? isHovered
                ? `translate(${pose.fannedX}, calc(${pose.fannedY} - 18px)) rotate(${pose.hoverRotate}deg) scale(1.06)`
                : `translate(${pose.fannedX}, ${pose.fannedY}) rotate(${pose.fannedRotate}deg) scale(1)`
              : isTopCollapsed
                ? `translate(${pose.collapsedX}px, ${pose.collapsedY}px) rotate(0deg) scale(1)`
                : `translate(${pose.collapsedX}px, ${pose.collapsedY}px) rotate(0deg) scale(0.92)`;

            opacity = fanned || isTopCollapsed ? 1 : 0;
            zIndex = isHovered ? 50 : pose.zIndex;
          }

          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={`Explore ${item.tabLabel} discipline`}
              onClick={() => handleCardSelect(item.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardSelect(item.id);
                }
              }}
              onMouseEnter={() => {
                if (!activeId) setHoveredId(item.id);
              }}
              onFocus={() => {
                if (!activeId) setHoveredId(item.id);
              }}
              onBlur={() => setHoveredId(null)}
              style={{
                transform,
                opacity,
                zIndex,
                filter,
                backgroundColor: isActive ? PILLAR_COLORS[item.id] : "#FFFFFF",
                transition:
                  "transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease, filter 450ms ease, background-color 400ms ease, box-shadow 350ms ease",
              }}
              className={`group absolute flex h-[240px] w-[240px] cursor-pointer flex-col justify-between rounded-[6px] p-5 will-change-transform lg:h-[330px] lg:w-[330px] lg:p-7 ${
                isActive
                  ? "border border-white/65 text-white shadow-[0_36px_90px_-14px_rgba(0,0,0,0.8)]"
                  : isHovered
                    ? "text-mz-plum shadow-[0_36px_90px_-14px_rgba(136,68,216,0.55)]"
                    : "text-mz-plum shadow-[0_24px_60px_-18px_rgba(0,0,0,0.75)]"
              }`}
            >
              <div className="h-4" aria-hidden="true" />

              <h3
                className={`font-display text-[clamp(2.15rem,3.3vw,3.15rem)] leading-none font-extrabold tracking-[-0.045em] uppercase transition-colors duration-300 ${
                  isActive ? "text-white" : "text-[#7c2ee0]"
                }`}
              >
                {item.tabLabel}
              </h3>

              <div className="flex items-end justify-between gap-3">
                <p
                  className={`max-w-[195px] text-[12px] leading-snug font-medium transition-colors duration-300 ${
                    isActive ? "text-white/95" : "text-mz-plum/75"
                  }`}
                >
                  {item.shortCardSubtitle}
                </p>

                <Link
                  href={`/solutions#${item.id}`}
                  aria-label={`Open ${item.tabLabel} solutions page`}
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex shrink-0 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1 ${
                    isActive ? "text-white" : "text-[#7c2ee0]"
                  }`}
                >
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-7 w-7"
                  />
                </Link>
              </div>
            </div>
          );
        })}

        {/* Right-hand service accordion panel over blurred background cards */}
        {activeDiscipline && (
          <div
            key={activeDiscipline.id}
            className="mz-panel-in absolute top-1/2 left-[41%] z-50 w-[50%] max-w-[490px] -translate-y-1/2 lg:left-[44%]"
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  setOpenService(null);
                }}
                aria-label="Close discipline details"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/45 hover:text-white"
              >
                <X className="h-3 w-3" />
                <span>Close</span>
              </button>
            </div>

            <div className="divide-y divide-white/25 border-t border-b border-white/25">
              {activeDiscipline.items.map((service) => {
                const key = `${activeDiscipline.id}-${service.title}`;
                const isOpen = openService === key;

                return (
                  <div key={key}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenService((prev) => (prev === key ? null : key))
                      }
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-[17px] font-medium tracking-[-0.01em] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)] transition-colors group-hover:text-white lg:text-[19px]">
                        {service.title}
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mz-panel-in pb-5 pr-8 text-[13.5px] leading-relaxed text-white/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                        {service.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Mobile responsive cards with inline expandable accordion */}
      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
        {SOLUTIONS.map((item, idx) => {
          const isActive = activeId === item.id;

          return (
            <div
              key={item.id}
              style={{
                transitionDelay: fanned ? `${idx * 70}ms` : "0ms",
              }}
              className={`overflow-hidden rounded-[6px] shadow-[0_22px_50px_-18px_rgba(0,0,0,0.75)] transition-all duration-700 ease-out ${
                fanned ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => handleCardSelect(item.id)}
                style={{
                  backgroundColor: isActive ? PILLAR_COLORS[item.id] : "#FFFFFF",
                }}
                className={`group flex aspect-[1/0.86] w-full flex-col justify-between p-6 text-left transition-colors ${
                  isActive ? "text-white" : "text-mz-plum"
                }`}
              >
                <div className="h-3" aria-hidden="true" />
                <h3
                  className={`font-display text-[2.4rem] leading-none font-extrabold tracking-[-0.045em] uppercase ${
                    isActive ? "text-white" : "text-[#7c2ee0]"
                  }`}
                >
                  {item.tabLabel}
                </h3>
                <div className="flex items-end justify-between gap-3">
                  <p
                    className={`max-w-[200px] text-[12.5px] leading-snug font-medium ${
                      isActive ? "text-white/95" : "text-mz-plum/75"
                    }`}
                  >
                    {item.shortCardSubtitle}
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className={`h-7 w-7 shrink-0 ${
                      isActive ? "text-white" : "text-[#7c2ee0]"
                    }`}
                  />
                </div>
              </button>

              {isActive && (
                <div className="mz-panel-in divide-y divide-white/20 border-t border-white/20 bg-black/80 px-5 py-2">
                  {item.items.map((service) => {
                    const key = `${item.id}-${service.title}`;
                    const isOpen = openService === key;
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenService((prev) =>
                              prev === key ? null : key,
                            )
                          }
                          className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-medium text-white"
                        >
                          <span>{service.title}</span>
                          {isOpen ? (
                            <Minus className="h-4 w-4 shrink-0" />
                          ) : (
                            <Plus className="h-4 w-4 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <p className="pb-3.5 text-xs leading-relaxed text-white/75">
                            {service.description}
                          </p>
                        )}
                      </div>
                    );
                  })}
                  <div className="py-3">
                    <Link
                      href={`/solutions#${item.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-mz-purple-bright"
                    >
                      <span>View full {item.tabLabel} page</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
