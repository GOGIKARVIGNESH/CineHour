"use client";

import { useState, useSyncExternalStore } from "react";
import { Bookmark, Check, Shuffle } from "lucide-react";
import { Card } from "./cards";
import Link from "next/link";
import { titleKey, titlePath, type Kind } from "@/lib/catalogue";
import { feedbackChoices, type Feedback, type Ranked } from "@/lib/recommend";

type Local = { saved: string[]; names?: Record<string, string>; feedback: Record<string, { value: Feedback; time: string }> };
const empty = '{"saved":[],"feedback":{}}';
const storageKey = "cinehour-guest-v1";
const snapshot = () => {
  try { return localStorage.getItem(storageKey) ?? empty; } catch { return empty; }
};
function subscribe(callback: () => void) {
  window.addEventListener("cinehour-guest", callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener("cinehour-guest", callback); window.removeEventListener("storage", callback); };
}
function decode(raw: string): Local {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.saved) && parsed.feedback && typeof parsed.feedback === "object") return parsed;
  } catch { /* Ignore an unreadable old preference value. */ }
  return { saved: [], feedback: {} };
}
function write(data: Local) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    window.dispatchEvent(new Event("cinehour-guest"));
  } catch { /* The browser may prohibit local storage. */ }
}
function useGuest() { return decode(useSyncExternalStore(subscribe, snapshot, () => empty)); }

export function GuestSave({ kind, id, name }: { kind: Kind; id: number; name: string }) {
  const state = useGuest();
  const key = titleKey({ kind, id });
  const saved = state.saved.includes(key);
  return <button type="button" aria-pressed={saved} className="button secondary" onClick={() => write({
    ...state, saved: saved ? state.saved.filter(item => item !== key) : [key, ...state.saved].slice(0, 100),
    names: { ...Object.fromEntries(state.saved.filter(item => item !== key).slice(0, 99).flatMap(item => state.names?.[item] ? [[item, state.names[item]]] : [])), ...(!saved ? { [key]: name } : {}) },
  })}>{saved ? <Check size={17}/> : <Bookmark size={17}/>} {saved ? "Saved on this device" : "Save to watchlist"}</button>;
}

export function GuestLibrary() {
  const state = useGuest();
  return <div className="panel stack"><h2>Watchlist on this device</h2>
    {state.saved.length ? <ul className="row-list">{state.saved.map(key => {
      const [kind, number] = key.split(":");
      if ((kind !== "movie" && kind !== "tv") || !/^\d+$/.test(number)) return null;
      return <li key={key} className="compact-row"><Link className="text-link" href={titlePath(kind, Number(number))}>{state.names?.[key] ?? `Title #${number}`}</Link>
        <button className="button secondary" type="button" onClick={() => {
          const names = { ...state.names }; delete names[key];
          write({ ...state, names, saved: state.saved.filter(item => item !== key) });
        }}>Remove</button>
      </li>;
    })}</ul> : <p className="muted">Save a film or series from its title page to start your watchlist.</p>}
  </div>;
}

export function GuestResults({ entries, roulette, unwatched, initialIndex = 0 }: { entries: Ranked[]; roulette: boolean; unwatched: boolean; initialIndex?: number }) {
  const state = useGuest();
  const [index, setIndex] = useState<number | null>(null);
  const [now] = useState(() => Date.now());
  const results = entries.filter(entry => {
    const feedback = state.feedback[titleKey(entry.title)];
    return feedback?.value !== "negative" && (feedback?.value !== "today" || now - Date.parse(feedback.time) >= 86400000) &&
      (!unwatched || feedback?.value !== "seen");
  }).sort((a, b) => {
    const weight = (entry: Ranked) => {
      const value = state.feedback[titleKey(entry.title)]?.value;
      return value === "loved" ? 2 : value === "liked" ? 1 : value === "seen" ? -4 : 0;
    };
    return weight(b) - weight(a);
  });
  const selected = (index ?? initialIndex) % Math.max(1, results.length);
  const visible = roulette ? results.slice(selected, selected + 1) : results;
  return <div className="stack">
    {roulette && results.length > 0 && <button className="button primary" type="button" onClick={() => setIndex(() => {
      const next = Math.floor(Math.random() * results.length);
      return results.length > 1 && next === selected ? (next + 1) % results.length : next;
    })}><Shuffle size={16}/> Draw another title</button>}
    {!visible.length && <p className="notice">No picks remain after applying feedback saved on this device. Try different filters or clear the feedback.</p>}
    <div className="poster-grid">{visible.map(entry => <div className="stack" key={titleKey(entry.title)}>
      <Card title={entry.title} reasons={entry.reasons}/>
      <label className="field">Your feedback<select value={state.feedback[titleKey(entry.title)]?.value ?? ""} onChange={event => {
        const key = titleKey(entry.title);
        const value = event.target.value as Feedback;
        const feedback = { ...state.feedback };
        if (value) {
          if (!feedback[key] && Object.keys(feedback).length >= 300) delete feedback[Object.keys(feedback)[0]];
          feedback[key] = { value, time: new Date().toISOString() };
        } else delete feedback[key];
        setIndex(null);
        write({ ...state, feedback });
      }}><option value="">Choose feedback</option>{Object.entries(feedbackChoices).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    </div>)}</div>
    {Object.keys(state.feedback).length > 0 && <button className="button secondary" type="button" onClick={() => { setIndex(null); write({ ...state, feedback: {} }); }}>Clear feedback on this device</button>}
  </div>;
}
