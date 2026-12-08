import { Fragment } from "react";

type Part = string | { em: string };

// Heading text split into words that rise from a mask (see .words in globals.css).
// Pass strings, or { em } for a word set in the italic serif. Screen readers get the plain sentence.
export function Words({ parts, className = "", as: Tag = "h2", id }: { parts: Part[]; className?: string; as?: "h1" | "h2" | "h3" | "p" | "span"; id?: string }) {
  const label = parts.map((p) => (typeof p === "string" ? p : p.em)).join("").replace(/\s+/g, " ").trim();
  let i = 0;
  return (
    <Tag id={id} className={`words ${className}`} aria-label={label}>
      {parts.map((p, k) => {
        const text = typeof p === "string" ? p : p.em;
        const isEm = typeof p !== "string";
        return (
          <Fragment key={k}>
            {text.split(/(\s+)/).map((w, j) =>
              /^\s+$/.test(w) ? (
                " "
              ) : w ? (
                <span key={j} className="w" aria-hidden="true">
                  <span className={isEm ? "em" : undefined} style={{ "--i": i++ } as React.CSSProperties}>{w}</span>
                </span>
              ) : null,
            )}
          </Fragment>
        );
      })}
    </Tag>
  );
}
