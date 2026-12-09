import type { Metadata } from "next";
import Script from "next/script";
import { OperatorHero } from "@/components/hero/OperatorHero";

export const metadata: Metadata = {
  title: "Hero (lab)",
  robots: { index: false, follow: false },
};

export default function LabHero() {
  return (
    <main id="main">
      <link rel="preload" as="image" href="/hero/frame-a-1920.webp" imageSrcSet="/hero/frame-a-960.webp 960w, /hero/frame-a-1920.webp 1920w" imageSizes="100vw" fetchPriority="high" />
      <OperatorHero />
      <section className="wrap py-[30vh] text-dim">
        <p>The rest of the homepage continues here once the hero is approved.</p>
      </section>
      <Script src="/motion/operator.js" strategy="afterInteractive" />
    </main>
  );
}
