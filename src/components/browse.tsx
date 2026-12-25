import Link from "next/link";
import { Card, Empty, PageIntro, Pagination } from "./cards";
import { FilterFields, FilterSheet, Select } from "./filters";
import { SearchBox } from "./chrome";
import { countries, genres, languages, providers, titleKey } from "@/lib/catalogue";
import { browse } from "@/lib/discovery";
import { queryString, readFilters, type Filters, type Query } from "@/lib/recommend";

export const browsePages: Record<string, { title: string; description: string; fixed?: Filters }> = {
  movies: { title: "Movies", description: "Explore films across genres, decades and languages.", fixed: { kind: "movie" } },
  series: { title: "Series", description: "Find a new series, from limited runs to long-running favourites.", fixed: { kind: "tv" } },
  world: { title: "World cinema", description: "Discover cinema by its original language and country of origin." },
  "hidden-gems": { title: "Hidden Gems", description: "Find titles with strong audience ratings and a smaller footprint on TMDB.", fixed: { mode: "gems" } },
  "time-machine": { title: "Cinema Time Machine", description: "See how cinema changes from one decade to the next." },
  upcoming: { title: "Upcoming Radar", description: "Explore TMDB release dates for the next six months. Dates and local releases can change.", fixed: { mode: "upcoming" } },
};

export async function Browse({ route, query }: { route: string; query: Query }) {
  const page = browsePages[route];
  const supplied = readFilters(query);
  const filters: Filters = { ...supplied, ...page.fixed };
  if (route === "time-machine" && !filters.from && !filters.to) { filters.from = 1990; filters.to = 1999; }
  const result = await browse(filters);
  const path = "/" + route;
  const activeFilters = Object.keys(supplied).some(key => !["page", "mode"].includes(key));
  const active = [
    filters.language && (languages[filters.language] ?? filters.language),
    filters.country && (countries[filters.country] ?? filters.country),
    filters.genre && genres[filters.genre],
    filters.provider && (providers[filters.provider] ?? `Provider ${filters.provider}`),
    filters.maxRuntime && `Up to ${filters.maxRuntime} min`,
    (filters.from || filters.to) && [filters.from, filters.to].filter(Boolean).join("–"),
  ].filter(Boolean);
  return <div className="shell page-space">
    <div className="catalogue-heading"><PageIntro title={page.title}>{page.description}</PageIntro>
      <SearchBox type={page.fixed?.kind === "all" ? undefined : page.fixed?.kind}/>
    </div>
    {route === "world" && <div className="stack">
      <nav className="tabs" aria-label="Original language">{["te", "ta", "ml", "hi", "kn", "bn", "mr", "ko", "ja", "fr", "es", "en"].map(code =>
        <Link key={code} href={`/world?language=${code}`} aria-current={filters.language === code ? "page" : undefined}>{languages[code]}</Link>)}</nav>
      <nav className="tabs" aria-label="Countries">{["IN", "KR", "JP", "FR", "MX", "GB"].map(code =>
        <Link key={code} href={`/world?country=${code}`} aria-current={filters.country === code ? "page" : undefined}>{countries[code]}</Link>)}</nav>
    </div>}
    {route === "time-machine" && <nav className="tabs" aria-label="Decades">{Array.from({ length: 13 }, (_, i) => 1900 + i * 10).map(decade =>
      <Link key={decade} href={`/time-machine?from=${decade}&to=${decade + 9}`} aria-current={filters.from === decade ? "page" : undefined}>{decade}s</Link>)}</nav>}
    {["movies", "series"].includes(route) && <nav className="tabs" aria-label="Catalogue views">
      {[["", "Popular"], ["trending", "Trending"], ["classics", "Classics"], ["upcoming", "Upcoming"]].map(([mode, label]) =>
        <Link key={label} href={mode ? `${path}?mode=${mode}` : path} aria-current={(filters.mode ?? "") === mode && filters.sort !== "vote_average.desc" ? "page" : undefined}>{label}</Link>)}
      <Link href={`${path}?sort=vote_average.desc`} aria-current={!filters.mode && filters.sort === "vote_average.desc" ? "page" : undefined}>Top rated</Link>
    </nav>}
    <div className="content-section">
      <FilterSheet open={activeFilters}><form action={path}>
        {filters.mode && filters.mode !== "trending" && <input type="hidden" name="mode" value={filters.mode}/>}
        <FilterFields filters={filters} kind={!page.fixed?.kind}/>
        <div className="form-actions">
          <Select label="Sort results" name="sort" values={{ "popularity.desc": "Popular first", "vote_average.desc": "Highest rating", "date.desc": "Newest first", "date.asc": "Oldest first" }} value={filters.sort}/>
          <button type="submit" className="button primary">Apply filters</button><Link className="button secondary" href={path}>Clear</Link>
        </div>
      </form></FilterSheet>
      {active.length > 0 && <div className="chips active-filters" aria-label="Active filters">{active.map(value => <span className="chip" key={value}>{value}</span>)}</div>}
      {route === "hidden-gems" && <p className="muted"><small>Default criteria: rating of at least 7, at least 150 votes and a TMDB popularity score of 45 or lower.</small></p>}
      {(filters.maxRuntime || filters.minRuntime) && <p className="muted"><small>Series runtime refers to a typical episode. Titles with missing runtime are omitted.</small></p>}
      {result.hadError && <p className="notice" role="status">{result.allFailed ? "The live TMDB catalogue is unavailable. Results are limited to the editorial programme." : "Part of the TMDB catalogue could not be loaded."}</p>}
      <div className="content-section" aria-label="Catalogue results">{result.titles.length > 0 ?
        <div className="poster-grid">{result.titles.map(title => <Card title={title} key={titleKey(title)} browsePath={path + queryString(supplied)}/>)}</div> :
        <Empty title="No titles match this view" href={path} action="Reset filters">Try a broader date range, a different genre or a lower minimum rating.</Empty>}</div>
      <Pagination href={path} filters={filters} page={filters.page ?? 1} pages={result.pages}/>
    </div>
  </div>;
}
