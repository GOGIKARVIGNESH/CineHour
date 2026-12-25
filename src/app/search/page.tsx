import Link from "next/link";
import { Card, Empty, PageIntro, Pagination, PersonCard, Section } from "@/components/cards";
import { SearchBox } from "@/components/chrome";
import { titleKey } from "@/lib/catalogue";
import { cinemaSearch, searchQuery } from "@/lib/search";
import type { Query } from "@/lib/recommend";

export const metadata = { title: "Search" };
export default async function SearchPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const query = searchQuery(params.q);
  const type = params.type === "movie" || params.type === "tv" || params.type === "person" ? params.type : "multi";
  const page = Math.min(100, Math.max(1, Number.parseInt(String(params.page ?? "1"), 10) || 1));
  const results = query.length >= 2 ? await cinemaSearch(query, page, type) : null;
  return <div className="shell page-space">
    <PageIntro title="Search the catalogue">Find a title or the people behind it.</PageIntro>
    <SearchBox key={query} full initial={query}/>
    {results && <div className="stack content-section">
      <nav className="tabs" aria-label="Search categories">{[["multi", "All"], ["movie", "Movies"], ["tv", "Series"], ["person", "People"]].map(([key, label]) =>
        <Link key={key} href={`/search?${new URLSearchParams({ q: query, type: key })}`} aria-current={type === key ? "page" : undefined}>{label}</Link>)}</nav>
      {results.fallback && <p className="notice" role="status">Live search is unavailable. Showing matches from the editorial programme.</p>}
      {results.titles.length > 0 && <Section title={`Titles matching “${query}”`}><div className="poster-grid">{results.titles.map(title => <Card key={titleKey(title)} title={title} browsePath={`/search?${new URLSearchParams({ q: query, type, page: String(page) })}`}/>)}</div></Section>}
      {results.people.length > 0 && <Section title="People"><div className="poster-grid">{results.people.map(person => <PersonCard key={person.id} person={person}/>)}</div></Section>}
      {!results.people.length && !results.titles.length && <Empty title="No matches found">Try a different spelling, the original title or a person’s full name.</Empty>}
      <Pagination href="/search" page={page} pages={results.pages} extra={{ q: query, type }}/>
    </div>}
    {!results && <div className="content-section"><Empty title="Start with a title or a name">Enter at least two characters to search.</Empty></div>}
  </div>;
}
