interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  /** Wave crest direction */
  variant?: "rise-right" | "dip-center" | "crest-center";
  className?: string;
}

/**
 * Smooth sculpted 3D velvet wave divider with perpendicular beveled rim shading:
 * - Zero `translate()` skew: all strokes center directly on `curve` and clip
 *   inside the target shape, keeping rim thickness identical across flat crests
 *   AND steep slopes.
 * - Exact pixel-sampled 3-stage ramp:
 *   crisp dark outer rim (#08030a) -> rounded highlight ridge (#625078) ->
 *   silky falloff into section color (#17052b / #000000).
 */
export function WaveDivider({
  topColor,
  bottomColor,
  variant = "rise-right",
  className = "",
}: WaveDividerProps) {
  const isDip = variant === "dip-center";
  const isCrest = variant === "crest-center";

  // Generous headroom on every wave so blurred glow never clips at SVG bounds
  const curve = isDip
    ? "M0,118 C210,234 410,264 585,260 C780,255 960,174 1185,128 C1285,108 1370,100 1440,98"
    : isCrest
      ? "M0,186 C260,186 480,112 720,76 C910,48 1060,44 1210,94 C1310,128 1385,176 1440,206"
      : "M0,116 C280,148 560,112 780,74 C960,42 1180,22 1440,86";

  const viewBoxH = isDip ? 300 : isCrest ? 260 : 220;
  // Overscan paths slightly past top/bottom viewBox bounds to prevent sub-pixel gaps
  const bottomPath = `${curve} L1440,${viewBoxH + 4} L0,${viewBoxH + 4} Z`;
  const topPath = `${curve} L1440,-4 L0,-4 Z`;

  const clipId = `mz-wave-clip-${variant}`;
  const blurWideId = `mz-wave-blur-wide-${variant}`;
  const blurMidId = `mz-wave-blur-mid-${variant}`;
  const blurPeakId = `mz-wave-blur-peak-${variant}`;
  const blurRimId = `mz-wave-blur-rim-${variant}`;

  // Tuned bevel colors matching each dark surface seamlessly
  const isPlum = bottomColor.toLowerCase() === "#17052b";
  const falloffColor = isPlum ? "#322543" : isDip ? "#26232a" : "#232126";
  const cushionColor = isPlum ? "#4c3d5e" : "#443a50";
  const ridgeColor = isPlum ? "#625078" : "#5e4e72";
  const rimColor = isPlum ? "#08030a" : "#020105";

  return (
    <div
      aria-hidden="true"
      className={`relative -mt-px -mb-[2px] w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: isDip ? bottomColor : topColor }}
    >
      <svg
        viewBox={`0 0 1440 ${viewBoxH}`}
        preserveAspectRatio="none"
        className={`block w-full ${
          isDip
            ? "h-[150px] sm:h-[220px] lg:h-[300px]"
            : isCrest
              ? "h-[126px] sm:h-[188px] lg:h-[250px]"
              : "h-[104px] sm:h-[156px] lg:h-[208px]"
        }`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={isDip ? topPath : bottomPath} />
          </clipPath>
          <filter id={blurWideId} x="-5%" y="-80%" width="110%" height="260%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id={blurMidId} x="-5%" y="-60%" width="110%" height="220%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id={blurPeakId} x="-5%" y="-40%" width="110%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <filter id={blurRimId} x="-5%" y="-25%" width="110%" height="150%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {isDip ? (
          <>
            {/* Solid clean lavender section underneath */}
            <path d={bottomPath} fill={bottomColor} />
            {/* Pure black upper region */}
            <path d={topPath} fill={topColor} />
          </>
        ) : (
          /* Solid bottom dark section (clean crisp white/plum above) */
          <path d={bottomPath} fill={bottomColor} />
        )}

        {/* Perpendicular 3D velvet bevel clipped cleanly inside dark edge */}
        <g clipPath={`url(#${clipId})`}>
          {/* 1. Long silky falloff (~63px perpendicular into dark bg) */}
          <path
            d={curve}
            fill="none"
            stroke={falloffColor}
            strokeWidth="126"
            filter={`url(#${blurWideId})`}
          />
          {/* 2. Mid cushion transition */}
          <path
            d={curve}
            fill="none"
            stroke={cushionColor}
            strokeWidth="68"
            filter={`url(#${blurMidId})`}
          />
          {/* 3. Rounded tubular highlight peak (~15px inside dark edge) */}
          <path
            d={curve}
            fill="none"
            stroke={ridgeColor}
            strokeWidth="36"
            filter={`url(#${blurPeakId})`}
          />
          {/* 4. Crisp dark outer rim right along the light/dark boundary */}
          <path
            d={curve}
            fill="none"
            stroke={rimColor}
            strokeWidth="10"
            filter={`url(#${blurRimId})`}
          />
        </g>
      </svg>

      {/* Seals the bottom sub-pixel seam against the next section on scaled displays */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
        style={{ backgroundColor: bottomColor }}
      />
    </div>
  );
}
