import { Image as ImageIcon } from "lucide-react";

interface ImageSlotProps {
  /** Short descriptive name of what goes here (e.g. "Fifozone storefront screenshot") */
  label: string;
  /** Suggested drop-in path inside /public */
  fileHint?: string;
  /** Visual surface matching parent section */
  theme?: "dark" | "light" | "team";
  /** Additional classes (set aspect ratio / width / height here) */
  className?: string;
  /** Optional subtle caption displayed beneath the icon */
  compact?: boolean;
}

/**
 * Intentional reserved image slot used wherever Figma photography or screenshots
 * were not supplied separately. Drop real assets into `public/images/` and swap
 * this component for `next/image`.
 */
export function ImageSlot({
  label,
  fileHint,
  theme = "dark",
  className = "",
  compact = false,
}: ImageSlotProps) {
  const isLight = theme === "light";
  const isTeam = theme === "team";

  const surfaceClasses = isLight
    ? "mz-slot-pattern-light border-dashed border-[#140824]/20 text-[#524C59]"
    : isTeam
      ? "border-solid border-white/10 bg-gradient-to-b from-[#091834] via-[#0B1B3B] to-[#050C1B] text-white/45"
      : "mz-slot-pattern-dark border-dashed border-white/15 text-white/45";

  return (
    <div
      role="img"
      aria-label={label}
      data-image-slot={fileHint ?? label}
      className={`relative flex flex-col items-center justify-center overflow-hidden border text-center select-none ${surfaceClasses} ${className}`}
    >
      <div
        className={`flex flex-col items-center gap-2 px-4 ${
          compact ? "py-3" : "py-6"
        }`}
      >
        <span
          className={`flex items-center justify-center rounded-full border ${
            isLight
              ? "border-[#140824]/15 bg-white/50 text-[#524C59]"
              : "border-white/15 bg-white/[0.04] text-white/55"
          } ${compact ? "h-8 w-8" : "h-10 w-10"}`}
        >
          <ImageIcon className={compact ? "h-4 w-4" : "h-4 w-4"} />
        </span>
        <span
          className={`max-w-[240px] leading-snug font-medium ${
            compact ? "text-[11px]" : "text-xs"
          } ${isLight ? "text-[#36303D]" : "text-white/60"}`}
        >
          {label}
        </span>
        {fileHint && !compact && (
          <span
            className={`font-mono text-[10px] tracking-tight ${
              isLight ? "text-[#524C59]/70" : "text-white/30"
            }`}
          >
            {fileHint}
          </span>
        )}
      </div>
    </div>
  );
}
