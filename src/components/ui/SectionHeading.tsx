interface SectionHeadingProps {
  /** Bold upright uppercase first line(s) */
  boldLine: string;
  /** Light italic uppercase second line(s) */
  italicLine?: string;
  /** Optional eyebrow micro label above heading */
  eyebrow?: string;
  /** Align text left or right */
  align?: "left" | "right";
  /** Text color variant */
  theme?: "dark" | "light";
  /** Heading size scale */
  size?: "hero" | "section" | "cta";
  /** Semantic tag */
  as?: "h1" | "h2" | "h3";
  className?: string;
}

function renderWithRoundDots(text: string, italic = false) {
  const parts = text.split(".");
  if (parts.length === 1) return text;

  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <>
          <span className="sr-only">.</span>
          <span
            aria-hidden="true"
            className={`ml-[0.04em] inline-block rounded-full bg-current align-baseline ${
              italic
                ? "h-[0.14em] w-[0.14em] -skew-x-6"
                : "h-[0.155em] w-[0.155em]"
            }`}
          />
        </>
      )}
    </span>
  ));
}

export function SectionHeading({
  boldLine,
  italicLine,
  eyebrow,
  align = "left",
  theme = "dark",
  size = "section",
  as = "h2",
  className = "",
}: SectionHeadingProps) {
  const Tag = as;

  const sizeClass =
    size === "hero"
      ? "text-[clamp(2.85rem,6.6vw,5.4rem)]"
      : size === "cta"
        ? "text-[clamp(2.5rem,6vw,5.1rem)]"
        : "text-[clamp(2.2rem,4.6vw,3.9rem)]";

  const colorClass = theme === "light" ? "text-mz-plum" : "text-white";
  const eyebrowClass =
    theme === "light" ? "text-mz-purple" : "text-white/75";
  const alignClass = align === "right" ? "text-right" : "text-left";

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`mz-eyebrow mb-5 ${eyebrowClass}`}>{eyebrow}</p>
      )}
      <Tag className={`mz-display ${sizeClass} ${colorClass}`}>
        <span className="block font-black">
          {boldLine.split("\n").map((line, idx) => (
            <span key={idx} className="block">
              {renderWithRoundDots(line)}
            </span>
          ))}
        </span>
        {italicLine && (
          <span className="mz-display-italic mt-0.5 block font-light">
            {italicLine.split("\n").map((line, idx) => (
              <span key={idx} className="block">
                {renderWithRoundDots(line, true)}
              </span>
            ))}
          </span>
        )}
      </Tag>
    </div>
  );
}
