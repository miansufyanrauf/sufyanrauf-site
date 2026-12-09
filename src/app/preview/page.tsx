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

// ?for=Business Name personalises the page. Plain text only, 40 characters max; React escapes it.
function clean(v: string | string[] | undefined) {
  const s = Array.isArray(v) ? v[0] : v;
  return (s ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
}

export default async function Preview({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  return (
    <div className={mono.variable}>
      <XPage name={clean(sp.for)} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </div>
  );
}
