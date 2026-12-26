import type { Metadata } from "next";
import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { CtaSection } from "@/components/layout/CtaSection";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Insights, articles, and guides published by Markzyn.",
};

export default function BlogsPage() {
  return (
    <>
      <section className="bg-mz-black pt-14 pb-28 sm:pt-20 sm:pb-32">
        <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
          <h1 className="sr-only">Markzyn Blogs</h1>

          <div className="space-y-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-white/[0.06] bg-mz-plum-card transition-all duration-200 hover:border-mz-purple/45 hover:bg-[#1e0838] sm:flex-row sm:items-stretch"
              >
                <div className="w-full shrink-0 sm:w-[270px] md:w-[310px]">
                  <ImageSlot
                    label={post.imageSlotLabel}
                    fileHint={post.imagePath}
                    compact
                    className="h-full min-h-[168px] w-full rounded-none border-0"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center px-6 py-7 sm:px-10">
                  <span className="text-[12px] font-medium text-mz-purple-bright">
                    {post.category}
                  </span>
                  <h2 className="font-display mt-2 text-lg leading-snug font-bold tracking-[-0.015em] text-white transition-colors group-hover:text-mz-lavender sm:text-[22px]">
                    {post.title}
                  </h2>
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
