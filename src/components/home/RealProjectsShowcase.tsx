"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LaptopMockup } from "@/components/ui/LaptopMockup";
import { SweepButton } from "@/components/ui/SweepButton";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";

const ITEMS_PER_ROW = 3;

function chunkRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

interface ProjectRowProps {
  projects: ProjectCaseStudy[];
  rowIndex: number;
}

function getRowSeenKey(rowIndex: number) {
  return `mz_projects_row_${rowIndex}_seen`;
}

function readRowSeen(rowIndex: number): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(getRowSeenKey(rowIndex)) === "1"
    );
  } catch {
    return false;
  }
}

function markRowSeen(rowIndex: number) {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(getRowSeenKey(rowIndex), "1");
    }
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

/**
 * Single row of up to 3 projects that performs a one-time-per-session
 * GPU-composited horizontal swipe as the user scrolls to it:
 * - Odd rows (Row 1, 3, ...): right → left
 * - Even rows (Row 2, 4, ...): left → right
 * Already-seen rows render instantly in place when returning from other pages.
 */
function ProjectRow({ projects, rowIndex }: ProjectRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [instant, setInstant] = useState(false);

  // Row 0 (1st row): right → left | Row 1 (2nd row): left → right | alternating...
  const isRightToLeft = rowIndex % 2 === 0;

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || readRowSeen(rowIndex)) {
      setInstant(true);
      setRevealed(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          markRowSeen(rowIndex);
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rowIndex]);

  useEffect(() => {
    if (!revealed || settled || instant) return;
    const totalMs = (projects.length - 1) * 95 + 1050;
    const timer = window.setTimeout(() => setSettled(true), totalMs);
    return () => window.clearTimeout(timer);
  }, [revealed, settled, instant, projects.length]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-9"
    >
      {projects.map((project, colIndex) => {
        // Leading card enters first so cards glide in sequentially with zero overlap
        const order = isRightToLeft ? colIndex : projects.length - 1 - colIndex;
        const delayMs = order * 95;

        return (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            style={{
              transform: revealed
                ? "translate3d(0, 0, 0)"
                : isRightToLeft
                  ? "translate3d(110px, 0, 0)"
                  : "translate3d(-110px, 0, 0)",
              opacity: revealed ? 1 : 0,
              transitionProperty: instant ? "none" : "transform, opacity",
              transitionDuration: instant ? "0ms" : "950ms, 780ms",
              transitionTimingFunction:
                "cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: revealed && !instant ? `${delayMs}ms` : "0ms",
              willChange: settled ? "auto" : "transform, opacity",
            }}
            className="group flex h-full flex-col"
          >
            <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
              <LaptopMockup
                label={project.imageSlotLabel}
                fileHint={project.imagePath}
                compact
                flashReveal={revealed && !instant}
                flashDelayMs={delayMs + 160}
              />
            </div>
            <div className="mt-6 flex flex-1 flex-col">
              <h3 className="mz-display text-[clamp(1.35rem,1.9vw,1.7rem)] font-bold text-white transition-colors duration-300 group-hover:text-mz-purple-bright">
                {project.shortName}
              </h3>
              <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-mz-muted">
                {project.summary}
              </p>

              <div className="mt-auto flex justify-end pt-5">
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/55 text-white transition-all duration-300 group-hover:border-mz-purple group-hover:bg-mz-purple"
                >
                  <ArrowUpRight className="h-[18px] w-[18px] transition-all duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0" />
                  <ArrowUpRight className="absolute h-[18px] w-[18px] -translate-x-5 translate-y-5 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/**
 * Home "REAL PROJECTS. REAL BUSINESS IMPACT." band:
 * - Full-viewport deep-plum intro title band with tight recessed top edge.
 * - Clean 3-column × 2-row grid where each row performs a smooth, one-time
 *   GPU-composited horizontal swipe as the user scrolls to it (Row 1 right → left,
 *   Row 2 left → right, continuing vice versa for any future rows).
 */
export function RealProjectsShowcase() {
  const rows = chunkRows(PROJECTS, ITEMS_PER_ROW);

  return (
    <section className="relative overflow-hidden bg-[#17052b] pb-20 sm:pb-24 lg:pb-28">
      {/* Recessed tight blurred top edge matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44px]"
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, #020106 14%, #080210 38%, #0c0318 58%, #11041e 76%, #16042a 92%, #17052b 100%)",
          boxShadow: "inset 0 10px 24px rgba(0, 0, 0, 0.85)",
        }}
      />

      {/* Intro full-viewport title band matching frames 0–8 */}
      <div className="relative z-10 mx-auto flex min-h-[58vh] max-w-[1302px] items-center px-5 py-24 sm:px-8 lg:min-h-[72vh] lg:px-[60px]">
        <div className="lg:pl-[12%]">
          <SectionHeading
            boldLine="REAL PROJECTS."
            italicLine="REAL BUSINESS IMPACT."
            size="hero"
          />
        </div>
      </div>

      {/* 3-column rows with one-time alternating scroll swipe */}
      <div className="mx-auto max-w-[1302px] space-y-14 px-5 sm:px-8 lg:space-y-16 lg:px-[60px]">
        {rows.map((row, rowIndex) => (
          <ProjectRow
            key={`project-row-${rowIndex}`}
            projects={row}
            rowIndex={rowIndex}
          />
        ))}

        <div className="flex justify-end pt-2">
          <SweepButton href="/work" label="View More" size="md" />
        </div>
      </div>
    </section>
  );
}
