"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SweepButton } from "@/components/ui/SweepButton";
import { NAV_ITEMS } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-black/30 shadow-[0_10px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent shadow-none"
      }`}
    >
      {/* Subtle glossy glass sheen — fades in only on scroll */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-[88px] max-w-[1302px] items-center justify-between px-5 sm:px-8 lg:px-[60px]">
        <BrandLogo size="sm" />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hasChildren = Boolean(item.children?.length);

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-10 items-center text-[14px] leading-none font-medium whitespace-nowrap transition-colors duration-200 hover:text-mz-purple-bright ${
                    active ? "text-mz-purple-bright" : "text-white/90"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenu === item.label;

            return (
              <div
                key={item.href}
                className="relative flex items-center"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <div className="group inline-flex h-10 items-center gap-1 leading-none whitespace-nowrap">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center text-[14px] leading-none font-medium whitespace-nowrap transition-colors duration-200 group-hover:text-mz-purple-bright ${
                      active || isOpen
                        ? "text-mz-purple-bright"
                        : "text-white/90"
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenMenu((prev) =>
                        prev === item.label ? null : item.label,
                      )
                    }
                    className={`inline-flex items-center justify-center transition-colors duration-200 group-hover:text-mz-purple-bright ${
                      active || isOpen
                        ? "text-mz-purple-bright"
                        : "text-white/80"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute top-full left-0 w-[260px] pt-3">
                    <div className="rounded-xl border border-white/12 bg-[#0f061b]/98 p-2 shadow-[0_24px_50px_rgba(0,0,0,0.75)] backdrop-blur-md">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="block text-[13px] font-medium text-white">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="mt-0.5 block text-[11px] leading-snug text-mz-muted">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <SweepButton
            href="/contact"
            label="Let's Talk"
            size="md"
            className="ml-2 h-[42px] px-6 py-0 text-[14px] leading-none"
          />
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <SweepButton href="/contact" label="Let's Talk" size="sm" />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090311] px-5 pt-4 pb-8 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;

              return (
                <div key={item.href} className="py-3">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-base font-medium transition-colors duration-200 hover:text-mz-purple-bright ${
                        active ? "text-mz-purple-bright" : "text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-label={`Expand ${item.label}`}
                        onClick={() =>
                          setMobileExpanded((prev) =>
                            prev === item.label ? null : item.label,
                          )
                        }
                        className="p-2 text-white/70"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {hasChildren && expanded && (
                    <div className="mt-2 flex flex-col gap-2 pl-4">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="py-1 text-sm text-mz-muted hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
