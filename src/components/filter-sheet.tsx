"use client";

import { useId, useRef, useSyncExternalStore } from "react";
import { SlidersHorizontal, X } from "lucide-react";

const breakpoint = "(max-width: 600px)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(breakpoint);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function FilterSheet({ children, open = false }: { children: React.ReactNode; open?: boolean }) {
  const mobile = useSyncExternalStore(subscribe, () => window.matchMedia(breakpoint).matches, () => false);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  if (!mobile) return <details className="panel filter-sheet" open={open || undefined}>
    <summary><SlidersHorizontal size={16}/> Filters and sorting</summary>{children}
  </details>;
  return <div className="mobile-filter">
    <button type="button" className="button secondary" onClick={() => dialog.current?.showModal()}>
      <SlidersHorizontal size={16}/> Filters and sorting
    </button>
    <dialog ref={dialog} className="filter-dialog" aria-labelledby={title}>
      <div className="filter-dialog-head">
        <h2 id={title}>Filters and sorting</h2>
        <button type="button" className="icon-btn" aria-label="Close filters" onClick={() => dialog.current?.close()}><X size={20}/></button>
      </div>
      <div className="filter-dialog-body">{children}</div>
      <div className="filter-dialog-foot"><button type="button" className="button secondary" onClick={() => dialog.current?.close()}>Done</button></div>
    </dialog>
  </div>;
}
