"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { Title } from "@/lib/catalogue";

export function RankEditor({ ranks, titles }: { ranks: number[]; titles: Title[] }) {
  const [order, setOrder] = useState(() => Array.from({ length: 5 }, (_, index) => ranks[index] ?? 0));
  return <div className="rank-editor">
    {order.map((id, index) => <div className="rank-row" key={index}>
      <label className="field">Rank {index + 1}<select name="title" value={id || ""} onChange={event => {
        setOrder(previous => previous.map((item, itemIndex) => itemIndex === index ? Number(event.target.value) : item));
      }}><option value="">Choose a title</option>
        {titles.map(title => <option key={title.id} value={title.id} disabled={id !== title.id && order.includes(title.id)}>{title.name}</option>)}
      </select></label>
      {[-1, 1].map(direction => {
        const neighbor = index + direction;
        const Icon = direction === -1 ? ArrowUp : ArrowDown;
        return <button type="button" className="icon-btn" key={direction} aria-label={`Move rank ${index + 1} ${direction < 0 ? "up" : "down"}`}
          disabled={!id || neighbor < 0 || neighbor >= order.length} onClick={() => setOrder(previous => {
            const next = [...previous];
            [next[index], next[neighbor]] = [next[neighbor], next[index]];
            return next;
          })}><Icon size={16}/></button>;
      })}
    </div>)}
  </div>;
}
