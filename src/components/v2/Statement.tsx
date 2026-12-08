const text =
  "I don't just run your ads. I build everything between the click and the booked job, and I check every link in that chain until nothing leaks.";

// Words light up one by one as the block scrolls through the screen (motion engine: [data-statement]).
export function Statement() {
  return (
    <section aria-label="What I do, in one sentence" className="wrap py-[clamp(110px,16vw,260px)]">
      <p data-statement className="max-w-[20ch] text-[clamp(36px,5.6vw,96px)] font-semibold leading-[1.02] tracking-[-0.04em]">
        {text.split(" ").map((w, i) => (
          <span key={i} className="transition-opacity duration-300">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
