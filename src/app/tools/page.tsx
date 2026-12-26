import { Suspense } from "react";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolsClient } from "@/components/tools/ToolsClient";
import { CtaSection } from "@/components/layout/CtaSection";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Explore practical assessments, audits, calculators, and planning tools organized by intent.",
};

export default function ToolsPage() {
  return (
    <>
      <section className="w-full bg-mz-black pt-16 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <SectionHeading
            as="h1"
            eyebrow="TOOLS FOR YOUR BUSINESS"
            boldLine="PRACTICAL TOOLS."
            italicLine="SMARTER DECISIONS."
            size="section"
            className="max-w-[820px]"
          />
          <p className="mt-10 max-w-[560px] text-[15px] leading-relaxed text-mz-muted">
            Explore practical assessments and calculators designed to help
            businesses identify opportunities and make informed decisions.
          </p>
        </div>
        <div className="mx-auto mt-16 w-[86%] max-w-[1340px] border-b border-white/25 sm:mt-20" />
      </section>

      <Suspense
        fallback={
          <section className="min-h-[600px] bg-mz-black" aria-busy="true" />
        }
      >
        <ToolsClient />
      </Suspense>

      <CtaSection />
    </>
  );
}
