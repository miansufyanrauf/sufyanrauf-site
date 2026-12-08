// The name runs sideways forever; the motion engine moves it (direction and speed follow the scroll).
export function NameMarquee({ text }: { text: string }) {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1, 2, 3].map((k) => (
        <span key={k}>
          {text} <span className="text-cobalt-2">—</span>
        </span>
      ))}
    </div>
  );
}
