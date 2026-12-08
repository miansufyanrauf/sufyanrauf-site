"use client";
import { useEffect, useState } from "react";

const fmt = (zone?: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: zone }).format(new Date());

// Renders a fixed-width placeholder on the server so nothing shifts when the time appears.
export function Clock({ zone, className = "" }: { zone?: string; className?: string }) {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setT(fmt(zone));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [zone]);
  return (
    <time className={`inline-block min-w-[7ch] tabular-nums ${className}`} suppressHydrationWarning>
      {t ?? " "}
    </time>
  );
}

export function VisitorTime() {
  const [v, setV] = useState<{ time: string; place: string } | null>(null);
  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const place = zone.split("/").pop()?.replace(/_/g, " ") ?? "your time";
    const tick = () => setV({ time: fmt(), place });
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-block min-w-[16ch] tabular-nums" suppressHydrationWarning>
      {v ? `${v.time} for you (${v.place})` : " "}
    </span>
  );
}
