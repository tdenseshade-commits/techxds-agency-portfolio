import type { Metadata, Viewport } from "next";
import {
  Instrument_Sans,
  Red_Hat_Text,
  Source_Code_Pro,
} from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

// Same families as the design files.
const redHat = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-red-hat",
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-instrument",
  display: "swap",
});
const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Digital Experience & Web Engineering Studio`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — Digital Experience & Web Engineering Studio`,
    description: SITE.description,
    siteName: SITE.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#040410",
};

// Material Symbols subset: only the icons we use. Keep names in alphabetical order.
const ICON_NAMES = [
  "ads_click",
  "animation",
  "arrow_downward",
  "arrow_forward",
  "check_circle",
  "close",
  "code",
  "content_copy",
  "desktop_windows",
  "devices",
  "expand_more",
  "handshake",
  "menu",
  "open_in_new",
  "send",
  "smartphone",
  "speed",
  "tablet_mac",
].join(",");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${redHat.variable} ${instrument.variable} ${sourceCode.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href={`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&icon_names=${ICON_NAMES}&display=block`}
        />
      </head>
      <body className="font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-base focus:bg-surface-container-high focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-tx-silver"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
