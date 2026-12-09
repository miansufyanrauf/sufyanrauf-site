import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { projects } from "@/content";
import { XCase } from "@/components/x/XCase";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.name} (preview)` : "Preview", robots: { index: false, follow: false } };
}

export default async function PreviewCase({ params }: Params) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return (
    <>
      <XCase slug={slug} />
      <Script src="/motion/x.js" strategy="afterInteractive" />
    </>
  );
}
