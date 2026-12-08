import Image from "next/image";
import type { Project } from "@/content";

// A real project screenshot. Raw screenshots get a minimal browser frame; device mockups show as they are.
export function Shot({ shot, sizes, className = "" }: { shot: NonNullable<Project["shot"]>; sizes: string; className?: string }) {
  const img = (
    <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes={sizes} className="block h-auto w-full" />
  );
  if (!shot.frame) return <div className={`overflow-hidden rounded-[14px] ${className}`}>{img}</div>;
  return (
    <div className={`overflow-hidden rounded-[12px] border border-white/10 bg-[#15171d] shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] ${className}`}>
      <div className="flex items-center gap-1.5 px-3.5 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white/[.06]" />
      </div>
      {img}
    </div>
  );
}
