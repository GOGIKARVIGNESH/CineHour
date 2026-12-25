import { SlidersHorizontal } from "lucide-react";
import { countries, genres, languages, providers } from "@/lib/catalogue";
import type { Filters } from "@/lib/recommend";

const range = (min: number, max: number) => ({ min, max });
export function FilterFields({ filters, kind = true }: { filters: Filters; kind?: boolean }) {
  const number = (label: string, name: keyof Filters, min: number, max: number, step?: string) => (
    <label className="field">{label}<input type="number" name={name} defaultValue={filters[name] as number | undefined} {...range(min, max)} step={step}/></label>);
  return <div className="form-grid">
    {kind && <label className="field">Format<select name="kind" defaultValue={filters.kind ?? "all"}><option value="all">Movies and series</option><option value="movie">Movies</option><option value="tv">Series</option></select></label>}
    <Select label="Genre" name="genre" values={genres} value={filters.genre}/>
    <Select label="Original language" name="language" values={languages} value={filters.language}/>
    <Select label="Country of origin" name="country" values={countries} value={filters.country}/>
    {number("From year", "from", 1870, 2100)}
    {number("Through year", "to", 1870, 2100)}
    {number("Minimum minutes", "minRuntime", 1, 1000)}
    {number("Maximum minutes", "maxRuntime", 1, 1000)}
    {number("Minimum TMDB rating", "minRating", 0, 10, "0.1")}
    {number("Minimum vote count", "minVotes", 0, 1000000)}
    {number("Maximum popularity", "maxPopularity", 0.01, 1000, "0.01")}
    <Select label="Streaming region" name="region" values={countries} value={filters.region} empty="India (default)"/>
    <Select label="Streaming provider" name="provider" values={providers} value={filters.provider}/>
    <Select label="Availability" name="monetization" values={{ flatrate: "Subscription", free: "Free", ads: "With ads", rent: "Rental", buy: "Purchase" }} value={filters.monetization}/>
  </div>;
}

export function Select({ label, name, values, value, empty = "Any" }: {
  label: string; name: string; values: Record<string, string>; value?: string | number; empty?: string;
}) {
  return <label className="field">{label}<select name={name} defaultValue={value ?? ""}>
    <option value="">{empty}</option>
    {Object.entries(values).sort(([, left], [, right]) => left.localeCompare(right)).map(([code, text]) =>
      <option key={code} value={code}>{text}</option>)}
  </select></label>;
}

export function FilterSheet({ children, open = false }: { children: React.ReactNode; open?: boolean }) {
  return <details className="panel filter-sheet" open={open || undefined}>
    <summary><SlidersHorizontal size={16}/> Filters and sorting</summary>{children}
  </details>;
}
