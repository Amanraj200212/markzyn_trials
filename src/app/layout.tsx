import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "@fontsource-variable/elms-sans";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroAnimation } from "@/components/ui/IntroAnimation";
import { SITE_CONFIG } from "@/data/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Markzyn — Build. Grow. Manage. Automate.",
    template: "%s | Markzyn",
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: "/images/logo/markzyn-logo.png",
    apple: "/images/logo/markzyn-logo.png",
  },
  openGraph: {
    title: "Markzyn — Build. Grow. Manage. Automate.",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Markzyn — Build. Grow. Manage. Automate.",
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <head>
        {/* Synchronous pre-paint check prevents hero flash before IntroAnimation hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(!sessionStorage.getItem("mz_intro_seen")&&!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){document.documentElement.dataset.mzIntroPending="true";document.documentElement.dataset.mzIntroActive="true";}}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-screen bg-mz-black text-white antialiased selection:bg-mz-purple selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-mz-purple focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <IntroAnimation />
        <Navbar />
        <main id="main-content" className="min-w-0 pt-[108px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
