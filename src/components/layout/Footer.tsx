import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FooterWatermark } from "@/components/layout/FooterWatermark";
import { FOOTER_EXPLORE, SITE_CONFIG } from "@/data/site";

function SocialIcon({ label }: { label: string }) {
  if (label === "LinkedIn") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    );
  }

  if (label === "Instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
      >
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.76 2.67 4.25 3.76.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.84-.2-.48-.41-.42-.55-.42-.14 0-.31-.02-.47-.02Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-mz-black pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1302px] px-5 sm:px-8 lg:px-[60px]">
        <div className="flex flex-col justify-between gap-12 pb-16 sm:flex-row sm:items-start sm:pb-24">
          {/* 3 Link columns matching Figma */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 sm:gap-x-16 lg:gap-x-24">
            <div>
              <p className="mz-eyebrow mb-4 text-white/35">EXPLORE</p>
              <ul className="space-y-2.5">
                {FOOTER_EXPLORE.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/80 transition-colors duration-200 hover:text-mz-purple-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mz-eyebrow mb-4 text-white/35">FOLLOW</p>
              <ul className="space-y-3">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 text-[13px] text-white/80 transition-colors duration-200 hover:text-mz-purple-bright"
                    >
                      <SocialIcon label={social.label} />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mz-eyebrow mb-4 text-white/35">ADDRESS</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[13px] text-white/80 transition-colors duration-200 hover:text-mz-purple-bright"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Right brand logo slot */}
          <div className="sm:pt-2">
            <BrandLogo size="lg" />
          </div>
        </div>
      </div>

      {/* Edge-to-edge full-width watermark: M flush left, N flush right */}
      <FooterWatermark text="MARKZYN" />

      {/* Bottom copyright & Member login bar matching reference */}
      <div className="mt-4 border-t border-white/10 bg-mz-black sm:mt-5">
        <div className="mx-auto flex max-w-[1302px] flex-col items-center justify-between gap-3 px-5 py-5 text-[12px] sm:flex-row sm:px-8 lg:px-[60px]">
          <p className="text-white/45">
            &copy; 2026 Markzyn. All rights reserved.
          </p>
          <Link
            href="/contact"
            className="text-white/55 transition-colors duration-200 hover:text-mz-purple-bright"
          >
            Member login
          </Link>
        </div>
      </div>
    </footer>
  );
}
