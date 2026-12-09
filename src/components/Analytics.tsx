import Script from "next/script";
import { ClarityInit } from "@/components/ClarityInit";

// Google Analytics 4 and Microsoft Clarity (on every page) and the Meta pixel (off until NEXT_PUBLIC_META_PIXEL_ID is set).
// Clarity (ClarityInit) loads once the page is idle, so it never competes with the first paint.
// NEXT_PUBLIC_GA_ID can override the GA4 ID. Events fired on the site:
// "generate_lead" (lead form sent), "book_call_click" (any booking button), "book_call_completed" (Cal.com booking made).
const GA_ID = "G-J4J000JY9Q";
export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID || GA_ID;
  const px = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <>
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      <ClarityInit />
      {px && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
