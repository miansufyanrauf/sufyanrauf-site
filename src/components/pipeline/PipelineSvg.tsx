// Lightweight 2D pipeline: shown on phones, with reduced motion, and until the 3D version is ready.
export function PipelineSvg({ animate = true }: { animate?: boolean }) {
  const drops = [
    [80, 20, 0], [140, 10, 0.4], [210, 24, 0.9], [110, 5, 1.4], [180, 15, 1.9], [240, 8, 2.4], [60, 12, 2.8],
  ];
  return (
    <svg viewBox="0 0 300 400" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="pg" x1="0" x2="1">
          <stop offset="0" stopColor="#9FB2FF" stopOpacity=".5" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#9FB2FF" stopOpacity=".42" />
        </linearGradient>
      </defs>
      <path d="M20 40 L280 40 L175 210 L175 300 L125 300 L125 210 Z" fill="url(#pg)" stroke="#C9D2F2" strokeOpacity=".7" strokeWidth="1.4" />
      <ellipse cx="150" cy="40" rx="130" ry="14" fill="none" stroke="#C9D2F2" strokeOpacity=".7" />
      <g fill="#C9D2F2">
        {drops.map(([x, y, d], i) => (
          <circle key={i} className={animate ? "pipe-drop" : ""} cx={x} cy={y} r={i % 2 ? 2.4 : 3} style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
      <g className={animate ? "pipe-tile" : ""}>
        <rect x="118" y="318" width="64" height="34" rx="6" fill="#FFB238" />
        <text x="150" y="340" textAnchor="middle" fontSize="12" fontWeight="700" fill="#070B1F">Booked</text>
      </g>
    </svg>
  );
}
