import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  src: [
    {
      path: "./fonts/dm-mono-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/dm-mono-medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CDG — Architecture, Technical Design & Print",
    template: "%s — CDG",
  },
  description:
    "CDG is a concept studio for architecture, technical documentation and large-format print. A considered approach to the details that matter.",
  applicationName: "CDG Studio",
  authors: [{ name: "CDG" }],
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
    title: "CDG — Architecture, Technical Design & Print",
    description: studio.tagline,
    type: "website",
    locale: "en_PH",
    siteName: "CDG",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f0e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body id="top">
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
