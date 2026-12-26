export type ToolCategory = "Discover" | "Audit" | "Calculate" | "Plan";

export interface ToolItem {
  id: string;
  num: string;
  name: string;
  description: string;
  category: ToolCategory;
  proposed?: boolean;
  verifiedDestination?: boolean;
  statusHeading: string;
  statusNote: string;
  ctaLabel: string;
}

export const TOOL_CATEGORIES: Array<"All Tools" | ToolCategory> = [
  "All Tools",
  "Discover",
  "Audit",
  "Calculate",
  "Plan",
];

export const TOOLS: ToolItem[] = [
  {
    id: "business-growth-assessment",
    num: "01",
    name: "Business Growth Assessment",
    description:
      "Evaluate growth readiness across operational and digital dimensions.",
    category: "Discover",
    statusHeading:
      "Guided readiness checklist before launching new growth initiatives.",
    statusNote:
      "Interactive scoring is being connected to the approved assessment model.",
    ctaLabel: "Discuss an assessment",
  },
  {
    id: "find-your-solution",
    num: "02",
    name: "Find Your Solution",
    description: "Identify a suitable combination of Markzyn services.",
    category: "Discover",
    statusHeading:
      "Match your current business bottleneck to Build, Grow, Manage, or Automate.",
    statusNote:
      "Explore our four disciplines directly while the guided matcher is finalized.",
    ctaLabel: "Explore solutions",
  },
  {
    id: "digital-growth-score",
    num: "03",
    name: "Digital Growth Score",
    description:
      "Assess digital presence, visibility, advertising, and conversion readiness.",
    category: "Discover",
    statusHeading:
      "Structured baseline review across website, SEO, ads, and lead capture.",
    statusNote: "No synthetic score will be simulated on the frontend.",
    ctaLabel: "Request a baseline review",
  },
  {
    id: "website-audit",
    num: "04",
    name: "Website Audit",
    description:
      "Evaluate website usability, performance, SEO, and conversion opportunities.",
    category: "Audit",
    verifiedDestination: true,
    statusHeading: "A live scan requires the existing audit infrastructure.",
    statusNote: "No audit result will be simulated here.",
    ctaLabel: "Open existing implementation",
  },
  {
    id: "seo-audit",
    num: "05",
    name: "SEO Audit",
    description: "Identify potential search visibility and optimization issues.",
    category: "Audit",
    statusHeading:
      "A technical crawl requires the connected SEO audit backend.",
    statusNote: "No crawl metrics will be fabricated here.",
    ctaLabel: "Request an SEO review",
  },
  {
    id: "roi-calculator",
    num: "06",
    name: "ROI Calculator",
    description: "Estimate revenue and return from user-provided inputs.",
    category: "Calculate",
    statusHeading: "Model projected return strictly from your own numbers.",
    statusNote:
      "Use the interactive inputs below for an indicative client-side estimate.",
    ctaLabel: "Start a project",
  },
  {
    id: "website-cost-estimator",
    num: "07",
    name: "Website Cost Estimator",
    description:
      "Structure project requirements before an approved pricing model is supplied.",
    category: "Calculate",
    statusHeading:
      "Outline pages, integrations, and timeline before requesting a quote.",
    statusNote:
      "Official pricing is prepared per scope rather than hardcoded here.",
    ctaLabel: "Share requirements",
  },
  {
    id: "growth-stack-builder",
    num: "08",
    name: "Growth Stack Builder",
    description:
      "Identify a suitable mix of business growth capabilities and tools.",
    category: "Plan",
    statusHeading:
      "Combine marketing, CRM, analytics, and automation layers cleanly.",
    statusNote: "Interactive stack configuration preview ready for roadmap review.",
    ctaLabel: "Plan your stack",
  },
  {
    id: "automation-value-finder",
    num: "09",
    name: "Automation Value Finder",
    description: "Estimate time and cost tied to repetitive manual tasks.",
    category: "Calculate",
    statusHeading:
      "Quantify weekly manual hours before selecting workflow automations.",
    statusNote: "Use your real team hours below for an indicative estimate.",
    ctaLabel: "Discuss automation",
  },
  {
    id: "crm-requirement-finder",
    num: "10",
    name: "CRM Requirement Finder",
    description: "Outline potential CRM requirements for a business.",
    category: "Plan",
    proposed: true,
    statusHeading: "Proposed planning tool for mapping sales & enquiry pipelines.",
    statusNote: "Tool concept is proposed and awaiting final approval.",
    ctaLabel: "Request early access",
  },
  {
    id: "product-demand-analyzer",
    num: "11",
    name: "Product Demand Analyzer",
    description: "Structure the inputs needed for product demand research.",
    category: "Discover",
    proposed: true,
    statusHeading: "Proposed research framework for evaluating new product lines.",
    statusNote: "Tool concept is proposed and awaiting final approval.",
    ctaLabel: "Request early access",
  },
  {
    id: "product-name-planner",
    num: "12",
    name: "Product Name Planner",
    description:
      "Organize product naming criteria without claiming availability research.",
    category: "Plan",
    proposed: true,
    statusHeading:
      "Proposed naming worksheet for positioning and trademark prep.",
    statusNote: "Tool concept is proposed and awaiting final approval.",
    ctaLabel: "Request early access",
  },
];
