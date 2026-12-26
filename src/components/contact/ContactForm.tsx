"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useCursorSweep } from "@/components/ui/SweepButton";

const INTEREST_OPTIONS = [
  "Build — Website / UI/UX",
  "Grow — SEO / Ads / Leads",
  "Manage — CRM / ERP / OMS",
  "Automate — AI & Workflows",
  "Product Inquiry",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState<string>(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const {
    targetRef: submitBtnRef,
    overlayRef: submitOverlayRef,
    onPointerEnter: handleSubmitEnter,
    onPointerLeave: handleSubmitLeave,
  } = useCursorSweep<HTMLButtonElement>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-mz-purple/40 bg-mz-plum p-8 sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-mz-purple-bright" />
        <h2 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
          Enquiry captured locally.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mz-muted">
          Thanks, <span className="text-white">{name}</span>. This frontend-only
          build validated your message for{" "}
          <span className="text-white">{interest}</span>. Connect your preferred
          form API or email handler inside{" "}
          <code className="text-mz-lavender">src/components/contact/ContactForm.tsx</code>{" "}
          to send live submissions.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setMessage("");
          }}
          className="mt-7 rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-white/12 bg-mz-plum/70 p-7 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mz-eyebrow text-white/60">Your Name *</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-2 w-full border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-mz-purple-bright focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mz-eyebrow text-white/60">Work Email *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-mz-purple-bright focus:outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mz-eyebrow text-white/60">Company / Brand</span>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-2 w-full border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-mz-purple-bright focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mz-eyebrow text-white/60">Focus Area</span>
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-2 w-full border-b border-white/20 bg-[#140824] pb-2.5 text-sm text-white focus:border-mz-purple-bright focus:outline-none"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#140824] text-white">
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="mz-eyebrow text-white/60">Project Details *</span>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you're building, optimizing, or automating..."
          className="mt-2 w-full resize-none border-b border-white/20 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/30 focus:border-mz-purple-bright focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-300">
          {error}
        </p>
      )}

      <div className="pt-2">
        <button
          ref={submitBtnRef}
          type="submit"
          data-hovered="false"
          onPointerEnter={handleSubmitEnter}
          onPointerLeave={handleSubmitLeave}
          className="mz-sweep-btn group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-mz-cream px-8 py-3.5 text-sm font-semibold whitespace-nowrap text-mz-plum transition-transform duration-200 active:scale-[0.97]"
        >
          <span className="relative z-10 inline-flex items-center gap-2.5 transition-opacity duration-500 ease-out group-hover:opacity-0">
            <span>Send Enquiry</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-2"
            />
          </span>
          <span
            ref={submitOverlayRef}
            aria-hidden="true"
            className="mz-sweep-overlay pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-full bg-mz-purple font-semibold text-white"
          >
            <span>Send Enquiry</span>
          </span>
        </button>
      </div>
    </form>
  );
}
