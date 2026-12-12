import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./theme.css";

import Cursor from "@/components/cursor";
import ScrollEffects from "@/components/scroll-effects";
import ScrollProgress from "@/components/scroll-progress";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SmoothScroll from "@/components/smooth-scroll";
import { studio } from "@/lib/content";

const instrument = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-variable.woff2",
  weight: "100 1000",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = localFont({
  src: "./fonts/dm-mono-regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-dm-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "CAM Design Group — Architecture, Technical Design & Print",
    template: "%s — CAM Design Group",
  },
  description:
    "CAM Design Group is a concept studio for architecture, technical documentation and large-format print. A considered approach to the details that matter.",
  applicationName: "CAM Design Group",
  authors: [{ name: "CAM Design Group" }],
  keywords: [
    "architecture",
    "technical documentation",
    "architectural plates",
    "large format printing",
    "Iloilo",
    "Philippines",
  ],
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    title: "CAM Design Group — Architecture, Technical Design & Print",
    description: studio.tagline,
    type: "website",
    locale: "en_PH",
    siteName: "CAM Design Group",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f0e9",
  colorScheme: "light dark",
};

const themeInitScript = `(function(){var stored=null;try{stored=localStorage.getItem("cdg-theme");}catch(e){}var explicit=stored==="light"||stored==="dark";var theme=explicit?stored:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");try{var root=document.documentElement;root.setAttribute("data-theme",theme);root.setAttribute("data-theme-source",explicit?"user":"system");root.style.colorScheme=theme;var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute("content",theme==="dark"?"#121311":"#f2f0e9");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrument.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body id="top">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll>
          <ScrollProgress />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <Cursor />
          <ScrollEffects />
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
