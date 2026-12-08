// Small print details shared by the pages.

export function Folio({ left, right, dark }: { left: string; right?: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`folio mono ${dark ? "text-paper" : ""}`}>
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}

// A decorative barcode generated from a string (deterministic, so server and client match).
export function Barcode({ text, className = "" }: { text: string; className?: string }) {
  let x = 0;
  const bars: { x: number; w: number; h: number }[] = [];
  for (const c of text) {
    const n = c.charCodeAt(0);
    for (let b = 0; b < 4; b++) {
      const w = ((n >> b) & 1) + 1;
      bars.push({ x, w, h: b % 3 ? 40 : 46 });
      x += w + 1.6;
    }
  }
  return (
    <svg viewBox={`0 0 ${x.toFixed(1)} 46`} className={className} aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x.toFixed(1)} y={0} width={b.w} height={b.h} fill="currentColor" />
      ))}
    </svg>
  );
}

// Dot screen used inside illustrations.
export function HalftoneDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.3" fill="#121110" />
        </pattern>
      </defs>
    </svg>
  );
}
