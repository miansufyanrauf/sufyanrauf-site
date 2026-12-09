import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { XPage } from "@/components/x/XPage";
import "./x.css";

const mono = localFont({
  src: "../../fonts/geist-mono-variable.woff2",
  variable: "--font-xmono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Preview",
  robots: { index: false, follow: false },
};

export default function Preview() {
  return (
    <div className={mono.variable}>
      <XPage />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </div>
  );
}
