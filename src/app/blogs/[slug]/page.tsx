import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { CtaSection } from "@/components/layout/CtaSection";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="bg-mz-black pt-14 pb-28 sm:pt-20 sm:pb-32">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-medium text-mz-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blogs</span>
          </Link>

          <p className="mt-10 text-xs font-semibold tracking-[0.12em] text-mz-purple-bright uppercase">
            {post.category}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white">
            {post.title}
          </h1>

          <div className="mt-10">
            <ImageSlot
              label={post.imageSlotLabel}
              fileHint={post.imagePath}
              className="aspect-[16/9] w-full rounded-2xl"
            />
          </div>

          <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-mz-muted">
            <p>{post.excerpt}</p>
            <p>
              Full editorial body content can be connected to a headless CMS or
              stored in <code className="text-white/80">src/data/blogs.ts</code>{" "}
              without modifying this layout component.
            </p>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
