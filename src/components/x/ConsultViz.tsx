/* Growth & Systems Consulting: audit → plan → results, lighting up one step at a time.
   Same thin-stroke language as the other service icons; CSS-only motion (x.css, .x-cviz). */
export function ConsultViz({ big = false }: { big?: boolean }) {
  return (
    <svg className={big ? "x-cviz x-cviz-big" : "x-sic x-cviz"} viewBox="0 0 48 48" aria-hidden="true">
      {/* the path from audit to results */}
      <path className="x-cviz-track" d="M9 37 L24 26 L39 12" />
      <path className="x-cviz-run" d="M9 37 L24 26 L39 12" pathLength="100" />
      {/* 1 audit: a lens */}
      <g className="x-cviz-n x-cviz-n1">
        <circle cx="9" cy="37" r="5" />
        <path d="M12.6 40.6 L15 43" />
      </g>
      {/* 2 plan: a short list */}
      <g className="x-cviz-n x-cviz-n2">
        <circle cx="24" cy="26" r="5" />
        <path d="M21.5 24.5 H26.5 M21.5 26 H26.5 M21.5 27.5 H24.5" />
      </g>
      {/* 3 results: rising bars */}
      <g className="x-cviz-n x-cviz-n3">
        <circle cx="39" cy="12" r="5" />
        <path d="M36.8 14.4 V12.6 M39 14.4 V10.8 M41.2 14.4 V9" />
      </g>
    </svg>
  );
}
