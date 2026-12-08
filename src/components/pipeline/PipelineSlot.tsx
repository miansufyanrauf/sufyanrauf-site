"use client";
import { useCallback, useEffect, useState, type ComponentType } from "react";
import { PipelineSvg } from "./PipelineSvg";
import { isFinePointerDesktop, prefersReducedMotion } from "@/lib/motion";

type Props = { onReady?: () => void };

function canRun3D() {
  if (prefersReducedMotion() || !isFinePointerDesktop()) return false;
  if ((navigator.hardwareConcurrency ?? 4) < 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

// Shows the SVG pipeline first. On capable desktops, loads the 3D version once the page is idle.
export function PipelineSlot() {
  const [Comp, setComp] = useState<ComponentType<Props> | null>(null);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    setStill(prefersReducedMotion());
    if (!canRun3D()) return;
    let cancelled = false;
    const load = () =>
      import("./Pipeline3D").then((m) => {
        if (!cancelled) setComp(() => m.default);
      });
    const idle = (cb: () => void) =>
      "requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 1200);
    if (document.readyState === "complete") idle(load);
    else window.addEventListener("load", () => idle(load), { once: true });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <PipelineSvg animate={!still} />
      </div>
      {Comp ? <Comp onReady={onReady} /> : null}
    </div>
  );
}
