"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Bookmark, Check } from "lucide-react";
import { setWatchlist } from "@/lib/actions";
import type { Kind } from "@/lib/catalogue";

export function WatchlistButton({ id, kind, saved, artwork = false }: { id: number; kind: Kind; saved: boolean; artwork?: boolean }) {
  const [pending, startTransition] = useTransition();
  const [optimistic, update] = useOptimistic(saved);
  const [notice, setNotice] = useState("");
  return <div className="save-control">
    <button type="button" className={`button ${artwork ? "over-art" : "secondary"}`} disabled={pending} aria-pressed={optimistic} aria-label="Watchlist" onClick={() => {
      startTransition(async () => {
        const requested = !optimistic;
        update(requested);
        setNotice("");
        try {
          const result = await setWatchlist({ id, kind, saved: requested });
          setNotice(result.error ?? (requested ? "Saved to watchlist." : "Removed from watchlist."));
        } catch { setNotice("The watchlist update failed. Try again."); }
      });
    }}>{optimistic ? <Check size={16}/> : <Bookmark size={16}/>} {optimistic ? "Saved" : "Watchlist"}</button>
    <span className="save-message" role="status">{notice}</span>
  </div>;
}
