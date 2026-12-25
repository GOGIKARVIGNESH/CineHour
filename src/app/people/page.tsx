import { Empty, PageIntro, Pagination, PersonCard } from "@/components/cards";
import { SearchBox } from "@/components/chrome";
import { tmdb } from "@/lib/tmdb";
import { readFilters, type Query } from "@/lib/recommend";
import { editorialPeople } from "@/lib/editorial-people";

export const metadata = { title: "People in cinema" };
export default async function People({ searchParams }: { searchParams: Promise<Query> }) {
  const page = readFilters(await searchParams).page ?? 1;
  const result = await tmdb.people(page).catch(() => null);
  const people = result?.people ?? (page === 1 ? editorialPeople() : []);
  return <div className="shell page-space stack"><PageIntro title="People in cinema">Explore actors, directors, writers, composers and other cinema professionals.</PageIntro>
    <SearchBox full/>
    {!result && people.length > 0 && <p className="notice">Live people search is unavailable. Explore the CineHour editorial selection.</p>}
    {people.length ? <div className="poster-grid content-section">{people.map(person => <PersonCard key={person.id} person={person}/>)}</div> :
      <Empty title="The people catalogue is unavailable" href="/people" action="Try again">TMDB couldn’t load this list.</Empty>}
    <Pagination href="/people" page={page} pages={result?.pages ?? 1}/>
  </div>;
}
