// SR monogram, redrawn from Sufyan's logo concept. Inherits text colour; the blue bar is fixed.
export function Logo({ className = "", title = "Sufyan Rauf" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 84" className={className} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <g fill="none" stroke="currentColor" strokeWidth="13">
        <path d="M30 12 H96 A15 15 0 0 1 96 42 H67" />
        <path d="M30 12 A15 15 0 0 0 30 42 H50 A15 15 0 0 1 50 72" />
      </g>
      <path fill="currentColor" d="M67 35.5 H82 L118 78.5 H102 Z" />
      <path fill="currentColor" d="M0 78.5 L8 65.5 H25 L17 78.5 Z" />
      <path fill="#C23A52" d="M21 78.5 L29 65.5 H50 V78.5 Z" />
    </svg>
  );
}
