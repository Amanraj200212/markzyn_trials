import type { ProductItem } from "@/data/products";

const EQ_HEIGHTS = [16, 26, 38, 56, 72, 86, 68, 92, 78, 60, 44, 30, 18];

interface ProductConceptVisualProps {
  product: Pick<ProductItem, "visualType" | "capabilities">;
  className?: string;
}

/**
 * Shared visual concept preview used on both `/products` and `/products/[slug]`.
 */
export function ProductConceptVisual({
  product,
  className = "",
}: ProductConceptVisualProps) {
  if (product.visualType === "waveform") {
    return (
      <div
        className={`flex h-[240px] items-center justify-center gap-[9px] sm:h-[290px] sm:gap-[12px] ${className}`}
      >
        {EQ_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="mz-eq-bar block w-[3px] rounded-full sm:w-[4px]"
            style={{
              height: `${h}%`,
              background:
                i % 3 === 1
                  ? "linear-gradient(180deg, #b57dff 0%, #8844d8 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(190,170,220,0.45) 100%)",
              animationDelay: `${i * 0.14}s`,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`flex h-[240px] flex-col items-center justify-center gap-3 px-6 sm:h-[290px] ${className}`}
    >
      <div className="grid w-full max-w-[340px] grid-cols-2 gap-3">
        {product.capabilities.map((cap, i) => (
          <div
            key={cap}
            className={`rounded-lg border border-white/15 bg-white/[0.05] p-3.5 ${
              i === 2 ? "col-span-2" : ""
            }`}
          >
            <span className="block font-mono text-[10px] text-mz-purple-bright">
              0{i + 1}
            </span>
            <span className="mt-1.5 block text-xs leading-snug text-white/85">
              {cap}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
