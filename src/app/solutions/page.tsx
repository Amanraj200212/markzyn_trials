import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionsClient } from "@/components/solutions/SolutionsClient";
import { CtaSection } from "@/components/layout/CtaSection";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Four disciplines, one connected approach: Build, Grow, Manage, and Automate.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-mz-black pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-24">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <SectionHeading
            as="h1"
            eyebrow="OUR SOLUTIONS"
            boldLine="FOUR DISCIPLINES."
            italicLine="ONE CONNECTED APPROACH."
            size="hero"
            className="max-w-[960px]"
          />
          <p className="mt-8 max-w-[440px] text-[15px] leading-relaxed text-mz-muted">
            From digital foundations to intelligent automation, we connect the
            capabilities businesses need to move forward.
          </p>
        </div>
      </section>

      <SolutionsClient />

      <CtaSection />
    </>
  );
}
