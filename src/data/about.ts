export interface OrbitNode {
  id: string;
  label: string;
  /** Angle around the orbital ring in degrees (-90 is top / 12 o'clock) */
  angle: number;
  note: string;
}

export interface AboutSkill {
  label: string;
  /** Percentage from 0 to 100 */
  pct: number;
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface StoryChapter {
  num: string;
  title: string;
  body: string;
}

export interface AboutPhotoSlot {
  label: string;
  fileHint: string;
}

/* -------------------------------------------------------------------------- */
/* Section 1 — About Hero & Interactive Orbital Capability Hub                */
/* -------------------------------------------------------------------------- */
export const ABOUT_HERO = {
  eyebrow: "About Markzyn",
  headlineLines: {
    line1: "More Than a",
    line2: "Digital Agency.",
    line3: "A Growth Partner for",
    line4: "Ambitious Businesses.",
  },
  description:
    "MarkZyn brings business strategy, marketing, design, technology and automation together to solve real business challenges and create measurable, sustainable growth.",
  primaryCta: {
    label: "Meet Our Team",
    href: "#team",
  },
  secondaryCta: {
    label: "Our Story",
    href: "#our-story",
  },
  hubLetters: {
    left: "M",
    right: "Z",
  },
  flowSteps: ["BUSINESS", "STRATEGY", "SOLUTIONS", "GROWTH"] as const,
} as const;

export const ORBIT_NODES: OrbitNode[] = [
  {
    id: "strategy",
    label: "STRATEGY",
    angle: -90,
    note: "Diagnose the real constraint before building anything.",
  },
  {
    id: "marketing",
    label: "MARKETING",
    angle: -30,
    note: "SEO, campaigns, and funnels built to generate demand.",
  },
  {
    id: "design",
    label: "DESIGN",
    angle: 30,
    note: "Clear brand identity and conversion-focused UI/UX.",
  },
  {
    id: "technology",
    label: "TECHNOLOGY",
    angle: 90,
    note: "Web platforms, CRM, ERP, and custom business software.",
  },
  {
    id: "automation",
    label: "AUTOMATION",
    angle: 150,
    note: "AI workflows that remove repetitive manual operations.",
  },
  {
    id: "data",
    label: "DATA",
    angle: 210,
    note: "Dashboards and reporting tied to real business outcomes.",
  },
];

/* -------------------------------------------------------------------------- */
/* Section 2 — Expertise, Stacked Photos, Rotating Badge & Stats              */
/* -------------------------------------------------------------------------- */
export const ABOUT_EXPERTISE = {
  eyebrow: "About Us",
  headlineLine1: "Empowering Your Success",
  headlineLine2: "with Digital Expertise",
  description:
    "We bring strategy, design, technology, and automation together so growing businesses stop juggling disconnected vendors. Every engagement starts by understanding how you earn and where operations leak time.",
  badgeText: "• HIRE US • WORK WITH US",
  badgeHref: "/contact",
  badgeAriaLabel: "Start a project with Markzyn",
  cta: {
    label: "About Us",
    href: "/contact",
  },
  topPhoto: {
    label: "Team strategy session",
    fileHint: "/images/about/split-top.jpg",
  } satisfies AboutPhotoSlot,
  bottomPhoto: {
    label: "Engineers & designers collaborating",
    fileHint: "/images/about/split-bottom.jpg",
  } satisfies AboutPhotoSlot,
} as const;

export const ABOUT_SKILLS: AboutSkill[] = [
  { label: "Marketing & Business Growth", pct: 85 },
  { label: "Creativity & Product Design", pct: 80 },
  { label: "Systems & Workflow Automation", pct: 95 },
];

export const ABOUT_STATS: AboutStat[] = [
  { value: "6+", label: "Core Case Studies" },
  { value: "4", label: "Service Pillars" },
  { value: "15K+", label: "Products Supported" },
  { value: "7", label: "Team Specialists" },
];

/* -------------------------------------------------------------------------- */
/* Section 3 — Our Story 6-Chapter Vertical Timeline                          */
/* -------------------------------------------------------------------------- */
export const OUR_STORY_HEADER = {
  eyebrow: "Our Story",
  heading: "Our Story",
  subtitle:
    "Built around a simple belief: business growth starts with understanding the business.",
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    num: "01",
    title: "The Beginning",
    body: "MarkZyn was created around a simple observation: businesses were buying services, not solutions. A website here, ads there, software somewhere else — with nobody responsible for whether any of it moved the business forward.",
  },
  {
    num: "02",
    title: "Understanding Businesses",
    body: "The work started with listening. Understanding how a business actually earns, where enquiries come from, where they leak, and which constraint is really holding growth back.",
  },
  {
    num: "03",
    title: "Beyond Digital",
    body: "Presence alone was never the answer. MarkZyn expanded beyond websites and campaigns into strategy, technology, software and automation so the right tool could be chosen for the right problem.",
  },
  {
    num: "04",
    title: "Building the Team",
    body: "Cross-functional expertise across strategy, business development, design, development, security and AI automation — brought together instead of bought separately.",
  },
  {
    num: "05",
    title: "MarkZyn Today",
    body: "A business growth and solutions partner: diagnose the constraint, sequence the work, build in phases and judge every engagement on business outcomes.",
  },
  {
    num: "06",
    title: "The Future",
    body: "Building connected solutions — strategy, systems and automation working as one — for sustainable business growth.",
  },
];
