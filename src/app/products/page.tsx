import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsClient } from "@/components/products/ProductsClient";
import { CtaSection } from "@/components/layout/CtaSection";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Markzyn's 01—07 connected business systems: AI Voice Agent, OMS, CRM, ERP/EMS, RapidSend, Lead Generation, and Email Automation.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-mz-black pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <p className="mz-eyebrow mb-5 text-white/75">OUR PRODUCTS / 01—07</p>
          <h1 className="mz-display max-w-[960px] text-[clamp(2.85rem,6.6vw,5.4rem)] text-white">
            <span className="block font-black">TECHNOLOGY THAT MAKES</span>
            <span className="mz-display-italic mt-1 block text-[0.82em] font-light">
              BUSINESS SIMPLER
              <span className="sr-only">.</span>
              <span
                aria-hidden="true"
                className="ml-[0.04em] inline-block h-[0.14em] w-[0.14em] -skew-x-6 rounded-full bg-current align-baseline"
              />
            </span>
          </h1>
          <p className="mt-8 max-w-[440px] text-[15px] leading-relaxed text-mz-muted">
            From digital foundations to intelligent automation, we connect the
            capabilities businesses need to move forward.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <section className="min-h-[600px] bg-mz-cream" aria-busy="true" />
        }
      >
        <ProductsClient />
      </Suspense>

      <CtaSection />
    </>
  );
}
