// A marked slot for a picture that is still to come. Swap for <Image> once the real one exists.
export function Placeholder({ label, ratio = "16/10", className = "" }: { label: string; ratio?: string; className?: string }) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[14px] border border-dashed border-white/15 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,.035)_0_14px,transparent_14px_28px)] ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <span className="rounded-full border border-white/15 bg-night/80 px-4 py-2 text-[14px] text-dim backdrop-blur">Image coming: {label}</span>
    </div>
  );
}
