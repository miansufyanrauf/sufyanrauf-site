import Script from "next/script";

// Google Analytics 4 and Microsoft Clarity (on every page) and the Meta pixel (off until NEXT_PUBLIC_META_PIXEL_ID is set).
// Clarity loads once the page is idle, so it never competes with the first paint.
// NEXT_PUBLIC_GA_ID can override the GA4 ID. Events fired on the site:
// "generate_lead" (lead form sent), "book_call_click" (any booking button), "cal_booking" (Cal.com booking made).
const GA_ID = "G-J4J000JY9Q";
const CLARITY_ID = "zqj62wo3zb";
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
      <Script id="clarity" strategy="lazyOnload">
        {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY_ID}");`}
      </Script>
      {px && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
