// Send a GA4 event. Works even before gtag.js has loaded: events queue in dataLayer.
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

export function track(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  w.gtag = w.gtag || function () { w.dataLayer!.push(arguments); };
  w.gtag("event", name, params);
}
