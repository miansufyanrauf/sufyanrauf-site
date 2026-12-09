"use client";

import { useEffect, useRef, useState } from "react";
import { Booker } from "@/components/booking/Booker";
import { track } from "@/lib/track";

// Every link marked data-book opens the site's own booking calendar in a popup.
// The links point at the Cal.com page, so a click before the page has hydrated still
// reaches a calendar (in a new tab).

type W = Window & { __lenis?: { stop: () => void; start: () => void } };

export function CalBooking() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-book]");
      if (!el || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      track("book_call_click", { button_location: el.getAttribute("data-book") || "unknown", page_path: location.pathname });
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const w = window as W;
    if (open && !d.open) {
      d.showModal();
      w.__lenis?.stop();
      document.documentElement.classList.add("bk-lock");
    }
    if (!open && d.open) d.close();
    if (!open) {
      w.__lenis?.start();
      document.documentElement.classList.remove("bk-lock");
    }
  }, [open]);

  return (
    <dialog
      ref={dlg}
      className="bk-dialog"
      aria-label="Book a free call"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <button type="button" className="bk-x" aria-label="Close" onClick={() => setOpen(false)}>
        <span aria-hidden="true" />
      </button>
      {open && <Booker variant="modal" />}
    </dialog>
  );
}
