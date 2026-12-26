export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    num: "01",
    question: "What does Markzyn do?",
    answer:
      "Markzyn works across four connected disciplines—Build, Grow, Manage, and Automate. We design and develop websites, run growth and lead-generation campaigns, build CRM/ERP and inventory systems, and automate repetitive business workflows.",
  },
  {
    num: "02",
    question: "Can Markzyn provide individual services?",
    answer:
      "Yes. You can engage us for a single focused deliverable—such as a website redesign, SEO setup, or workflow automation—or combine multiple disciplines into one connected roadmap.",
  },
  {
    num: "03",
    question: "Does Markzyn develop custom software?",
    answer:
      "Yes. We build custom business software including lead management platforms, multi-channel Order Management Systems (OMS), inventory dashboards, and internal operational tools tailored to your workflows.",
  },
  {
    num: "04",
    question: "Which industries does Markzyn work with?",
    answer:
      "We partner with growing businesses across e-commerce, pet products, renewable and solar energy, automotive batteries, biotech and pharma, and multi-channel retail enterprises.",
  },
  {
    num: "05",
    question: "How does Markzyn approach projects?",
    answer:
      "Every engagement follows five practical steps: Understand the business context, Strategize the right plan, Build and connect the solution, Launch after careful refinement, and Optimize for long-term progress.",
  },
  {
    num: "06",
    question: "How do we start a project?",
    answer:
      "Use the Let's Talk or Start a project button to share your goals, or reach out directly via WhatsApp, phone, or hello@markzyn.com. We'll respond to understand your needs and outline practical next steps.",
  },
];
