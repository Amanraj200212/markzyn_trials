import Image from "next/image";
import { ImageSlot } from "./ImageSlot";

interface LaptopMockupProps {
  label: string;
  fileHint?: string;
  className?: string;
  compact?: boolean;
  /** Plays the crisp white-to-screen reveal flash from `work gif animation.gif` */
  flashReveal?: boolean;
  flashDelayMs?: number;
}

/**
 * Dark sleek laptop frame matching the Figma Work, Case Study, and Solutions mockups.
 * Renders the real image from `fileHint` inside the 16:10 display bezel (falls back
 * to an intentional ImageSlot when omitted).
 */
export function LaptopMockup({
  label,
  fileHint,
  className = "",
  compact = false,
  flashReveal = false,
  flashDelayMs = 0,
}: LaptopMockupProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Screen bezel */}
      <div className="relative mx-auto w-[92%] rounded-t-[16px] border-[1.5px] border-[#4b596e] bg-[#04060a] p-[7px] pb-[10px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] sm:rounded-t-[20px] sm:p-[9px] sm:pb-[12px]">
        {/* Tiny webcam notch dot */}
        <div
          aria-hidden="true"
          className="absolute top-[4px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#4a5568]"
        />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#04060a] sm:rounded-[6px]">
          {fileHint ? (
            <Image
              src={fileHint}
              alt={label}
              fill
              sizes={
                compact
                  ? "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
                  : "(max-width: 768px) 92vw, 900px"
              }
              className="object-cover object-top"
            />
          ) : (
            <ImageSlot
              label={label}
              compact={compact}
              className="h-full w-full rounded-[5px] border-0 sm:rounded-[7px]"
            />
          )}

          {/* White flash overlay matching `work gif animation.gif` f9–f15 */}
          {flashReveal && (
            <div
              aria-hidden="true"
              style={{ animationDelay: `${flashDelayMs}ms` }}
              className="mz-screen-flash pointer-events-none absolute inset-0 bg-white"
            />
          )}
        </div>
      </div>

      {/* Laptop lower deck / aluminum lip */}
      <div aria-hidden="true" className="relative mx-auto w-full">
        <div className="h-[10px] w-full rounded-b-[9px] bg-gradient-to-b from-[#6a7a90] via-[#3f4c5e] to-[#232b38] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.9)] sm:h-[12px]">
          <div className="mx-auto h-[3.5px] w-[16%] rounded-b-[4px] bg-[#2a3342]" />
        </div>
      </div>
    </div>
  );
}
