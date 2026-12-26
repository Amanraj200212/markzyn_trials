export type ProductVisualType =
  | "waveform"
  | "grid"
  | "pipeline"
  | "layers"
  | "stream"
  | "funnel"
  | "sequence";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductHighlight {
  value: string;
  label: string;
}

/**
 * Single source of truth for every Markzyn product.
 * To add, edit, or remove a product across `/products`, `/products/[slug]`,
 * the Navbar dropdown, and `sitemap.xml`, simply update the `PRODUCTS` array below.
 */
export interface ProductItem {
  /** URL slug used at `/products/[slug]` (must be unique, lowercase kebab-case) */
  id: string;
  /** Display index shown in lists and headers (e.g. "01") */
  num: string;
  /** Primary product title */
  name: string;
  /** Category eyebrow shown on the dedicated product page */
  category: string;
  /** Badge label shown on the dedicated product page */
  statusLabel: string;
  /** Short title used in the home page preview list */
  homeTitle: string;
  /** Short subtitle used in the home page preview list */
  homeSubtitle: string;
  /** One-sentence summary used on `/products` and SEO meta description */
  description: string;
  /** Extended placeholder overview paragraph shown on `/products/[slug]` */
  overview: string;
  /** Optional screenshot path inside `public/` (falls back to reserved ImageSlot) */
  previewImagePath?: string;
  /** Visual animation style inside the concept preview card */
  visualType: ProductVisualType;
  /** 3 concise capabilities shown inside preview cards */
  capabilities: string[];
  /** Editable placeholder feature blocks shown on `/products/[slug]` */
  features: ProductFeature[];
  /** Editable placeholder workflow/use-case rows shown on `/products/[slug]` */
  useCases: string[];
  /** Editable placeholder stat highlights shown on `/products/[slug]` */
  highlights: ProductHighlight[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "ai-voice-agent",
    num: "01",
    name: "AI Voice Agent",
    category: "AI & COMMUNICATION",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "AI Voice Calling",
    homeSubtitle: "Automated voice communication and customer engagement.",
    description:
      "Automated voice communication for customer interactions and business workflows.",
    overview:
      "This is a placeholder product overview for AI Voice Agent. Replace this copy in src/data/products.ts with real product positioning, supported languages, call flows, and integration details whenever you are ready to publish.",
    previewImagePath: "/images/products/ai-voice-agent.png",
    visualType: "waveform",
    capabilities: [
      "Inbound & outbound call handling",
      "Enquiry qualification & routing",
      "Appointment & follow-up reminders",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe core calling capability, voice quality, or script control here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain CRM sync, call summaries, or instant lead qualification rules here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline escalation to human teammates, schedules, or compliance guardrails.",
      },
    ],
    useCases: [
      "Sample use case: Automated inbound enquiry greeting and routing",
      "Sample use case: Outbound appointment confirmation and reminder calls",
      "Sample use case: After-hours lead capture with instant CRM note logging",
      "Sample use case: Post-service feedback and follow-up calls",
    ],
    highlights: [
      { value: "24/7", label: "Sample availability" },
      { value: "01", label: "Unified inbox" },
      { value: "API", label: "Ready to integrate" },
    ],
  },
  {
    id: "oms-inventory",
    num: "02",
    name: "OMS (Inventory)",
    category: "OPERATIONS & COMMERCE",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "Order Management",
    homeSubtitle: "Centralized order processing and operational workflows.",
    description:
      "Centralized order processing, real-time stock tracking, and multi-channel marketplace visibility.",
    overview:
      "This is a placeholder product overview for OMS (Inventory). Replace this copy in src/data/products.ts with real marketplace connectors, warehouse modules, dispatch workflows, and reporting specifications.",
    previewImagePath: "/images/products/oms-inventory.png",
    visualType: "grid",
    capabilities: [
      "Amazon, Flipkart & Meesho sync",
      "Low-stock alerts & notifications",
      "Unified dispatch reporting",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe multi-channel order syncing and centralized queue management here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain SKU-level stock visibility, alerts, and warehouse transfers here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline invoice generation, returns tracking, and dispatch analytics here.",
      },
    ],
    useCases: [
      "Sample use case: Sync orders across Amazon, Flipkart, Meesho, and web store",
      "Sample use case: Real-time low-stock threshold alerts for purchasing teams",
      "Sample use case: Centralized packing, dispatch, and return tracking",
      "Sample use case: Daily channel-wise sales and inventory reconciliation",
    ],
    highlights: [
      { value: "Multi", label: "Channel sync" },
      { value: "Live", label: "Stock visibility" },
      { value: "Auto", label: "Low-stock alerts" },
    ],
  },
  {
    id: "crm-app",
    num: "03",
    name: "CRM (App)",
    category: "SALES & RELATIONSHIPS",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "CRM Solutions",
    homeSubtitle: "Customer relationships, lead tracking and follow-ups.",
    description:
      "Structured lead tracking, customer timelines, and team follow-up pipelines inside one workspace.",
    overview:
      "This is a placeholder product overview for CRM (App). Replace this copy in src/data/products.ts with real pipeline views, role permissions, mobile capabilities, and communication integrations.",
    previewImagePath: "/images/products/crm-app.png",
    visualType: "pipeline",
    capabilities: [
      "Stage-based lead pipelines",
      "Automated follow-up reminders",
      "Team performance visibility",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe customizable deal stages, ownership rules, and pipeline filters here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain activity timelines, call logs, and automated follow-up tasks here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline team dashboards, conversion metrics, and role-based access here.",
      },
    ],
    useCases: [
      "Sample use case: Capture enquiries from forms, ads, and WhatsApp into one board",
      "Sample use case: Assign leads automatically and track rep response SLAs",
      "Sample use case: Manage follow-up reminders so deals never go cold",
      "Sample use case: Weekly leadership review of pipeline health and conversion",
    ],
    highlights: [
      { value: "360°", label: "Customer timeline" },
      { value: "Sync", label: "Multi-source leads" },
      { value: "Role", label: "Team permissions" },
    ],
  },
  {
    id: "erp-ems",
    num: "04",
    name: "ERP / EMS",
    category: "ENTERPRISE OPERATIONS",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "Inventory Management",
    homeSubtitle: "Clear stock tracking and real-time inventory visibility.",
    description:
      "Operational planning and enterprise resource visibility designed for growing multi-team businesses.",
    overview:
      "This is a placeholder product overview for ERP / EMS. Replace this copy in src/data/products.ts with actual modules covering attendance, approvals, procurement, finance visibility, and executive dashboards.",
    previewImagePath: "/images/products/erp-ems.png",
    visualType: "layers",
    capabilities: [
      "Resource & attendance tracking",
      "Approval & finance workflows",
      "Centralized executive reports",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe core team, resource, and shift/attendance tracking features here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain multi-step approval workflows, expenses, and audit trails here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline management reporting, exports, and departmental dashboards here.",
      },
    ],
    useCases: [
      "Sample use case: Unified employee, shift, and operational task visibility",
      "Sample use case: Structured purchase orders and manager approval flows",
      "Sample use case: Departmental cost and utilization reporting",
      "Sample use case: Executive snapshot combining operations and finance data",
    ],
    highlights: [
      { value: "Core", label: "Modular setup" },
      { value: "Audit", label: "Approval trails" },
      { value: "Live", label: "Executive views" },
    ],
  },
  {
    id: "rapidsend",
    num: "05",
    name: "RapidSend",
    category: "MESSAGING & ENGAGEMENT",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "RapidSend",
    homeSubtitle:
      "Fast structured messaging workflows across customer channels.",
    description:
      "Streamlined broadcast and transactional messaging designed for timely customer communication.",
    overview:
      "This is a placeholder product overview for RapidSend. Replace this copy in src/data/products.ts with supported channels, template management features, scheduling options, and delivery reporting.",
    previewImagePath: "/images/products/rapidsend.png",
    visualType: "stream",
    capabilities: [
      "Template-based messaging",
      "Segmented audience delivery",
      "Delivery status tracking",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe reusable approved message templates and dynamic variables here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain audience segmentation, scheduling, and rate controls here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline real-time delivery, read, and reply tracking analytics here.",
      },
    ],
    useCases: [
      "Sample use case: Order updates, dispatch notices, and payment reminders",
      "Sample use case: Targeted campaign broadcasts to segmented customer lists",
      "Sample use case: Automated follow-up nudges triggered from CRM stages",
      "Sample use case: Delivery diagnostics and campaign engagement reporting",
    ],
    highlights: [
      { value: "Fast", label: "Queue delivery" },
      { value: "Bulk", label: "Audience segments" },
      { value: "Logs", label: "Status tracking" },
    ],
  },
  {
    id: "lead-generation",
    num: "06",
    name: "Lead Generation",
    category: "GROWTH & ACQUISITION",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "Lead Generation",
    homeSubtitle: "Capture, qualify, and route enquiries automatically.",
    description:
      "Connected enquiry capture and franchise/sales qualification systems built for conversion clarity.",
    overview:
      "This is a placeholder product overview for Lead Generation. Replace this copy in src/data/products.ts with real capture sources, scoring criteria, routing workflows, and reporting metrics.",
    previewImagePath: "/images/products/lead-generation.png",
    visualType: "funnel",
    capabilities: [
      "Multi-source lead capture",
      "Automated scoring & tagging",
      "Instant sales team alerts",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe landing page, ad form, and chat enquiry capture connectors here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain qualification questions, tagging, and priority scoring rules here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline instant notifications, deduplication, and source attribution here.",
      },
    ],
    useCases: [
      "Sample use case: Consolidate website, Google, and Meta ad leads in real time",
      "Sample use case: Pre-qualify B2B or franchise enquiries automatically",
      "Sample use case: Alert assigned sales reps within seconds of submission",
      "Sample use case: Track cost-per-qualified-lead across active campaigns",
    ],
    highlights: [
      { value: "Auto", label: "Lead routing" },
      { value: "Clean", label: "Deduplication" },
      { value: "UTM", label: "Source tracking" },
    ],
  },
  {
    id: "email-automation",
    num: "07",
    name: "Email Automation",
    category: "LIFECYCLE & NURTURE",
    statusLabel: "TEMPLATE PREVIEW",
    homeTitle: "Email Automation",
    homeSubtitle: "Automated nurture sequences and lifecycle communication.",
    description:
      "Trigger-based email journeys that keep prospects informed and customers engaged without manual effort.",
    overview:
      "This is a placeholder product overview for Email Automation. Replace this copy in src/data/products.ts with real sequence builders, trigger integrations, deliverability practices, and analytics features.",
    previewImagePath: "/images/products/email-automation.png",
    visualType: "sequence",
    capabilities: [
      "Behavior-triggered sequences",
      "Onboarding & follow-up drips",
      "Open & reply reporting",
    ],
    features: [
      {
        title: "Feature Placeholder 01",
        description:
          "Describe visual drip sequences, delays, and branching conditions here.",
      },
      {
        title: "Feature Placeholder 02",
        description:
          "Explain welcome series, proposal follow-ups, and reactivation triggers here.",
      },
      {
        title: "Feature Placeholder 03",
        description:
          "Outline deliverability tracking, open/click logs, and A/B testing here.",
      },
    ],
    useCases: [
      "Sample use case: Automated welcome and onboarding emails for new clients",
      "Sample use case: Timed follow-up sequences after quotes or demos",
      "Sample use case: Re-engagement campaigns for dormant leads",
      "Sample use case: Monthly updates and lifecycle reporting digests",
    ],
    highlights: [
      { value: "Drip", label: "Timed sequences" },
      { value: "Sync", label: "Event triggers" },
      { value: "Stats", label: "Open & reply logs" },
    ],
  },
];

export const HOME_PRODUCTS_ORDER = [
  "crm-app",
  "oms-inventory",
  "erp-ems",
  "ai-voice-agent",
] as const;

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
