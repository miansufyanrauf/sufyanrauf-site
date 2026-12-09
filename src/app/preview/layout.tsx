import localFont from "next/font/local";
import "./x.css";

// Fonts and styles for every page of the new design (/preview and /preview/work/*).
const mono = localFont({
  src: "../../fonts/geist-mono-variable.woff2",
  variable: "--font-xmono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

const display = localFont({
  src: "../../fonts/funnel-display-latin-wght.woff2",
  variable: "--font-xdisplay",
  weight: "300 800",
  display: "swap",
  adjustFontFallback: "Arial",
});
const sans = localFont({
  src: "../../fonts/funnel-sans-latin-wght.woff2",
  variable: "--font-xsans",
  weight: "300 800",
  display: "swap",
  adjustFontFallback: "Arial",
});

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${mono.variable} ${display.variable} ${sans.variable}`}>{children}</div>;
}
