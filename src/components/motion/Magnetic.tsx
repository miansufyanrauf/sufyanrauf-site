// Marks its child as magnetic; the motion engine (public/motion/engine.js) moves it with the pointer.
export function Magnetic({ children }: { children: React.ReactNode }) {
  return (
    <span data-magnetic className="inline-block">
      {children}
    </span>
  );
}
