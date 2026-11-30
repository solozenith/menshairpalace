import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { siteUrl } from "./seo";
import { shop } from "./site-data";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
});

const playfairDisplay = localFont({
  src: "./fonts/playfair-display.woff2",
  weight: "400 900",
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: shop.name,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfairDisplay.variable}`}>
      <body>
        <Script id="google-tag-manager-init">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
            function gtag() { dataLayer.push(arguments); }
            gtag('js', new Date());
          `}
        </Script>
        <Script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NRR9ND5R" />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
