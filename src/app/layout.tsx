import { Analytics } from "@/components/Analytics";
import { CalBooking } from "@/components/CalBooking";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { site, projects } from "@/content";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const hanken = localFont({
  src: "../fonts/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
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
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  colorScheme: "dark",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  alternateName: site.fullName,
  jobTitle: "Lead generation specialist",
  description: site.description,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/images/me.jpg`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "Graydots", url: "https://graydots.com" },
  knowsAbout: ["Lead generation", "GoHighLevel", "Google Ads", "Meta Ads", "Marketing automation", "Funnels", "CRM"],
  hasCredential: [
    "HubSpot Digital Marketing certification",
    "HubSpot Social Media Marketing certification",
  ].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  sameAs: site.socials.map((s) => s.href),
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#service`,
  name: `${site.name}, lead generation`,
  url: site.url,
  description: site.description,
  email: site.email,
  image: `${site.url}/images/og.jpg`,
  founder: { "@id": `${site.url}/#person` },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
  areaServed: ["AU", "US", "GB", "CA", "PK"].map((c) => ({ "@type": "Country", name: c })),
  serviceType: ["Google Ads management", "Meta Ads management", "GoHighLevel CRM setup", "Marketing automation", "Website and funnel design"],
  knowsAbout: projects.flatMap((p) => p.tags).filter((t, i, a) => a.indexOf(t) === i),
};

// Runs before first paint: marks JS as available and decides between the first-visit intro and the page-to-page curtain.
const boot = `(function(){var h=document.documentElement;h.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var s=sessionStorage;if(s.getItem('sr-seen'))h.classList.add('arrive');else{h.classList.add('first');s.setItem('sr-seen','1')}}catch(e){}setTimeout(function(){if(!window.__motion)h.classList.add('nomotion')},5000)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <JsonLd data={[personLd, serviceLd]} />
        <div id="loader" aria-hidden="true">
          <div className="loader-name">{site.name}</div>
          <div className="loader-count" />
          <div className="loader-bar" />
        </div>
        <div id="curtain" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
        <div className="cursor" aria-hidden="true" />
        <Script src="/motion/engine.js" strategy="afterInteractive" />
        <Analytics />
        <CalBooking />
      </body>
    </html>
  );
}
