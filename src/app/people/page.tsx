import { Empty, PageIntro, Pagination, PersonCard } from "@/components/cards";
import { SearchBox } from "@/components/chrome";
import { tmdb } from "@/lib/tmdb";
import { readFilters, type Query } from "@/lib/recommend";

export const metadata = { title: "People in cinema" };
export default async function People({ searchParams }: { searchParams: Promise<Query> }) {
  const page = readFilters(await searchParams).page ?? 1;
  const result = await tmdb.people(page).catch(() => null);
  return <div className="shell page-space stack"><PageIntro title="People in cinema">Explore actors, directors, writers, composers and other cinema professionals.</PageIntro>
    <SearchBox full/>
    {result?.people.length ? <div className="poster-grid content-section">{result.people.map(person => <PersonCard key={person.id} person={person}/>)}</div> :
      <Empty title="The people catalogue is unavailable" href="/people" action="Try again">TMDB couldn’t load this list.</Empty>}
    <Pagination href="/people" page={page} pages={result?.pages ?? 1}/>
  </div>;
}
