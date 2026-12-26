"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const SWEEP_IN_DURATION = 900;
const SWEEP_IN_EASING = "cubic-bezier(0.45, 0, 0.25, 1)";
const SWEEP_OUT_DURATION = 750;
const SWEEP_OUT_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Shared cursor-origin circular sweep controller powered by the Web Animations API.
 * Guarantees every hover (first hover and every repeat hover) blooms strictly
 * from the exact pointer entry coordinate and covers wide pills edge-to-edge (155%).
 */
export function useCursorSweep<T extends HTMLElement>() {
  const targetRef = useRef<T>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    return () => {
      animRef.current?.cancel();
      animRef.current = null;
    };
  }, []);

  const getCoords = (e: PointerEvent<T>) => {
    const el = targetRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = Math.max(
      0,
      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100),
    );
    const y = Math.max(
      0,
      Math.min(100, ((e.clientY - rect.top) / rect.height) * 100),
    );
    return { x: x.toFixed(2), y: y.toFixed(2) };
  };

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onPointerEnter = (e: PointerEvent<T>) => {
    const el = targetRef.current;
    const overlay = overlayRef.current;
    const coords = getCoords(e);
    if (!el || !overlay || !coords) return;

    animRef.current?.cancel();
    animRef.current = null;

    overlay.style.setProperty("--mx", `${coords.x}%`);
    overlay.style.setProperty("--my", `${coords.y}%`);
    el.dataset.hovered = "true";

    if (prefersReducedMotion() || typeof overlay.animate !== "function") {
      return;
    }

    const anim = overlay.animate(
      [
        { clipPath: `circle(0% at ${coords.x}% ${coords.y}%)` },
        { clipPath: `circle(155% at ${coords.x}% ${coords.y}%)` },
      ],
      {
        duration: SWEEP_IN_DURATION,
        easing: SWEEP_IN_EASING,
        fill: "forwards",
      },
    );
    animRef.current = anim;
  };

  const onPointerLeave = (e: PointerEvent<T>) => {
    const el = targetRef.current;
    const overlay = overlayRef.current;
    const coords = getCoords(e);
    if (!el || !overlay) return;

    const prevAnim = animRef.current;
    const wasRunning = prevAnim?.playState === "running";
    const currentClip = wasRunning
      ? window.getComputedStyle(overlay).clipPath
      : "";

    prevAnim?.cancel();
    animRef.current = null;

    if (coords) {
      overlay.style.setProperty("--mx", `${coords.x}%`);
      overlay.style.setProperty("--my", `${coords.y}%`);
    }
    el.dataset.hovered = "false";

    if (prefersReducedMotion() || typeof overlay.animate !== "function") {
      return;
    }

    const endX = coords?.x ?? "50";
    const endY = coords?.y ?? "50";
    const startClip =
      currentClip && currentClip !== "none"
        ? currentClip
        : `circle(155% at ${endX}% ${endY}%)`;

    const anim = overlay.animate(
      [
        { clipPath: startClip },
        { clipPath: `circle(0% at ${endX}% ${endY}%)` },
      ],
      {
        duration: SWEEP_OUT_DURATION,
        easing: SWEEP_OUT_EASING,
        fill: "forwards",
      },
    );
    animRef.current = anim;
    anim.onfinish = () => {
      if (animRef.current === anim) {
        anim.cancel();
        animRef.current = null;
      }
    };
  };

  return { targetRef, overlayRef, onPointerEnter, onPointerLeave };
}

interface SweepButtonProps {
  href: string;
  label: string;
  variant?: "purple" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  /** Use diagonal up-right arrow for external/outbound links */
  arrowType?: "right" | "up-right";
  /** Render an external `<a>` with target="_blank" rel="noopener noreferrer" */
  external?: boolean;
}

/**
 * Pill CTA button with guaranteed exact cursor-origin circular fill sweep.
 */
export function SweepButton({
  href,
  label,
  variant = "purple",
  size = "md",
  className = "",
  showArrow = true,
  arrowType = "right",
  external = false,
}: SweepButtonProps) {
  const { targetRef, overlayRef, onPointerEnter, onPointerLeave } =
    useCursorSweep<HTMLAnchorElement>();

  const isCream = variant === "cream";

  const paddingClass =
    size === "sm"
      ? "px-4 py-2 text-xs"
      : size === "lg"
        ? "px-8 py-4 text-[15px] sm:px-10 sm:py-[18px]"
        : "px-6 py-3 text-[13px]";

  const baseBg = isCream
    ? "bg-mz-cream text-mz-plum"
    : "bg-mz-purple text-white";

  const overlayBg = isCream
    ? "bg-mz-purple text-white"
    : "bg-white text-[#1b0b2e]";

  const ArrowIcon = arrowType === "up-right" ? ArrowUpRight : ArrowRight;
  const arrowHoverMove =
    arrowType === "up-right"
      ? "group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
      : "group-hover:translate-x-2";

  const sharedClassName = `mz-sweep-btn group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold whitespace-nowrap transition-transform duration-200 active:scale-[0.97] ${paddingClass} ${baseBg} ${className}`;

  const content = (
    <>
      {/* Base resting layer: label + arrow */}
      <span className="relative z-10 inline-flex items-center gap-2 transition-opacity duration-500 ease-out group-hover:opacity-0">
        <span>{label}</span>
        {showArrow && (
          <ArrowIcon
            aria-hidden="true"
            className={`${size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} transition-transform duration-500 ease-out ${arrowHoverMove}`}
          />
        )}
      </span>

      {/* Circular curved fill layer sweeping outward from exact cursor origin */}
      <span
        ref={overlayRef}
        aria-hidden="true"
        className={`mz-sweep-overlay pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-full font-semibold ${overlayBg}`}
      >
        <span className="translate-y-0 transition-transform duration-300 ease-out group-hover:translate-x-0">
          {label}
        </span>
      </span>
    </>
  );

  if (external) {
    return (
      <a
        ref={targetRef}
        href={href}
        data-hovered="false"
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={sharedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      ref={targetRef}
      href={href}
      data-hovered="false"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={sharedClassName}
    >
      {content}
    </Link>
  );
}
