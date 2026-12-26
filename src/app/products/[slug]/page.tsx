import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProductConceptVisual } from "@/components/products/ProductConceptVisual";
import { VoiceAgentShowcase } from "@/components/products/VoiceAgentShowcase";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SweepButton } from "@/components/ui/SweepButton";
import { CtaSection } from "@/components/layout/CtaSection";
import { getProductById, PRODUCTS } from "@/data/products";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductById(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Products`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductById(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <article className="bg-mz-black pt-14 pb-24 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          {/* Breadcrumb + glowing back pill matching Case Study pages */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="mz-eyebrow text-white/60">
              PRODUCT / {product.num} / {product.category}
            </p>

            <Link
              href={`/products?active=${product.id}`}
              className="mz-glow-pill group relative inline-flex overflow-hidden rounded-full p-[1.5px] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="mz-glow-beam pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[240px] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #8844d8 260deg, #e0c3ff 310deg, #9c5cec 340deg, transparent 360deg)",
                }}
              />
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#0d051a] px-4.5 py-2 text-xs font-semibold tracking-[0.02em] text-white transition-colors duration-200 group-hover:bg-mz-purple">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                <span>All Products</span>
              </span>
            </Link>
          </div>

          {/* Hero */}
          <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full border border-mz-purple/45 bg-mz-purple/15 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-mz-purple-bright uppercase">
                {product.statusLabel}
              </span>
              <h1 className="mz-display mt-5 max-w-[900px] text-[clamp(2.6rem,6vw,5rem)] font-bold text-white">
                {product.name}
              </h1>
              <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-mz-muted">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <SweepButton
                  href={`/contact?product=${product.id}`}
                  label="Request a Demo"
                  size="md"
                />
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[13px] font-semibold text-white/85 transition-colors hover:border-mz-purple-bright hover:text-mz-purple-bright"
                >
                  <span>Browse Index</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Highlight stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {product.highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-white/50">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Concept Preview + Reserved Screenshot Stage */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-mz-plum-surface p-7 sm:p-9 lg:col-span-5">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-white/55 uppercase">
                <span>MARKZYN / {product.num}</span>
                <span>CONCEPT VISUAL</span>
              </div>
              <ProductConceptVisual product={product} className="my-4" />
              <p className="text-[12px] text-white/55">
                Interactive preview module — customize copy and media inside{" "}
                <code className="text-mz-lavender">src/data/products.ts</code>.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ImageSlot
                label={`${product.name} product screenshot / UI preview`}
                fileHint={product.previewImagePath}
                className="h-full min-h-[320px] w-full rounded-xl"
              />
            </div>
          </div>

          {/* OVERVIEW */}
          <div className="mt-24 grid grid-cols-1 gap-8 border-t border-white/12 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mz-eyebrow text-white/75">PRODUCT OVERVIEW</p>
            </div>
            <div className="lg:col-span-8">
              <p className="font-display text-[clamp(1.35rem,2.4vw,1.95rem)] leading-[1.35] font-medium tracking-[-0.02em] text-white/90">
                {product.overview}
              </p>
              <p className="mt-6 text-[12px] text-white/40">
                Dummy template content — update features, use cases, highlights,
                and screenshot path directly in{" "}
                <code className="text-white/60">src/data/products.ts</code>.
              </p>
            </div>
          </div>

          {/* Dedicated AI Voice Agent live preview showcase */}
          {product.id === "ai-voice-agent" && <VoiceAgentShowcase />}

          {/* KEY FEATURES */}
          <div className="mt-20 border-t border-white/12 pt-16">
            <p className="mz-eyebrow text-white/75">KEY FEATURES</p>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {product.features.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-white/12 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-mz-purple/50 hover:bg-white/[0.05] sm:p-7"
                >
                  <span className="font-mono text-[11px] text-mz-purple-bright">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display mt-3 text-lg font-semibold tracking-[-0.02em] text-white">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-mz-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* USE CASES */}
          <div className="mt-20 border-t border-white/12 pt-16">
            <p className="mz-eyebrow text-white/75">EXAMPLE USE CASES</p>
            <ol className="mt-6 divide-y divide-white/12 border-t border-b border-white/12">
              {product.useCases.map((useCase, idx) => (
                <li
                  key={useCase}
                  className="group relative flex items-baseline gap-5 overflow-hidden px-2 py-5 text-[14.5px] text-white/85 transition-colors duration-300 hover:bg-white/[0.04] sm:text-[15.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-mz-purple-bright via-mz-purple to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <span className="font-mono text-[11px] text-white/35 transition-colors duration-300 group-hover:text-mz-purple-bright">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-white">
                    {useCase}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* MORE PRODUCTS */}
          <div className="mt-24 border-t border-white/12 pt-16">
            <div className="flex items-center justify-between gap-4">
              <p className="mz-eyebrow text-white/75">EXPLORE MORE PRODUCTS</p>
              <Link
                href="/products"
                className="text-xs font-semibold text-mz-purple-bright transition-colors hover:text-white"
              >
                View all ({PRODUCTS.length}) →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {otherProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.025] p-6 transition-all duration-300 hover:border-mz-purple/60 hover:bg-white/[0.05]"
                >
                  <div>
                    <span className="font-mono text-[11px] text-white/40 transition-colors group-hover:text-mz-purple-bright">
                      {item.num}
                    </span>
                    <h3 className="font-display mt-2 text-xl font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-mz-purple-bright">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-mz-muted">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 transition-colors group-hover:text-mz-purple-bright">
                    <span>Explore Product</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
