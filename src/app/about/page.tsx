import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { CtaSection } from "@/components/layout/CtaSection";
import {
  AboutExpertiseSection,
  AboutOrbitHero,
  OurStoryTimeline,
} from "@/components/about/AboutConcepts";
import { ABOUT_PARAGRAPHS, PRINCIPLES, TEAM_MEMBERS } from "@/data/team";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the team and principles behind Markzyn—connecting creative thinking, technology, and business clarity.",
};

export default function AboutPage() {
  const rowOne = TEAM_MEMBERS.filter((m) => m.row === 1);
  const rowTwo = TEAM_MEMBERS.filter((m) => m.row === 2);

  return (
    <>
      {/* 1. Orbital Growth Partner Hub (Concept 6) */}
      <AboutOrbitHero />

      {/* 2. Stacked Photos, Spinning Badge & Ring Progress Bars (Concept 4) */}
      <AboutExpertiseSection />

      {/* 3. Our Story 6-Chapter Timeline (Concept 5) */}
      <OurStoryTimeline />

      {/* 4. Original About Page Content (Current) */}
      {/* HERO */}
      <section className="bg-mz-black pt-20 pb-20 sm:pt-24 sm:pb-28 lg:pt-28">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-center gap-10 lg:flex-row lg:items-start lg:gap-12">
            <div className="shrink-0">
              <SectionHeading
                as="h2"
                boldLine={"THE PEOPLE\nBEHIND THE"}
                italicLine="PROGRESS."
                size="hero"
                className="whitespace-nowrap"
              />
            </div>
            <div className="max-w-[440px] space-y-6 lg:pt-[2px]">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[14.5px] leading-[1.62] text-white/50"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MEET OUR TEAM */}
      <section
        id="team"
        className="scroll-mt-[88px] bg-mz-black py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <p className="mz-eyebrow mb-8 text-white/75">MEET OUR TEAM</p>

          {/* Row 1 — 3 larger portrait cards */}
          <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-5 sm:grid-cols-3">
            {rowOne.map((member) => (
              <div
                key={member.name}
                className="group relative overflow-hidden rounded-[10px] border border-white/10 bg-[#08142c]"
              >
                <ImageSlot
                  label={`${member.name} portrait`}
                  fileHint={member.imagePath}
                  theme="team"
                  className="aspect-[4/4.3] w-full rounded-none border-0 pb-16"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-4 pt-8 pb-3.5 backdrop-blur-[2px]">
                  <div>
                    <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
                      {member.name}
                    </h2>
                    <p className="text-[11px] text-white/65">{member.role}</p>
                  </div>
                  <a
                    href={member.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-[13px] font-bold tracking-tight text-white/70 transition-colors hover:text-mz-purple-bright"
                  >
                    in
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 — 4 portrait cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rowTwo.map((member) => (
              <div
                key={member.name}
                className="group relative overflow-hidden rounded-[10px] border border-white/10 bg-[#08142c]"
              >
                <ImageSlot
                  label={`${member.name} portrait`}
                  fileHint={member.imagePath}
                  theme="team"
                  className="aspect-[4/4.3] w-full rounded-none border-0 pb-16"
                  compact
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-4 pt-8 pb-3.5 backdrop-blur-[2px]">
                  <div>
                    <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
                      {member.name}
                    </h2>
                    <p className="text-[11px] text-white/65">{member.role}</p>
                  </div>
                  <a
                    href={member.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-[13px] font-bold tracking-tight text-white/70 transition-colors hover:text-mz-purple-bright"
                  >
                    in
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PRINCIPLES */}
      <section className="bg-mz-black py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <p className="mz-eyebrow mb-8 text-white/75">OUR PRINCIPLES</p>

          <div className="divide-y divide-white/12 border-t border-b border-white/12">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="group relative -mx-3 grid grid-cols-1 items-center gap-3 overflow-hidden px-3 py-8 transition-colors duration-300 hover:bg-white/[0.04] sm:grid-cols-12 sm:gap-6"
              >
                {/* Animated purple accent underline sweeping left -> right */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <span className="font-mono text-[11px] text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-mz-purple-bright sm:col-span-1">
                  {principle.num}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white/90 transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-mz-purple-bright sm:col-span-4 sm:text-2xl">
                  {principle.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-mz-muted transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-white/85 sm:col-span-6 sm:text-[14px]">
                  {principle.description}
                </p>
                <div className="hidden justify-end sm:col-span-1 sm:flex">
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-white/25 transition-colors duration-300 group-hover:bg-mz-purple/20 group-hover:text-mz-purple-bright"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                    <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIND US. MEET US. */}
      <section className="bg-mz-black pt-8 pb-28 sm:pb-32">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                boldLine="FIND US."
                italicLine="MEET US."
                size="section"
              />

              <div className="mt-14 divide-y divide-white/12 border-t border-b border-white/12">
                <div className="grid grid-cols-3 gap-4 py-4 text-[12px]">
                  <span className="font-semibold tracking-[0.12em] text-white/45 uppercase">
                    ADDRESS
                  </span>
                  <span className="col-span-2 text-white/80">
                    {SITE_CONFIG.address}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 py-4 text-[12px]">
                  <span className="font-semibold tracking-[0.12em] text-white/45 uppercase">
                    HOURS
                  </span>
                  <span className="col-span-2 text-white/80">
                    {SITE_CONFIG.hours}
                  </span>
                </div>
              </div>

              <a
                href={SITE_CONFIG.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-white/80 uppercase transition-colors hover:text-mz-purple-bright"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <ImageSlot
                label={`Office location map — ${SITE_CONFIG.mapNote}`}
                fileHint="/images/about/office-map.png"
                theme="light"
                className="aspect-[16/10] w-full rounded-[20px]"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
