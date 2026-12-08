import type { Project } from "@/content";

// A drawn picture of the system that was built, from the project's own before/after steps.
// Used where there is no screenshot. A pulse travels along the line, step to step.
export function SystemVisual({ p, size = "lg" }: { p: Project; size?: "sm" | "lg" }) {
  const big = size === "lg";
  const label = `${p.before ? `Before: ${p.before.map((s) => s.label).join(", then ")}. After: ` : "The setup: "}${p.after.map((s) => s.label).join(", then ")}.`;
  return (
    <figure
      className={`sysvis relative overflow-hidden rounded-[18px] border border-line bg-[#0b0d12] ${big ? "p-[clamp(20px,4vw,56px)]" : "p-5 md:p-6"}`}
      style={{ "--acc": p.accent } as React.CSSProperties}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[.35] [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:32px_32px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-30 blur-[80px]" style={{ background: p.accent }} aria-hidden="true" />
      <figcaption className="sr-only">{label}</figcaption>
      <div className="relative" aria-hidden="true">
        {p.before && (
          <div className={big ? "mb-8 md:mb-12" : "mb-5"}>
            <p className="text-[12px] font-semibold uppercase tracking-[.16em] text-[#ff8f8f]">Before</p>
            <ol className="mt-3 flex flex-wrap items-center gap-2">
              {p.before.map((s, k) => (
                <li key={k} className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-1.5 text-[13px] ${s.bad ? "border-[#ff6b6b]/40 text-[#ff8f8f] line-through decoration-1" : "border-line text-dim"}`}>{s.label}</span>
                  {k < p.before!.length - 1 && <span className="text-[#ff8f8f]/60">→</span>}
                </li>
              ))}
            </ol>
          </div>
        )}
        <p className="text-[12px] font-semibold uppercase tracking-[.16em]" style={{ color: p.accent }}>{p.before ? "After" : "The system"}</p>
        <ol className={`relative mt-4 grid gap-3 ${big ? "md:grid-flow-col md:auto-cols-fr md:gap-4" : ""}`}>
          {p.after.map((s, k) => (
            <li key={k} className="sys-node relative flex items-center gap-3 rounded-[14px] border border-white/10 bg-white/[.03] px-4 py-3 backdrop-blur-sm" style={{ "--k": k } as React.CSSProperties}>
              <span className="grid size-8 flex-none place-items-center rounded-full text-[12px] font-semibold tabular-nums text-[#07080b]" style={{ background: k === p.after.length - 1 ? p.accent : "rgba(255,255,255,.85)" }}>{k + 1}</span>
              <span className={`font-medium leading-tight ${big ? "text-[15px] md:text-[16px]" : "text-[14px]"}`}>{s.label}</span>
            </li>
          ))}
          <span className={`sys-pulse pointer-events-none absolute ${big ? "md:hidden" : ""} left-[31px] top-0 h-full w-px bg-white/10`} />
        </ol>
      </div>
    </figure>
  );
}
