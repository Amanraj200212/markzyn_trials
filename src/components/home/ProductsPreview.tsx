"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SweepButton } from "@/components/ui/SweepButton";
import { HOME_PRODUCTS_ORDER, PRODUCTS } from "@/data/products";

export function ProductsPreview() {
  const featured = HOME_PRODUCTS_ORDER.map((id) =>
    PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  const [activeId, setActiveId] = useState<string>(featured[0]?.id ?? "crm-app");
  const active = featured.find((p) => p.id === activeId) ?? featured[0];

  return (
    <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Left: Lavender-framed dashboard mockup matching home_2 / home_3 */}
      <div className="relative lg:col-span-6">
        {/* Offset deep plum backplate */}
        <div
          aria-hidden="true"
          className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-[8px] bg-[#2a1149] sm:-right-3.5 sm:-bottom-3.5"
        />

        <div className="relative rounded-[6px] bg-mz-lavender p-5 sm:p-8">
          <div className="overflow-hidden rounded-[6px] bg-mz-cream shadow-[0_18px_45px_-16px_rgba(20,8,36,0.45)]">
            <div className="flex min-h-[290px] sm:min-h-[340px]">
              {/* Dark plum sidebar */}
              <div className="flex w-[44px] shrink-0 flex-col items-center gap-5 bg-[#260c43] py-5 sm:w-[54px]">
                <span className="h-3 w-3 rounded-sm bg-mz-purple-bright" />
                <span className="h-1.5 w-4 rounded-full bg-white/30" />
                <span className="h-1.5 w-4 rounded-full bg-white/20" />
                <span className="h-1.5 w-4 rounded-full bg-white/20" />
                <span className="h-1.5 w-4 rounded-full bg-white/20" />
              </div>

              {/* Clean cream workspace canvas */}
              <div
                key={active.id}
                className="mz-panel-in flex flex-1 flex-col justify-between p-5 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-mz-plum/10 pb-3">
                    <span className="text-[11px] font-semibold tracking-wider text-mz-plum uppercase">
                      {active.homeTitle}
                    </span>
                    <span className="font-mono text-[10px] text-mz-plum/45">
                      MARKZYN / {active.num}
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-mz-muted-light">
                    {active.homeSubtitle}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {active.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="rounded-md border border-mz-plum/10 bg-white/75 p-2.5"
                      >
                        <span className="block h-1 w-6 rounded-full bg-mz-purple/60" />
                        <span className="mt-2 block text-[10px] leading-tight font-medium text-mz-plum/80">
                          {cap}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom deep-plum dual modules matching Figma */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="flex h-[58px] flex-col justify-between rounded-[4px] bg-[#210b3a] p-3 text-white">
                    <span className="text-[9px] tracking-widest text-white/45 uppercase">
                      Workflow
                    </span>
                    <span className="h-1.5 w-2/3 rounded-full bg-mz-purple-bright/75" />
                  </div>
                  <div className="flex h-[58px] flex-col justify-between rounded-[4px] bg-[#210b3a] p-3 text-white">
                    <span className="text-[9px] tracking-widest text-white/45 uppercase">
                      Status
                    </span>
                    <span className="text-[11px] font-semibold text-mz-lavender">
                      Active Preview
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: 4 interactive hairline rows + Explore More */}
      <div className="lg:col-span-6">
        <div className="divide-y divide-white/12 border-t border-b border-white/12">
          {featured.map((product, index) => {
            const isSelected = product.id === active.id;
            const displayIndex = String(index + 1).padStart(2, "0");

            return (
              <button
                key={product.id}
                type="button"
                onMouseEnter={() => setActiveId(product.id)}
                onFocus={() => setActiveId(product.id)}
                onClick={() => setActiveId(product.id)}
                className={`group relative -mx-3 flex w-[calc(100%+1.5rem)] items-start justify-between gap-4 overflow-hidden px-3 py-6 text-left transition-colors duration-300 ${
                  isSelected
                    ? "bg-white/[0.035]"
                    : "hover:bg-white/[0.04]"
                }`}
              >
                {/* Animated purple accent underline sweeping left -> right */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out ${
                    isSelected
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                <div className="flex items-start gap-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                  <span
                    className={`mt-1 font-mono text-[11px] transition-colors duration-300 ${
                      isSelected
                        ? "text-mz-purple-bright"
                        : "text-white/35 group-hover:text-mz-purple-bright"
                    }`}
                  >
                    {displayIndex}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 sm:text-xl ${
                        isSelected
                          ? "text-white"
                          : "text-white/75 group-hover:text-white"
                      }`}
                    >
                      {product.homeTitle}
                    </h3>
                    <p
                      className={`mt-1 text-[13px] leading-relaxed transition-colors duration-300 ${
                        isSelected
                          ? "text-white/75"
                          : "text-mz-muted group-hover:text-white/80"
                      }`}
                    >
                      {product.homeSubtitle}
                    </p>
                  </div>
                </div>

                {/* Crisp diagonal double-arrow slide matching Work cards */}
                <span
                  aria-hidden="true"
                  className={`relative mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
                    isSelected
                      ? "text-mz-purple-bright"
                      : "text-white/40 group-hover:bg-mz-purple/20 group-hover:text-mz-purple-bright"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                  <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <SweepButton href="/products" label="Explore More" size="md" />
        </div>
      </div>
    </div>
  );
}
