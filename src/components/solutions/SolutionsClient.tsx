"use client";

import { useEffect, useRef, useState } from "react";
import { LaptopMockup } from "@/components/ui/LaptopMockup";
import { SOLUTIONS } from "@/data/solutions";

export function SolutionsClient() {
  const [activeTab, setActiveTab] = useState<string>("build");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>(
    {},
  );
  const clickLockRef = useRef<number>(0);

  const activeIndex = Math.max(
    0,
    SOLUTIONS.findIndex((s) => s.id === activeTab),
  );

  // Track visible section while scrolling (paused briefly during smooth tab clicks)
  useEffect(() => {
    const sections = SOLUTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < clickLockRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveTab(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.25, 0.5, 0.75] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleTabClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setActiveTab(id);
    // Lock scroll-spy briefly so sliding bar glides directly without intermediate flicker
    clickLockRef.current = Date.now() + 850;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const toggleItem = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      {/* Full-width 4-tab bar with silky sliding purple highlight */}
      <div className="sticky top-[88px] z-30 border-t border-b border-white/12 bg-black/90 backdrop-blur-md">
        <div className="relative mx-auto grid max-w-[1302px] grid-cols-4 divide-x divide-white/12">
          {/* Sliding active indicator gliding smoothly between BUILD / GROW / MANAGE / AUTOMATE */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-mz-purple transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />

          {SOLUTIONS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => handleTabClick(e, item.id)}
                className={`relative z-10 flex h-12 items-center justify-center text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 sm:h-14 sm:text-xs ${
                  isActive
                    ? "text-white"
                    : "text-white/65 hover:bg-white/[0.04] hover:text-mz-purple-bright"
                }`}
              >
                {item.tabLabel}
              </a>
            );
          })}
        </div>
      </div>

      {/* 4 Alternating discipline bands */}
      <div className="divide-y divide-white/8 overflow-x-clip">
        {SOLUTIONS.map((discipline) => {
          const isMediaLeft = discipline.mediaSide === "left";
          const isFocused = activeTab === discipline.id;

          return (
            <section
              key={discipline.id}
              id={discipline.id}
              className="scroll-mt-[144px] bg-mz-black py-24 sm:py-28 lg:py-32"
            >
              <div
                className={`mx-auto max-w-[1302px] px-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 lg:px-[60px] ${
                  isFocused
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1.5 opacity-80"
                }`}
              >
                {/* Right-aligned discipline heading matching Figma */}
                <div className="lg:ml-[30%]">
                  <p className="mz-eyebrow text-mz-purple-bright">
                    {discipline.eyebrow}
                  </p>
                  <h2 className="mz-display mt-6 text-[clamp(2.3rem,5vw,4.15rem)] font-bold text-white">
                    {discipline.heading}
                  </h2>
                  <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-mz-muted">
                    {discipline.description}
                  </p>
                </div>

                {/* Alternating laptop mockup + smooth service accordion */}
                <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-6 ${
                      isFocused ? "scale-100" : "scale-[0.98]"
                    } ${
                      isMediaLeft
                        ? "lg:order-1 lg:-ml-28"
                        : "lg:order-2 lg:-mr-28"
                    }`}
                  >
                    <LaptopMockup
                      label={discipline.imageSlotLabel}
                      fileHint={discipline.imagePath}
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isMediaLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="divide-y divide-white/14 border-t border-b border-white/14">
                      {discipline.items.map((service) => {
                        const key = `${discipline.id}-${service.title}`;
                        const isOpen = Boolean(openAccordions[key]);

                        return (
                          <div key={key}>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleItem(key)}
                              className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                            >
                              <span
                                className={`font-display text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 sm:text-[21px] ${
                                  isOpen
                                    ? "text-white"
                                    : "text-white/90 group-hover:text-mz-purple-bright"
                                }`}
                              >
                                {service.title}
                              </span>

                              {/* Rotating + / - morph icon */}
                              <span
                                aria-hidden="true"
                                className="relative flex h-7 w-7 shrink-0 items-center justify-center"
                              >
                                <span
                                  className={`absolute h-[1.5px] w-3.5 rounded-full transition-all duration-300 ease-out ${
                                    isOpen
                                      ? "rotate-180 bg-mz-purple-bright"
                                      : "rotate-0 bg-white/70 group-hover:bg-white"
                                  }`}
                                />
                                <span
                                  className={`absolute h-3.5 w-[1.5px] rounded-full transition-all duration-300 ease-out ${
                                    isOpen
                                      ? "scale-y-0 rotate-90 bg-mz-purple-bright opacity-0"
                                      : "scale-y-100 rotate-0 bg-white/70 opacity-100 group-hover:bg-white"
                                  }`}
                                />
                              </span>
                            </button>

                            <div
                              aria-hidden={!isOpen}
                              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isOpen
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <p className="pb-6 pr-8 text-[14px] leading-relaxed text-mz-muted">
                                  {service.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
