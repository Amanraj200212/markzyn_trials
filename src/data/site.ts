export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SITE_CONFIG = {
  name: "Markzyn",
  url: "https://markzyn.com",
  email: "hello@markzyn.com",
  phoneHref: "tel:+910000000000",
  whatsappHref: "https://wa.me/910000000000",
  address: "Complete office address to be confirmed",
  hours: "Office hours to be confirmed",
  mapNote: "Ambala Road, Dera Bassi, Punjab-140603",
  directionsHref:
    "https://maps.google.com/?q=Ambala+Road+Dera+Bassi+Punjab+140603",
  tagline: "BUILD / GROW / MANAGE / AUTOMATE",
  description:
    "Markzyn connects creative thinking, technology, business software, and intelligent automation to help businesses move forward.",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "WhatsApp", href: "https://wa.me/910000000000" },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
];

export const FOOTER_EXPLORE = [
  { label: "Work", href: "/work" },
  { label: "What We Do", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const TECH_STACK = [
  { pillar: "BUILD", items: "React · Shopify · WordPress · Figma" },
  { pillar: "GROW", items: "Google Ads · Meta · LinkedIn" },
  { pillar: "MANAGE", items: "Zoho · Tally · Workspace" },
  { pillar: "AUTOMATE", items: "n8n · Make · Zapier · OpenAI" },
] as const;

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Understand",
    description:
      "We learn the business, its people, customers and real operational context before proposing anything.",
  },
  {
    num: "02",
    title: "Strategize",
    description:
      "We define the right approach, services and implementation plan aligned to your goals.",
  },
  {
    num: "03",
    title: "Build",
    description:
      "We design, develop, configure and connect the solutions that bring the plan to life.",
  },
  {
    num: "04",
    title: "Launch",
    description:
      "We test, refine and put the work into the world with clarity and confidence.",
  },
  {
    num: "05",
    title: "Optimize",
    description:
      "We monitor, learn and support continuous improvement as your business evolves.",
  },
] as const;

export const WHY_MARKZYN = [
  {
    num: "01",
    title: "Business-first approach",
    description: "Understand the need before recommending the solution.",
  },
  {
    num: "02",
    title: "End-to-end solutions",
    description: "Connect strategy, development, marketing and operations.",
  },
  {
    num: "03",
    title: "Practical experience",
    description: "Focus on useful implementation and real requirements.",
  },
  {
    num: "04",
    title: "Customized solutions",
    description: "Adapt every engagement to the individual business.",
  },
  {
    num: "05",
    title: "Result-oriented delivery",
    description: "Work toward clear, measurable business objectives.",
  },
  {
    num: "06",
    title: "Long-term partnership",
    description: "Support the next stage, not only the first launch.",
  },
] as const;
