import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LaptopMockup } from "@/components/ui/LaptopMockup";
import { CtaSection } from "@/components/layout/CtaSection";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore real projects and case studies delivered by Markzyn across e-commerce, solar energy, biotech, and custom business software.",
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-mz-plum pb-28 sm:pb-32">
        <div className="mx-auto flex min-h-[52vh] max-w-[1302px] items-center px-5 py-20 sm:px-8 lg:min-h-[62vh] lg:px-[60px]">
          <div className="lg:pl-[12%]">
            <SectionHeading
              as="h1"
              boldLine="REAL PROJECTS."
              italicLine="REAL BUSINESS IMPACT."
              size="hero"
            />
          </div>
        </div>

        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
            {PROJECTS.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group flex flex-col"
              >
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                  <LaptopMockup
                    label={project.imageSlotLabel}
                    fileHint={project.imagePath}
                    flashReveal
                    flashDelayMs={idx * 90}
                  />
                </div>

                <div className="mt-7 flex flex-1 flex-col">
                  <h2 className="mz-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold text-white transition-colors group-hover:text-mz-purple-bright">
                    {project.shortName}
                  </h2>
                  <p className="mt-2.5 max-w-[460px] text-[14px] leading-relaxed text-mz-muted">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex justify-end pt-5">
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/55 text-white transition-all duration-300 group-hover:border-mz-purple group-hover:bg-mz-purple"
                    >
                      <ArrowUpRight className="h-[18px] w-[18px] transition-all duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0" />
                      <ArrowUpRight className="absolute h-[18px] w-[18px] -translate-x-5 translate-y-5 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
