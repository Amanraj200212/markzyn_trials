import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Markzyn—reach out for websites, growth, custom business software, or intelligent automation.",
};

export default function ContactPage() {
  return (
    <section className="bg-mz-black pt-16 pb-28 sm:pt-20 sm:pb-36 lg:pt-24">
      <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              as="h1"
              eyebrow="START A PROJECT"
              boldLine="HAVE SOMETHING IN MIND?"
              italicLine="LET'S MAKE IT HAPPEN."
              size="section"
            />
            <p className="mt-6 max-w-[380px] text-[14px] leading-relaxed text-mz-muted">
              Share your goals, timeline, or operational bottleneck. We&apos;ll
              review it carefully and follow up with clear next steps.
            </p>

            <div className="mt-12 divide-y divide-white/12 border-t border-b border-white/12 text-sm">
              <div className="flex items-center justify-between py-4">
                <span className="mz-eyebrow text-white/45">Email</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-white transition-colors hover:text-mz-purple-bright"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="mz-eyebrow text-white/45">WhatsApp</span>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white transition-colors hover:text-mz-purple-bright"
                >
                  <span>WhatsApp us</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="mz-eyebrow text-white/45">Phone</span>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1 text-white transition-colors hover:text-mz-purple-bright"
                >
                  <span>Call now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
