import { ArrowUpRight } from "lucide-react";
import { SweepButton } from "@/components/ui/SweepButton";
import { SITE_CONFIG } from "@/data/site";

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="w-full bg-mz-plum py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
        <h2
          id="cta-heading"
          className="mz-display text-[clamp(2.45rem,6.3vw,5.25rem)] text-white"
        >
          <span className="block font-bold">HAVE SOMETHING IN MIND?</span>
          <span className="mz-display-italic mt-1 block font-light">
            LET&apos;S MAKE IT HAPPEN
            <span className="sr-only">.</span>
            <span
              aria-hidden="true"
              className="ml-[0.04em] inline-block h-[0.14em] w-[0.14em] -skew-x-6 rounded-full bg-current align-baseline"
            />
          </span>
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-x-9 gap-y-5 sm:mt-16">
          <SweepButton
            href="/contact"
            label="Start a project"
            variant="cream"
            size="lg"
            className="px-10 py-5 text-[17px] sm:px-12 sm:py-[22px] sm:text-[19px]"
          />

          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[18px] font-medium text-white/90 transition-colors hover:text-mz-purple-bright sm:text-[20px]"
          >
            <span>WhatsApp us</span>
            <ArrowUpRight className="h-5 w-5" />
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 text-[18px] font-medium text-white/90 transition-colors hover:text-mz-purple-bright sm:text-[20px]"
          >
            <span>Call now</span>
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
