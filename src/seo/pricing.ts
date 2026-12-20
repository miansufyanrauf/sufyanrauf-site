// Starting prices shown on the site (owner set these on 2026-12-21). USD, one-off setup fees.
// Ad spend is always paid by the client straight to Google or Meta.
export type Price = { name: string; from: number; note?: string };

export const servicePrices: Record<string, Price> = {
  "lead-generation": { name: "Full lead system", from: 497, note: "Website, CRM, missed-call text-back and Google Ads setup, live in about 2 weeks. Ad spend paid by you to Google." },
  websites: { name: "Landing page or website", from: 249 },
  gohighlevel: { name: "GoHighLevel CRM setup", from: 199 },
  automation: { name: "Follow-up automations", from: 149, note: "Includes missed-call text-back setup from $149." },
  "google-ads": { name: "Google Ads setup", from: 199, note: "Ad spend paid by you to Google." },
  "meta-ads": { name: "Meta Ads setup", from: 199, note: "Ad spend paid by you to Meta." },
  "ai-solutions": { name: "AI chat or AI text-back", from: 199 },
  "growth-systems-consulting": { name: "Growth consulting call", from: 99 },
};

export const priceList: Price[] = [
  servicePrices["lead-generation"],
  { name: "Missed-call text-back setup", from: 149 },
  servicePrices.automation,
  servicePrices.gohighlevel,
  servicePrices["google-ads"],
  servicePrices["meta-ads"],
  servicePrices["ai-solutions"],
  servicePrices.websites,
  servicePrices["growth-systems-consulting"],
];

export const QUOTE_HREF = "/free-audit#free-audit";
