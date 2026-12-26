import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LaptopMockup } from "@/components/ui/LaptopMockup";
import { SweepButton } from "@/components/ui/SweepButton";
import { CtaSection } from "@/components/layout/CtaSection";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.name} Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <article className="bg-mz-black pt-14 pb-28 sm:pt-20 sm:pb-32">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          {/* Back link + Micro breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="mz-eyebrow text-white/60">{project.breadcrumb}</p>
            <Link
              href="/work"
              className="mz-glow-pill group relative inline-flex overflow-hidden rounded-full p-[1.5px] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              {/* Rotating glowing purple border beam */}
              <span
                aria-hidden="true"
                className="mz-glow-beam pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[240px] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #8844d8 260deg, #e0c3ff 310deg, #9c5cec 340deg, transparent 360deg)",
                }}
              />
              {/* Crisp pill surface */}
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#0d051a] px-4.5 py-2 text-xs font-semibold tracking-[0.02em] text-white transition-colors duration-200 group-hover:bg-mz-purple">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                <span>All Work</span>
              </span>
            </Link>
          </div>

          {/* Hero title & subtitle */}
          <h1 className="mz-display mt-10 max-w-[980px] text-[clamp(2.8rem,6.4vw,5.4rem)] font-bold text-white">
            {project.name}
          </h1>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-mz-muted">
            {project.summary}
          </p>

          {/* Centered Laptop Mockup */}
          <div className="mx-auto mt-14 max-w-[940px] sm:mt-16">
            <LaptopMockup
              label={project.imageSlotLabel}
              fileHint={project.imagePath}
            />
          </div>

          {/* BUSINESS CONTEXT */}
          <div className="mt-24 grid grid-cols-1 gap-10 lg:mt-32 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mz-eyebrow text-white/75">BUSINESS CONTEXT</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.03em] text-white">
                {project.businessContext}
              </h2>

              <div className="mt-9">
                <SweepButton
                  href={project.liveUrl}
                  label="View Site"
                  size="md"
                  arrowType="up-right"
                  external
                />
              </div>

              <p className="mt-10 max-w-[540px] text-[13px] leading-relaxed text-white/40">
                {project.challengeNote}
              </p>
            </div>
          </div>

          {/* SOLUTIONS DELIVERED / BROCHURE-REPORTED OUTCOMES */}
          <div className="mt-24 grid grid-cols-1 gap-14 lg:mt-28 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mz-eyebrow text-white/75">SOLUTIONS DELIVERED</p>
              <div className="mt-6 border-t border-white/14">
                <ol className="divide-y divide-white/12 border-b border-white/12">
                  {project.solutionsDelivered.map((item, idx) => (
                    <li
                      key={item}
                      className="group relative flex items-baseline gap-5 overflow-hidden px-2 py-5 text-[14px] text-white/90 transition-colors duration-300 hover:bg-white/[0.04] sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                      <span className="font-mono text-[11px] text-white/35 transition-colors duration-300 group-hover:text-mz-purple-bright">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-white">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div>
              <p className="mz-eyebrow text-white/75">
                BROCHURE-REPORTED OUTCOMES
              </p>
              <div className="mt-6 border-t border-white/14 pt-4">
                <p className="text-[11px] text-white/40">
                  Awaiting verification before publication.
                </p>
                <ul className="mt-4 divide-y divide-white/12 border-t border-b border-white/12">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="py-5 text-[14px] font-medium text-white/90 sm:text-[15px]"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RELATED MARKZYN PILLARS */}
          <div className="mt-24 lg:mt-28">
            <p className="mz-eyebrow text-white/75">RELATED MARKZYN PILLARS</p>
            <div className="mt-6 border-t border-white/14 pt-8">
              <div className="flex flex-wrap gap-3">
                {project.pillars.map((pillar) => (
                  <Link
                    key={pillar}
                    href={`/solutions#${pillar.toLowerCase()}`}
                    className="inline-flex h-11 min-w-[92px] items-center justify-center border border-mz-purple/55 px-5 text-[11px] font-semibold tracking-[0.12em] text-mz-purple-bright uppercase transition-colors hover:border-mz-purple-bright hover:bg-mz-purple hover:text-white"
                  >
                    {pillar}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
