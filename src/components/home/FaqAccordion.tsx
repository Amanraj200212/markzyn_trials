"use client";

import { useState } from "react";
import { FAQS } from "@/data/faqs";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-white/12 border-t border-b border-white/12">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${item.num}`;

        return (
          <div
            key={item.num}
            className={`group relative transition-colors duration-300 ${
              isOpen ? "bg-white/[0.03]" : "hover:bg-white/[0.025]"
            }`}
          >
            {/* Subtle purple underline accent when active or hovered */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-left bg-gradient-to-r from-mz-purple-bright/80 via-mz-purple/50 to-transparent transition-transform duration-300 ease-out ${
                isOpen
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              className="flex w-full items-center justify-between gap-6 px-2 py-6 text-left sm:px-3"
            >
              <div className="flex items-center gap-5 sm:gap-7">
                <span
                  className={`font-mono text-[13px] transition-colors duration-300 ${
                    isOpen
                      ? "text-mz-purple-bright"
                      : "text-white/40 group-hover:text-mz-purple-bright"
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`text-[18px] font-medium transition-colors duration-300 sm:text-[20px] ${
                    isOpen
                      ? "text-white"
                      : "text-white/90 group-hover:text-mz-purple-bright"
                  }`}
                >
                  {item.question}
                </span>
              </div>

              {/* Rotating + / - morph icon */}
              <span
                aria-hidden="true"
                className="relative flex h-8 w-8 shrink-0 items-center justify-center text-white/70"
              >
                <span
                  className={`absolute h-[1.5px] w-4 rounded-full transition-all duration-300 ease-out ${
                    isOpen
                      ? "rotate-180 bg-mz-purple-bright"
                      : "rotate-0 bg-white/75 group-hover:bg-white"
                  }`}
                />
                <span
                  className={`absolute h-4 w-[1.5px] rounded-full transition-all duration-300 ease-out ${
                    isOpen
                      ? "scale-y-0 rotate-90 bg-mz-purple-bright opacity-0"
                      : "scale-y-100 rotate-0 bg-white/75 opacity-100 group-hover:bg-white"
                  }`}
                />
              </span>
            </button>

            {/* Smooth CSS grid row height animation */}
            <div
              id={panelId}
              role="region"
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-2 pt-0 pb-7 pl-12 pr-10 text-[15.5px] leading-relaxed text-mz-muted sm:px-3 sm:pl-16">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
