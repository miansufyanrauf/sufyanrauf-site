import type { Flow } from "@/content";

// A row of connected steps. "bad" steps are struck through in red: where the leads leaked.
export function FlowDiagram({ flow, accent = "#FFB238", label, tone = "dark" }: { flow: Flow; accent?: string; label?: string; tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "border-[#2a356e]" : "border-[#c9d0ea]";
  const text = tone === "dark" ? "text-white" : "text-ink";
  return (
    <figure className="min-w-0">
      {label && <figcaption className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-dim">{label}</figcaption>}
      <ol className="flex flex-wrap items-center gap-y-3">
        {flow.map((s, i) => (
          <li key={i} className="flex items-center">
            <span
              className={`rounded-full border px-3.5 py-2 text-[14px] font-semibold leading-none md:text-[15px] ${
                s.bad ? "border-[#ff5a5a]/60 text-[#ff8080] line-through decoration-2" : `${line} ${text}`
              }`}
              style={!s.bad && i === flow.length - 1 ? { borderColor: accent, color: accent } : undefined}
            >
              {s.label}
            </span>
            {i < flow.length - 1 && (
              <svg width="28" height="12" viewBox="0 0 28 12" className="mx-1 shrink-0" aria-hidden="true">
                <path d="M2 6h22m-5-4 5 4-5 4" fill="none" stroke={flow[i + 1].bad ? "#ff5a5a" : accent} strokeWidth="1.6" strokeDasharray={flow[i + 1].bad ? "3 3" : undefined} />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
