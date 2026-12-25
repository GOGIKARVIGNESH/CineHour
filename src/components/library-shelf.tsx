"use client";

import Link from "next/link";
import { useState } from "react";
import { Art } from "./art";
import { Card } from "./cards";
import { titleKey, titlePath, yearOf, type Title } from "@/lib/catalogue";

type Entry = { title: Title; reasons?: string[]; rating?: number | null };
export function LibraryShelf({ entries }: { entries: Entry[] }) {
  const [q, query] = useState("");
  const [order, sort] = useState("recent");
  const [view, display] = useState<"posters" | "list">("posters");
  const matched = entries.filter(entry => entry.title.name.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase()));
  if (order === "title") matched.sort((a, b) => a.title.name.localeCompare(b.title.name));
  if (order === "rating") matched.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  return <div className="stack">
    <div className="library-controls">
      <label className="field">Find on this page<input type="search" value={q} onChange={event => query(event.target.value)}/></label>
      <label className="field">Sort this page<select value={order} onChange={event => sort(event.target.value)}>
        <option value="recent">Recently saved</option><option value="title">Title</option><option value="rating">Your rating</option>
      </select></label>
      <div className="buttons" role="group" aria-label="Library display">
        <button className="button secondary" type="button" aria-pressed={view === "posters"} onClick={() => display("posters")}>Posters</button>
        <button className="button secondary" type="button" aria-pressed={view === "list"} onClick={() => display("list")}>List</button>
      </div>
    </div>
    {!matched.length && <p className="muted" role="status">No titles match that search.</p>}
    {view === "posters" ? <div className="poster-grid">{matched.map(({ title, reasons }) => <Card key={titleKey(title)} title={title} reasons={reasons}/>)}</div> :
      <ul className="row-list">{matched.map(({ title, rating, reasons }) => <li key={titleKey(title)}>
        <Link className="compact-row" href={titlePath(title.kind, title.id)}><span className="row-main"><Art className="poster" path={title.poster} sizes="42px" alt=""/>
          <span><strong>{title.name}</strong><br/><small className="muted">{yearOf(title.date)}{reasons?.length ? ` · ${reasons.join(" · ")}` : ""}</small></span>
        </span>{rating && <span className="muted">{rating} / 10</span>}</Link>
      </li>)}</ul>}
  </div>;
}
