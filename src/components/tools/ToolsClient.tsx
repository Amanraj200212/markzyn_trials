"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUp, ArrowUpRight, Search } from "lucide-react";
import { SweepButton } from "@/components/ui/SweepButton";
import {
  TOOL_CATEGORIES,
  type ToolCategory,
  type ToolItem,
  TOOLS,
} from "@/data/tools";

function CalculatorPanel({ tool }: { tool: ToolItem }) {
  const [spend, setSpend] = useState("50000");
  const [revenue, setRevenue] = useState("185000");
  const [hours, setHours] = useState("12");
  const [rate, setRate] = useState("600");

  if (tool.id === "roi-calculator") {
    const s = Number(spend) || 0;
    const r = Number(revenue) || 0;
    const net = r - s;
    const roi = s > 0 ? ((net / s) * 100).toFixed(1) : "0.0";

    return (
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-[11px] font-medium tracking-wider text-white/60 uppercase">
            Investment (₹)
          </span>
          <input
            type="number"
            min="0"
            value={spend}
            onChange={(e) => setSpend(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white focus:border-mz-purple-bright focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-medium tracking-wider text-white/60 uppercase">
            Return (₹)
          </span>
          <input
            type="number"
            min="0"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white focus:border-mz-purple-bright focus:outline-none"
          />
        </label>
        <div className="flex flex-col justify-center rounded-lg border border-mz-purple/40 bg-mz-purple/15 px-4 py-2.5">
          <span className="text-[11px] font-medium tracking-wider text-mz-lavender uppercase">
            Estimated ROI
          </span>
          <span className="font-display text-2xl font-bold text-white">
            {roi}%
          </span>
        </div>
      </div>
    );
  }

  if (tool.id === "automation-value-finder") {
    const h = Number(hours) || 0;
    const hourly = Number(rate) || 0;
    const annualSavings = h * hourly * 52;

    return (
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-[11px] font-medium tracking-wider text-white/60 uppercase">
            Manual hrs / week
          </span>
          <input
            type="number"
            min="0"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white focus:border-mz-purple-bright focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-medium tracking-wider text-white/60 uppercase">
            Hourly cost (₹)
          </span>
          <input
            type="number"
            min="0"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white focus:border-mz-purple-bright focus:outline-none"
          />
        </label>
        <div className="flex flex-col justify-center rounded-lg border border-mz-purple/40 bg-mz-purple/15 px-4 py-2.5">
          <span className="text-[11px] font-medium tracking-wider text-mz-lavender uppercase">
            Annual Time Value
          </span>
          <span className="font-display text-2xl font-bold text-white">
            ₹{annualSavings.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    );
  }

  return null;
}

export function ToolsClient() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState<"All Tools" | ToolCategory>(
    "All Tools",
  );
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const catParam = searchParams.get("category");
    if (
      catParam &&
      TOOL_CATEGORIES.includes(catParam as "All Tools" | ToolCategory)
    ) {
      setCategory(catParam as "All Tools" | ToolCategory);
    }
    const toolParam = searchParams.get("tool");
    if (toolParam && TOOLS.some((t) => t.id === toolParam)) {
      setSelectedId(toolParam);
      document
        .getElementById("selected-tool")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchCat = category === "All Tools" || tool.category === category;
      const matchQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const selectedTool = selectedId
    ? (TOOLS.find((t) => t.id === selectedId) ?? TOOLS[3])
    : TOOLS[3];

  const handleSelectTool = (id: string) => {
    setSelectedId(id);
    document
      .getElementById("selected-tool")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* COMPLETE DIRECTORY (Black) */}
      <section
        id="tool-directory"
        className="scroll-mt-[104px] bg-mz-black pt-14 pb-24 sm:pt-20 sm:pb-28"
      >
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <p className="mz-eyebrow text-white/60">COMPLETE DIRECTORY</p>
          <h2 className="mz-display mt-5 max-w-[780px] text-[clamp(2.7rem,5.8vw,4.9rem)] font-bold text-white">
            EVERY TOOL
            <span className="sr-only">,</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 14 26"
              className="ml-[0.04em] inline-block h-[0.34em] w-[0.19em] align-baseline"
              style={{ marginBottom: "-0.13em" }}
            >
              <circle cx="7.5" cy="7" r="5.5" fill="currentColor" />
              <path
                d="M12.5 8.5 C12.5 16.5 9 21.5 2.5 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>{" "}
            ORGANIZED BY INTENT
            <span className="sr-only">.</span>
            <span
              aria-hidden="true"
              className="ml-[0.04em] inline-block h-[0.155em] w-[0.155em] rounded-full bg-current align-baseline"
            />
          </h2>

          {/* Filter pills + search input */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-b border-white/12 pb-6 md:flex-row md:items-end">
            <div
              role="tablist"
              aria-label="Filter tools by intent"
              className="flex flex-wrap items-center gap-2"
            >
              {TOOL_CATEGORIES.map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-white text-black"
                        : "border border-white/15 text-white/75 hover:border-mz-purple-bright/70 hover:text-mz-purple-bright"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="w-full md:w-[320px]">
              <label
                htmlFor="tool-search"
                className="mb-1.5 block text-[11px] font-medium text-white/50"
              >
                Search tools
              </label>
              <div className="flex items-center gap-2 border-b border-white/25 pb-2 focus-within:border-mz-purple-bright">
                <Search className="h-3.5 w-3.5 text-white/45" />
                <input
                  id="tool-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a keyword…"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 12 Tool Rows */}
          <div className="divide-y divide-white/12 border-b border-white/12">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-sm text-mz-muted">
                No tools match &ldquo;{query}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("All Tools");
                  }}
                  className="text-mz-purple-bright underline underline-offset-4"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filtered.map((tool) => {
                const isSelected = selectedId === tool.id;

                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectTool(tool.id)}
                    className={`group relative -mx-3 grid w-[calc(100%+1.5rem)] grid-cols-1 items-center gap-3 overflow-hidden px-3 py-6 text-left transition-colors duration-300 md:grid-cols-12 md:gap-6 ${
                      isSelected
                        ? "bg-white/[0.04]"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* Animated purple gradient underline sweeping left -> right */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out ${
                        isSelected
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />

                    <div className="flex items-baseline gap-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:col-span-4">
                      <span
                        className={`font-mono text-[10px] transition-colors duration-300 ${
                          isSelected
                            ? "text-mz-purple-bright"
                            : "text-white/35 group-hover:text-mz-purple-bright"
                        }`}
                      >
                        {tool.num}
                      </span>
                      <span
                        className={`font-display text-lg font-bold tracking-[-0.02em] transition-colors duration-300 sm:text-[21px] ${
                          isSelected
                            ? "text-mz-purple-bright"
                            : "text-white group-hover:text-mz-purple-bright"
                        }`}
                      >
                        {tool.name}
                      </span>
                    </div>

                    <p
                      className={`text-[13px] leading-relaxed transition-colors duration-300 md:col-span-5 ${
                        isSelected
                          ? "text-white/80"
                          : "text-mz-muted group-hover:text-white/80"
                      }`}
                    >
                      {tool.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-white/40 uppercase transition-colors duration-300 group-hover:text-white/70">
                        {tool.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {tool.proposed && (
                          <span className="rounded-full border border-mz-purple/50 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-mz-purple-bright uppercase">
                            Proposed
                          </span>
                        )}
                        <span
                          aria-hidden="true"
                          className={`relative inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
                            isSelected
                              ? "bg-mz-purple/20 text-mz-purple-bright"
                              : "text-white/50 group-hover:bg-mz-purple/20 group-hover:text-mz-purple-bright"
                          }`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                          <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* SELECTED TOOL BAND (Warm Cream) */}
      <section
        id="selected-tool"
        className="scroll-mt-[104px] bg-mz-cream py-20 text-mz-plum sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <p className="mz-eyebrow text-mz-plum/60">
                {selectedTool.category} / SELECTED TOOL
              </p>
              <h3 className="font-display mt-3 text-[clamp(2.4rem,5vw,3.9rem)] leading-none font-bold tracking-[-0.03em] text-mz-purple">
                {selectedTool.name}
              </h3>
              <p className="mt-3 max-w-[380px] text-[14px] leading-relaxed text-mz-muted-light">
                {selectedTool.description}
              </p>
            </div>

            <a
              href="#tool-directory"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-mz-plum/40 pb-1 text-xs font-medium text-mz-plum transition-colors hover:border-mz-purple hover:text-mz-purple"
            >
              <span>Return to directory</span>
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>

          {/* Deep Plum Showcase Card matching Figma */}
          <div
            key={selectedTool.id}
            className="mz-panel-in mt-12 max-w-[920px] rounded-[6px] bg-mz-plum p-8 text-white shadow-[0_28px_70px_-24px_rgba(20,8,36,0.6)] sm:p-12 lg:p-14"
          >
            <span className="inline-flex items-center rounded-full border border-mz-purple/55 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-mz-purple-bright uppercase">
              {selectedTool.proposed
                ? "PROPOSED CONCEPT"
                : selectedTool.verifiedDestination
                  ? "VERIFIED DESTINATION"
                  : `${selectedTool.category.toUpperCase()} TOOL`}
            </span>

            <h4 className="font-display mt-6 max-w-[660px] text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white">
              {selectedTool.statusHeading}
            </h4>

            <p className="mt-4 max-w-[540px] text-[13px] leading-relaxed text-white/65">
              {selectedTool.statusNote}
            </p>

            <CalculatorPanel tool={selectedTool} />

            <div className="mt-8">
              <SweepButton
                href={`/contact?tool=${selectedTool.id}`}
                label={selectedTool.ctaLabel}
                variant="cream"
                size="md"
                arrowType="up-right"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
