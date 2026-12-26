import Link from "next/link";
import { SweepButton } from "@/components/ui/SweepButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-mz-black px-5 py-24 text-center">
      <p className="mz-eyebrow text-mz-purple-bright">ERROR / 404</p>
      <h1 className="mz-display mt-5 text-[clamp(3rem,8vw,6rem)] font-bold text-white">
        PAGE NOT <span className="mz-display-italic font-light">FOUND.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-mz-muted">
        The page you are looking for doesn&apos;t exist or may have moved. Head
        back to the Markzyn homepage or explore our work.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <SweepButton
          href="/"
          label="Back to Home"
          size="md"
          className="px-7 py-3.5 text-sm"
        />
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          View Work
        </Link>
      </div>
    </section>
  );
}
