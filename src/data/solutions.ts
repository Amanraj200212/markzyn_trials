export interface SolutionServiceItem {
  title: string;
  description: string;
}

export interface SolutionDiscipline {
  id: "build" | "grow" | "manage" | "automate";
  tabLabel: "BUILD" | "GROW" | "MANAGE" | "AUTOMATE";
  eyebrow: string;
  heading: string;
  description: string;
  shortCardSubtitle: string;
  mediaSide: "left" | "right";
  imageSlotLabel: string;
  imagePath: string;
  items: SolutionServiceItem[];
}

export const SOLUTIONS: SolutionDiscipline[] = [
  {
    id: "build",
    tabLabel: "BUILD",
    eyebrow: "01 / Digital Foundation",
    heading: "BUILD WHAT'S NEXT.",
    description:
      "Create digital experiences that communicate clearly and work effectively.",
    shortCardSubtitle: "Create what's next.",
    mediaSide: "left",
    imageSlotLabel: "Digital foundation showcase screenshot",
    imagePath: "/images/projects/fifozone.png",
    items: [
      {
        title: "Web Design & Development",
        description:
          "Responsive business websites, e-commerce stores, and high-converting digital storefronts engineered for clarity, speed, and growth.",
      },
      {
        title: "UI/UX & Brand Design",
        description:
          "Consistent visual systems, intuitive interfaces, and structured product catalogues that make your brand immediately recognizable.",
      },
    ],
  },
  {
    id: "grow",
    tabLabel: "GROW",
    eyebrow: "02 / Audience and Leads",
    heading: "MAKE YOURSELF SEEN.",
    description:
      "Reach relevant audiences and turn visibility into business opportunities.",
    shortCardSubtitle: "Unlock new opportunities.",
    mediaSide: "right",
    imageSlotLabel: "Growth & product discovery screenshot",
    imagePath: "/images/projects/rama-batteries.png",
    items: [
      {
        title: "SEO",
        description:
          "Technical structure, on-page clarity, and content foundations designed to improve organic search discoverability over time.",
      },
      {
        title: "Social Media Marketing",
        description:
          "Strategic content calendars and brand storytelling that keep your business active and relevant across social channels.",
      },
      {
        title: "Digital Advertising",
        description:
          "Focused campaign execution across Google Ads, Meta, and LinkedIn built around qualified traffic and measurable returns.",
      },
      {
        title: "Lead Generation",
        description:
          "Connected landing flows, enquiry capture, and qualification systems that turn interest into structured sales conversations.",
      },
      {
        title: "Outdoor Advertising",
        description:
          "High-impact physical campaign creative and local visibility planning aligned with your broader brand identity.",
      },
      {
        title: "Business Consultancy",
        description:
          "Practical guidance to align digital channels, positioning, and operational readiness with your next stage of growth.",
      },
    ],
  },
  {
    id: "manage",
    tabLabel: "MANAGE",
    eyebrow: "03 / Sales and Operations",
    heading: "MAKE COMPLEX SIMPLE.",
    description:
      "Bring clarity and structure to everyday business operations.",
    shortCardSubtitle: "Make complexity manageable.",
    mediaSide: "left",
    imageSlotLabel: "Business management software screenshot",
    imagePath: "/images/projects/sushma-biotech.png",
    items: [
      {
        title: "CRM & Business Software",
        description:
          "Centralized lead tracking, customer profiles, follow-up pipelines, and team accountability tailored to your sales workflow.",
      },
      {
        title: "ERP Management",
        description:
          "Structured coordination across departments, approvals, records, and operational reporting inside a unified workspace.",
      },
      {
        title: "Inventory & Order Management",
        description:
          "Real-time stock tracking, multi-channel marketplace sync, low-stock alerts, and smooth order fulfillment pipelines.",
      },
      {
        title: "Custom Business Software",
        description:
          "Purpose-built internal tools and operational dashboards shaped around how your business actually works.",
      },
    ],
  },
  {
    id: "automate",
    tabLabel: "AUTOMATE",
    eyebrow: "04 / Processes and Workflows",
    heading: "LESS MANUAL WORK. MORE POSSIBILITIES.",
    description:
      "Connect systems and reduce repetitive work through intelligent automation.",
    shortCardSubtitle: "Work smarter, move faster.",
    mediaSide: "right",
    imageSlotLabel: "OMS & automation dashboard screenshot",
    imagePath: "/images/projects/sun-and-moon.png",
    items: [
      {
        title: "Sales & Communication Automation",
        description:
          "Automated follow-ups, enquiry routing, voice/message touchpoints, and CRM updates that keep opportunities moving.",
      },
      {
        title: "Business Process Automation",
        description:
          "Connected workflows across spreadsheets, apps, marketplaces, and notifications using n8n, Make, Zapier, and AI.",
      },
    ],
  },
];
