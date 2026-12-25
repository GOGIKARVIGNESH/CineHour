"use client";

import { useState } from "react";

export function MoodChoices({ options, initial }: { options: { key: string; label: string }[]; initial?: string[] }) {
  const [selected, setSelected] = useState(initial ?? []);
  const atLimit = selected.length >= 5;
  return <fieldset className="discover-mood-board">
    <legend>Choose up to five moods</legend>
    <div className="mood-options">{options.map(mood => {
      const checked = selected.includes(mood.key);
      return <label className="mood-option" key={mood.key}>
        <input name="mood" type="checkbox" value={mood.key} checked={checked} disabled={atLimit && !checked} onChange={() => {
          setSelected(previous => checked ? previous.filter(key => key !== mood.key) : [...previous, mood.key]);
        }}/><span>{mood.label}</span>
      </label>;
    })}</div>
    {atLimit && <p className="mood-limit" role="status">Five selected. Clear a mood to pick another.</p>}
  </fieldset>;
}
