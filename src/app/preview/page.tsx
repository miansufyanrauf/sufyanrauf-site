import type { Metadata } from "next";
import Script from "next/script";
import { XPage } from "@/components/x/XPage";

export const metadata: Metadata = {
  title: "Preview",
  robots: { index: false, follow: false },
};

export default function Preview() {
  return (
    <>
      <XPage />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
