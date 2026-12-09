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

// Geist for headlines and reading: the same family as the Geist Mono labels.
const display = localFont({
  src: "../../fonts/geist-latin-wght.woff2",
  variable: "--font-xdisplay",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${mono.variable} ${display.variable}`}>{children}</div>;
}
