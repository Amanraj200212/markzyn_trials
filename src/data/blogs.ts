export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  imagePath: string;
  imageSlotLabel: string;
}

/**
 * Entries match Figma frame 1:3397 exactly.
 * Replace with Markzyn agency articles and add matching thumbnails in public/images/blogs/.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "200-popular-indian-dog-names",
    category: "Dog Health Guide",
    title: "200+ Popular Indian Dog Names – Cute, Meaningful & Trending Ideas",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-01.jpg",
    imageSlotLabel: "Blog thumbnail 01",
  },
  {
    slug: "dog-vomiting-indian-pet-parents",
    category: "Dog Health Guide",
    title: "Dog Vomiting – The Thing that Every indian Pet parents should know",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-02.jpg",
    imageSlotLabel: "Blog thumbnail 02",
  },
  {
    slug: "best-eye-drops-for-dogs",
    category: "Dog Health Guide",
    title: "Best Eye Drops for Dogs: Uses, Types & Care Tips",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-03.jpg",
    imageSlotLabel: "Blog thumbnail 03",
  },
  {
    slug: "choose-joint-supplement-glucosamine-chondroitin",
    category: "Uncategorized",
    title:
      "How to Choose a Joint Supplement with Glucosamine and Chondroitin",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-04.jpg",
    imageSlotLabel: "Blog thumbnail 04",
  },
  {
    slug: "5-common-indian-foods-safely-feed-dog",
    category: "Dog Health Guide",
    title: "5 Common Indian Foods You Can Safely Feed Your Dog",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-05.jpg",
    imageSlotLabel: "Blog thumbnail 05",
  },
  {
    slug: "expert-guide-cat-health-happiness-india",
    category: "Cat Health Guide",
    title: "Expert Guide to Cat Health & Happiness in India",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-06.jpg",
    imageSlotLabel: "Blog thumbnail 06",
  },
  {
    slug: "spot-signs-of-pain-in-a-cat",
    category: "Uncategorized",
    title: "How to Spot the Signs of Pain in a Cat?",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-07.jpg",
    imageSlotLabel: "Blog thumbnail 07",
  },
  {
    slug: "keep-dog-healthy-happy-india",
    category: "Uncategorized",
    title: "How Can You Keep Your Dog Healthy and Happy in India?",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-08.jpg",
    imageSlotLabel: "Blog thumbnail 08",
  },
  {
    slug: "5-fun-ways-keep-dog-active-indoors",
    category: "Uncategorized",
    title: "5 Fun Ways to Keep Your Dog Active Indoors",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-09.jpg",
    imageSlotLabel: "Blog thumbnail 09",
  },
  {
    slug: "deal-with-separation-anxiety-in-dogs",
    category: "Uncategorized",
    title: "How to Deal with Separation Anxiety in Dogs",
    excerpt:
      "A curated placeholder article entry matching Figma frame 1:3397. Swap copy and thumbnail inside src/data/blogs.ts when editorial content is ready.",
    imagePath: "/images/blogs/post-10.jpg",
    imageSlotLabel: "Blog thumbnail 10",
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
