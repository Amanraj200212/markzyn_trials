export type Pillar = "BUILD" | "GROW" | "MANAGE" | "AUTOMATE";

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  shortName: string;
  breadcrumb: string;
  summary: string;
  businessContext: string;
  challengeNote: string;
  liveUrl: string;
  imageSlotLabel: string;
  imagePath: string;
  solutionsDelivered: string[];
  outcomes: string[];
  pillars: Pillar[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "fifozone",
    name: "FIFOZONE",
    shortName: "FIFOZONE",
    breadcrumb: "CASE STUDY / PET PRODUCTS / E-COMMERCE",
    summary:
      "An e-commerce solution combining an online storefront with catalogue, order, and customer management capabilities.",
    businessContext:
      "An e-commerce solution combining an online storefront with catalogue, order, and customer management capabilities.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://fifozone.com",
    imageSlotLabel: "Fifozone storefront screenshot",
    imagePath: "/images/projects/fifozone.png",
    solutionsDelivered: [
      "Website development using WordPress and WooCommerce",
      "Product upload and management",
      "CRM and order management systems",
      "Payment and shipping integrations",
      "Product catalogue and brand design",
    ],
    outcomes: [
      "15,000+ products",
      "3+ marketplaces",
      "Higher online store sales",
    ],
    pillars: ["BUILD", "MANAGE", "AUTOMATE"],
  },
  {
    slug: "rama-battery",
    name: "RAMA BATTERY",
    shortName: "RAMA BATTERY",
    breadcrumb: "CASE STUDY / AUTOMOTIVE & ENERGY / BUSINESS WEBSITE",
    summary:
      "A digital storefront and battery discovery platform helping customers find the right power solution for their vehicle, home, or business.",
    businessContext:
      "A digital platform designed to simplify battery discovery and turn product enquiries into real-world sales.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://ramabattery.com",
    imageSlotLabel: "Rama Battery platform screenshot",
    imagePath: "/images/projects/rama-batteries.png",
    solutionsDelivered: [
      "Business website design & development",
      "Structured product catalogue",
      "Smart Battery Finder experience",
      "Product comparison system",
      "Lead-generation & contact flows",
      "Battery guides & educational content",
    ],
    outcomes: [
      "6 major battery categories",
      "Vehicle & backup Battery Finder",
      "Battery comparison for up to 3 models",
      "Quote & enquiry workflow",
      "Call & WhatsApp assistance",
    ],
    pillars: ["BUILD", "MANAGE", "AUTOMATE"],
  },
  {
    slug: "evergreen-energy",
    name: "EVERGREEN ENERGY",
    shortName: "EVERGREEN ENERGY",
    breadcrumb: "CASE STUDY / RENEWABLE ENERGY",
    summary:
      "A modern digital presence supporting service presentation and lead-generation activities.",
    businessContext:
      "A modern digital presence supporting service presentation and lead-generation activities.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://evergreenenergy.com",
    imageSlotLabel: "Evergreen Energy website screenshot",
    imagePath: "/images/projects/evergreen-energy.png",
    solutionsDelivered: [
      "Website design and development",
      "Product and service showcase",
      "Lead generation integration",
      "SEO optimization",
      "Fast and secure hosting",
    ],
    outcomes: [
      "More quality enquiries",
      "Better online visibility",
      "Clearer brand presentation",
    ],
    pillars: ["BUILD", "GROW"],
  },
  {
    slug: "as-renewables",
    name: "AS RENEWABLES",
    shortName: "AS RENEWABLES",
    breadcrumb: "CASE STUDY / SOLAR / RENEWABLE ENERGY",
    summary:
      "A digital platform supporting product discovery, dealer and distributor information, and customer enquiries.",
    businessContext:
      "A digital platform supporting product discovery, dealer and distributor information, and customer enquiries.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://asrenewables.com",
    imageSlotLabel: "AS Renewables website screenshot",
    imagePath: "/images/projects/as-renewables.png",
    solutionsDelivered: [
      "Website design and development",
      "Product and service pages",
      "Lead enquiry system",
      "Dealer and distributor information",
      "SEO and digital visibility",
    ],
    outcomes: [
      "3× increase in enquiries",
      "Better brand visibility",
      "More business opportunities",
    ],
    pillars: ["BUILD", "GROW"],
  },
  {
    slug: "sushma-biotech",
    name: "SUSHMA BIOTECH",
    shortName: "SUSHMA BIOTECH",
    breadcrumb: "CASE STUDY / BIOTECH / BUSINESS MANAGEMENT SOFTWARE",
    summary:
      "A custom business management and enquiry-handling solution supporting operational workflows, customer enquiries, and reporting.",
    businessContext:
      "A custom business management and enquiry-handling solution supports operational workflows, customer enquiries.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://sushmabiotech.com",
    imageSlotLabel: "Sushma Biotech platform screenshot",
    imagePath: "/images/projects/sushma-biotech.png",
    solutionsDelivered: [
      "Custom lead generation software",
      "Enquiry management and follow-ups",
      "Product and franchise management",
      "Client onboarding support",
      "Reporting and analytics dashboard",
    ],
    outcomes: [
      "8–10 clients onboarded",
      "Higher enquiry conversion",
      "Stronger business growth",
    ],
    pillars: ["MANAGE", "AUTOMATE"],
  },
  {
    slug: "sun-and-moon",
    name: "SUN & MOON SALES ENTERPRISES",
    shortName: "SUN & MOON ENT",
    breadcrumb: "CASE STUDY / BIOTECH / BUSINESS MANAGEMENT SOFTWARE",
    summary:
      "An integrated digital operations system connecting inventory, orders, reporting, and multiple sales channels.",
    businessContext:
      "An integrated digital operations system connecting inventory, orders, reporting, and multiple sales channels.",
    challengeNote:
      "No separate challenge statement was verified in the supplied brochure content, so none has been added here.",
    liveUrl: "https://sunandmoonsales.com",
    imageSlotLabel: "Sun & Moon OMS dashboard screenshot",
    imagePath: "/images/projects/sun-and-moon.png",
    solutionsDelivered: [
      "Order Management System (OMS)",
      "Inventory management",
      "Amazon, Flipkart, Meesho and website integration",
      "Real-time inventory and stock management",
      "Low stock alerts and notifications",
      "Centralized dashboard and reports",
    ],
    outcomes: [
      "Multi-channel order management",
      "Real-time inventory tracking",
      "Better order processing and notifications",
      "Improved operational visibility",
    ],
    pillars: ["MANAGE", "AUTOMATE"],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
