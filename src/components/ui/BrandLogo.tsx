import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  /** Slightly larger variant used in the footer */
  size?: "sm" | "lg";
  className?: string;
}

export function BrandLogo({ size = "sm", className = "" }: BrandLogoProps) {
  const isLg = size === "lg";
  const imgSize = isLg ? 48 : 40;

  return (
    <Link
      href="/"
      aria-label="Markzyn home"
      className={`group inline-flex shrink-0 items-center gap-3 leading-none whitespace-nowrap focus-visible:rounded-md ${className}`}
    >
      <span
        className={`relative block shrink-0 transition-transform duration-200 group-hover:scale-105 ${
          isLg ? "h-12 w-12" : "h-10 w-10"
        }`}
      >
        <Image
          src="/images/logo/markzyn-logo.png"
          alt="Markzyn logo"
          width={imgSize}
          height={imgSize}
          priority={!isLg}
          className="h-full w-full object-contain transition-opacity duration-200 group-hover:opacity-0"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-mz-purple-bright opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            WebkitMaskImage: "url(/images/logo/markzyn-logo.png)",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            WebkitMaskSize: "contain",
            maskImage: "url(/images/logo/markzyn-logo.png)",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            maskSize: "contain",
          }}
        />
      </span>
      <span
        className={`font-logo font-bold tracking-[0.04em] text-white transition-colors duration-200 group-hover:text-mz-purple-bright ${
          isLg ? "text-[38px] leading-none" : "text-[30px] leading-none"
        }`}
      >
        Markzyn
      </span>
    </Link>
  );
}
