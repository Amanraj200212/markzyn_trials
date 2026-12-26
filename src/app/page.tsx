import { ArrowUpRight } from "lucide-react";
import { HeroSculpture } from "@/components/ui/HeroSculpture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { SweepButton } from "@/components/ui/SweepButton";
import { DisciplinesShowcase } from "@/components/home/DisciplinesShowcase";
import { RealProjectsShowcase } from "@/components/home/RealProjectsShowcase";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ToolsShowcase } from "@/components/home/ToolsShowcase";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { CtaSection } from "@/components/layout/CtaSection";
import {
  SITE_CONFIG,
  TECH_STACK,
  WHY_MARKZYN,
} from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative -mt-[108px] flex min-h-screen flex-col justify-between overflow-x-clip bg-mz-black pt-[140px] lg:flex-row lg:items-center lg:pt-[108px]">
        <div className="relative z-20 mx-auto w-full max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="max-w-[860px]">
            <p className="mz-eyebrow text-white/75">{SITE_CONFIG.tagline}</p>

            <h1 className="mz-display mt-6 text-[clamp(2.65rem,6.8vw,6.2rem)] font-bold tracking-[-0.055em] text-white">
              <span className="block whitespace-nowrap">
                BIG IDEAS
                <span className="sr-only">.</span>
                <span
                  aria-hidden="true"
                  className="ml-[0.04em] inline-block h-[0.155em] w-[0.155em] rounded-full bg-current align-baseline"
                />
              </span>
              <span className="mt-1 block whitespace-nowrap">
                BOLD MOVES
                <span className="sr-only">.</span>
                <span
                  aria-hidden="true"
                  className="ml-[0.04em] inline-block h-[0.155em] w-[0.155em] rounded-full bg-current align-baseline"
                />
              </span>
            </h1>

            <div className="mt-12 flex flex-wrap items-center gap-6 sm:mt-16 lg:mt-28">
              <p className="max-w-[215px] text-[13.5px] leading-snug text-white/80">
                Creative thinking meets business execution.
              </p>
              <SweepButton href="/work" label="Explore Work" size="md" />
            </div>
          </div>
        </div>

        {/* Enlarged Hero Sculpture spanning right edge flush to bottom */}
        <div className="mt-16 ml-auto w-full max-w-[540px] self-end sm:mt-20 lg:pointer-events-auto lg:absolute lg:-right-3 lg:bottom-0 lg:z-10 lg:mt-0 lg:aspect-[580/385] lg:w-[clamp(660px,57vw,1080px)] lg:max-w-none">
          <HeroSculpture />
        </div>
      </section>

      {/* 2. FOUR DISCIPLINES */}
      <section
        id="disciplines"
        className="relative overflow-hidden bg-mz-black py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="lg:pl-[8%]">
            <SectionHeading
              boldLine="FOUR DISCIPLINES."
              italicLine={"ONE CONNECTED\nAPPROACH."}
              size="section"
            />
          </div>

          <DisciplinesShowcase />
        </div>
      </section>

      {/* 3. REAL PROJECTS (Deep Plum Band — animated intro + 3-col grid) */}
      <RealProjectsShowcase />

      <WaveDivider topColor="#17052b" bottomColor="#000000" variant="rise-right" />

      {/* 4. PROCESS — CLARITY IN. IMPACT OUT. */}
      <section className="bg-mz-black pt-10 pb-28 sm:pt-14 sm:pb-36 lg:pt-16 lg:pb-44">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="lg:pl-[12%]">
            <SectionHeading
              boldLine="CLARITY IN."
              italicLine="IMPACT OUT."
              size="section"
            />
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* 5. PRODUCTS PREVIEW — TECHNOLOGY THAT MAKES BUSINESS SIMPLER. */}
      <section className="bg-mz-black pt-16 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="lg:pl-[18%]">
            <SectionHeading
              boldLine={"TECHNOLOGY THAT\nMAKES"}
              italicLine="BUSINESS SIMPLER."
              size="hero"
              className="max-w-[900px]"
            />
          </div>

          <ProductsPreview />
        </div>
      </section>

      <WaveDivider topColor="#000000" bottomColor="#efe8f8" variant="dip-center" />

      {/* 6. PRACTICAL TOOLS & TECHNOLOGY STACK (Lavender → White) */}
      <section
        className="pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16"
        style={{
          background:
            "linear-gradient(180deg, #efe8f8 0%, #e9ddf5 42%, #f4effa 76%, #ffffff 100%)",
        }}
      >
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="pt-4 lg:ml-[38%] lg:pt-8">
            <SectionHeading
              boldLine="PRACTICAL TOOLS."
              italicLine="SMARTER DECISIONS."
              align="left"
              theme="light"
              size="section"
            />
          </div>

          <p className="mt-10 max-w-[360px] text-[14.5px] leading-[1.6] text-[#5c5566] sm:mt-12 lg:mt-16">
            Early-stage interactive concepts designed to turn complex questions
            into a clearer next move.
          </p>

          <ToolsShowcase />

          <div className="mt-10 flex justify-end">
            <SweepButton href="/tools" label="View More" size="md" className="px-7" />
          </div>

          {/* Technology we work with (top + bottom hairline dividers matching reference) */}
          <div className="mt-10 border-t-2 border-b border-t-mz-plum/20 border-b-mz-plum/14 py-10">
            <p className="mz-eyebrow text-mz-plum/60">TECHNOLOGY WE WORK WITH</p>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK.map((row) => (
                <div key={row.pillar}>
                  <p className="font-display text-xs font-bold tracking-[0.08em] text-mz-plum uppercase">
                    {row.pillar}
                  </p>
                  <p className="mt-2 text-[13px] text-mz-muted-light">
                    {row.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider
        topColor="#ffffff"
        bottomColor="#17052b"
        variant="crest-center"
      />

      {/* 7. WHY MARKZYN (Deep Plum Band matching wave #17052b seamlessly) */}
      <section className="bg-[#17052b] pt-10 pb-24 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left eyebrow + 4-line heading + iconic purple M/Z card */}
            <div className="lg:col-span-5">
              <p className="mz-eyebrow text-white/55">WHY MARKZYN</p>

              <div className="mt-14 sm:mt-20">
                <SectionHeading
                  boldLine={"CREATIVITY\nIS GOOD."}
                  italicLine={"PROGRESS\nIS BETTER."}
                  size="section"
                />
              </div>

              <div className="relative mt-12 flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-[6px] bg-mz-purple p-6 sm:p-7">
                {/* Bold stylized M mark cropped left matching home_4.png */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 130"
                  className="absolute top-1/2 -left-4 h-[86%] -translate-y-1/2"
                >
                  <path
                    d="M0,12 L42,12 L140,65 L42,118 L0,118 L0,96 L94,65 L0,34 Z"
                    fill="#FFFFFF"
                  />
                </svg>

                <span className="relative self-end text-[11px] font-semibold tracking-[0.14em] text-white/75 uppercase">
                  Markzyn
                </span>
                <p className="relative self-end text-[12px] font-medium text-white/90">
                  Think outward.
                </p>
              </div>
            </div>

            {/* Right: 6 numbered hairline rows starting aligned cleanly below the crest */}
            <div className="lg:col-span-7 lg:mt-8">
              <div className="divide-y divide-white/14 border-t border-b border-white/14">
                {WHY_MARKZYN.map((item) => (
                  <div
                    key={item.num}
                    className="group relative -mx-3 flex items-start justify-between gap-4 overflow-hidden px-3 py-8 transition-colors duration-300 hover:bg-white/[0.04]"
                  >
                    {/* Animated purple accent underline sweeping left -> right */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />

                    <div className="flex items-start gap-7 transition-transform duration-300 ease-out group-hover:translate-x-1.5 sm:gap-9">
                      <span className="mt-1.5 font-mono text-[11px] text-white/40 transition-colors duration-300 group-hover:text-mz-purple-bright">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="font-display text-[20px] leading-tight font-normal tracking-[-0.02em] text-white/85 uppercase transition-colors duration-300 group-hover:text-white sm:text-[23px]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-mz-muted transition-colors duration-300 group-hover:text-white/80">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Crisp diagonal double-arrow slide matching ProductsPreview */}
                    <span
                      aria-hidden="true"
                      className="relative mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-white/25 transition-colors duration-300 group-hover:bg-mz-purple/20 group-hover:text-mz-purple-bright"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                      <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="bg-mz-black py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="mz-display text-[clamp(2.8rem,5.2vw,4.35rem)] font-bold text-white">
                FAQS
              </h2>
              <p className="mt-3 text-[15px] text-mz-muted">
                Clear answers before we start.
              </p>
            </div>
            <div className="lg:col-span-8 lg:min-h-[600px]">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 9. GLOBAL CTA */}
      <CtaSection />
    </>
  );
}
