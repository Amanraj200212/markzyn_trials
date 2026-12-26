"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ProductConceptVisual } from "@/components/products/ProductConceptVisual";
import { PRODUCTS } from "@/data/products";

export function ProductsClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("active");
  const initialId =
    PRODUCTS.find((p) => p.id === initialParam)?.id ?? PRODUCTS[0].id;

  const [activeId, setActiveId] = useState<string>(initialId);

  useEffect(() => {
    const param = searchParams.get("active");
    if (param && PRODUCTS.some((p) => p.id === param)) {
      setActiveId(param);
    }
  }, [searchParams]);

  const active = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  return (
    <section className="bg-mz-cream text-mz-plum">
      <div className="mx-auto max-w-[1302px] px-5 py-16 sm:px-8 sm:py-20 lg:px-[60px] lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left Sticky Active System Card */}
          <div className="lg:col-span-6 lg:border-r lg:border-mz-plum/12 lg:pr-12">
            <div className="lg:sticky lg:top-[104px]">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] uppercase">
                <span className="text-mz-purple">ACTIVE SYSTEM</span>
                <span className="text-mz-plum">
                  {active.num} / {active.name}
                </span>
              </div>

              <div
                key={active.id}
                className="mz-panel-in relative mt-4 flex flex-col justify-between overflow-hidden rounded-[6px] bg-mz-plum-surface p-7 text-white shadow-[0_24px_60px_-24px_rgba(20,8,36,0.55)] sm:p-9"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-white/55 uppercase">
                  <span>MARKZYN / {active.num}</span>
                  <span>CONCEPT PREVIEW</span>
                </div>

                <div className="my-4">
                  <ProductConceptVisual product={active} />
                </div>

                <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-none font-bold tracking-[-0.03em] text-white">
                  {active.name}
                </h2>
              </div>

              <p className="mt-4 text-[12px] text-mz-muted-light">
                Concept preview. Product capabilities require confirmation
                before publishing.
              </p>
            </div>
          </div>

          {/* Right Product Index (01–07) */}
          <div className="lg:col-span-6 lg:pl-12">
            <p className="mz-eyebrow text-mz-purple">THE PRODUCT INDEX</p>

            <div className="mt-6 divide-y divide-mz-plum/14 border-t border-b border-mz-plum/14">
              {PRODUCTS.map((product) => {
                const isSelected = product.id === active.id;

                return (
                  <div key={product.id} className="py-7">
                    <button
                      type="button"
                      onClick={() => setActiveId(product.id)}
                      className="flex w-full items-start gap-6 text-left"
                    >
                      <span
                        className={`mt-2 font-mono text-[11px] ${
                          isSelected ? "text-mz-purple" : "text-mz-plum/35"
                        }`}
                      >
                        {product.num}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] transition-colors ${
                          isSelected
                            ? "text-mz-purple"
                            : "text-mz-plum hover:text-mz-purple"
                        }`}
                      >
                        {product.name}
                      </span>
                    </button>

                    {isSelected && (
                      <div className="mz-panel-in mt-3 pl-10">
                        <p className="max-w-[380px] text-[14px] leading-relaxed text-mz-muted-light">
                          {product.description}
                        </p>

                        <Link
                          href={`/products/${product.id}`}
                          className="group mt-6 flex items-center justify-center gap-2 border-b border-mz-plum pb-3 text-[13px] font-semibold text-mz-plum transition-colors hover:border-mz-purple hover:text-mz-purple"
                        >
                          <span>Explore Product</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
