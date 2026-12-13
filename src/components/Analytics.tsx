"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { ClarityInit } from "@/components/ClarityInit";

// Google Analytics 4 (Consent Mode v2). Clarity, the Meta pixel (off until NEXT_PUBLIC_META_PIXEL_ID is set)
// and the cookie banner for European visitors live in ClarityInit.
// NEXT_PUBLIC_GA_ID can override the GA4 ID. Events fired on the site:
// "generate_lead" (lead form sent), "book_call_click" (any booking button), "book_call_completed" (Cal.com booking made).
const GA_ID = "G-J4J000JY9Q";
// Consent Mode v2: in these regions GA stores nothing until the visitor accepts (Google applies the region by IP).
const EUROPE = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
export function Analytics() {
  const path = usePathname() || "";
  const ga = process.env.NEXT_PUBLIC_GA_ID || GA_ID;
  // If someone opens the CRM after browsing the site, GA is already loaded and would count CRM screens
  // as page views; Google's own opt-out flag stops that while they're in /leads.
  useEffect(() => {
    (window as unknown as Record<string, boolean>)[`ga-disable-${ga}`] = path.startsWith("/leads");
  }, [path, ga]);
  // The private lead CRM (/leads) sends nothing to Google, Clarity or Meta.
  if (path.startsWith("/leads")) return null;
  return (
    <>
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',region:${JSON.stringify(EUROPE)},wait_for_update:500});try{var c=localStorage.getItem('sr-consent');if(c)gtag('consent','update',{analytics_storage:c,ad_storage:c,ad_user_data:c,ad_personalization:c})}catch(e){}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      <ClarityInit />
    </>
  );
}
