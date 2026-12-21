import { Analytics } from "@/components/Analytics";
import { TouchTracker } from "@/components/Touch";
import { CalBooking } from "@/components/CalBooking";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import "./x.css";
import "./booking.css";
import { site } from "@/content";
import { siteGraph } from "@/seo/schema";
import { OG_DEFAULT } from "@/seo/meta";
import { JsonLd } from "@/components/JsonLd";

const hanken = localFont({
  src: "../fonts/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
const mono = localFont({
  src: "../fonts/geist-mono-variable.woff2",
  variable: "--font-xmono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});
// Geist for headlines and reading: the same family as the Geist Mono labels.
const display = localFont({
  src: "../fonts/geist-latin-wght.woff2",
  variable: "--font-xdisplay",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
const instrument = localFont({
  src: "../fonts/instrument-serif-latin-400-italic.woff2",
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { absolute: site.title },
  description: site.description,
  applicationName: site.fullName,
  // Search Console and Bing Webmaster Tools: paste the verification code into Vercel env, no code change needed.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  authors: [{ name: site.fullName, url: `${site.url}/about` }],
  creator: site.fullName,
  publisher: site.fullName,
  openGraph: {
    type: "website",
    siteName: site.fullName,
    locale: "en",
    images: [OG_DEFAULT],
  },
  twitter: { card: "summary_large_image", images: [OG_DEFAULT.url] },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
};

// Runs before first paint: marks JS as available and decides between the first-visit intro and the page-to-page curtain.
const boot = `(function(){var h=document.documentElement;h.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var s=sessionStorage;if(s.getItem('sr-seen'))h.classList.add('arrive');else{h.classList.add('first');s.setItem('sr-seen','1')}}catch(e){}setTimeout(function(){if(!window.__motion)h.classList.add('nomotion')},5000)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${instrument.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <JsonLd data={siteGraph()} />
        {children}
        <Script src="/motion/engine.js" strategy="afterInteractive" />
        {/* Rampify: cookie-free visit and conversion tracking (no consent banner needed) */}
        <Script src="https://www.rampify.dev/tracker.js" data-site-id="42b4ace1-7a3a-4405-895b-39968457a4d7" strategy="afterInteractive" />
        <Analytics />
        <TouchTracker />
        <CalBooking />
      </body>
    </html>
  );
}
