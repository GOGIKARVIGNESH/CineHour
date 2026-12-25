import Link from "next/link";
import Form from "next/form";
import { randomInt } from "node:crypto";
import { ArrowRight, Shuffle } from "lucide-react";
import { Card, Empty, Pagination, Section } from "@/components/cards";
import { FilterFields, FilterSheet } from "@/components/filters";
import { ShareButton } from "@/components/forms";
import { GuestResults } from "@/components/guest";
import { MoodChoices } from "@/components/mood-choices";
import { WatchlistButton } from "@/components/watchlist-button";
import { changeTitle } from "@/lib/actions";
import { countries, genres, languageName, providers, titleKey } from "@/lib/catalogue";
import { recommendations } from "@/lib/discovery";
import { library, tasteForViewer } from "@/lib/library";
import { feedbackChoices, moods, queryString, readFilters, type Query } from "@/lib/recommend";
import { viewer } from "@/lib/supabase";

export const metadata = { title: "Discover" };
const examples = ["Something light-hearted in Telugu under two hours", "An underrated Malayalam thriller", "Something like Interstellar"];

export default async function Discover({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const selected = readFilters(query);
  const hasSelection = Object.entries(selected).some(([key, value]) => key !== "region" && (key !== "kind" || value !== "all"));
  const user = await viewer();
  const [taste, account] = user ? await Promise.all([tasteForViewer(), library()]) : [{}, null];
  if (!selected.region && "region" in taste && typeof taste.region === "string") selected.region = taste.region;
  const results = hasSelection ? await recommendations(selected, taste) : null;
  const shown = results ? { ...results.filters, ...selected } : selected;
  const parsed = results?.parsed.filters;
  const interprets = results && [
    results.parsed.reference && `Similar to ${results.parsed.reference}`,
    parsed?.language && languageName(parsed.language),
    parsed?.country && (countries[parsed.country] ?? parsed.country),
    parsed?.genre && (genres[parsed.genre] ?? "Genre"),
    parsed?.kind && (parsed.kind === "tv" ? "Series" : "Movies"),
    parsed?.mood?.length && moods.filter(item => parsed.mood?.includes(item.key)).map(item => item.short).join(", "),
    parsed?.maxRuntime && `Up to ${parsed.maxRuntime} minutes`,
    parsed?.minRuntime && `At least ${parsed.minRuntime} minutes`,
    parsed?.provider && (providers[parsed.provider] ?? "Provider"),
    parsed?.minRating && `TMDB rating ≥ ${parsed.minRating}`,
    parsed?.from && `From ${parsed.from}`,
    parsed?.to && `Through ${parsed.to}`,
    parsed?.mode === "gems" && "Hidden Gems criteria",
    ...results.parsed.exclusions.map(id => `Exclude ${genres[id]}`),
  ].filter(Boolean);
  const roulette = selected.mode === "roulette" || selected.mood?.includes("surprise") || results?.filters.mood?.includes("surprise");
  const ranked = results?.ranked ?? [];
  const seed = query.draw ? Math.max(0, Number.parseInt(String(query.draw), 10) || 0) % Math.max(1, ranked.length)
    : roulette && ranked.length ? randomInt(ranked.length) : 0;
  const entries = roulette && user ? ranked.slice(seed, seed + 1) : ranked;
  const returnTo = `/discover${queryString(selected)}`;
  return <div className="shell page-space">
    <div className="discover-heading">
      <div><h1>Tonight, I’m in the mood for…</h1><p>Choose a mood, or tell us what you’d like to watch.</p></div>
      <Link className="text-link" href="/watch-together">Watching with others?</Link>
    </div>
    <Form action="/discover#results" className="discovery-form" key={returnTo}>
      <div className="discover-workbench">
        <MoodChoices options={moods.map(({ key, label }) => ({ key, label }))} initial={shown.mood}/>
        <div className="discover-prompt">
          <label htmlFor="discovery-query">What would you love to watch?</label>
          <input id="discovery-query" className="field-style" name="q" maxLength={180}
            defaultValue={selected.q} placeholder="A feel-good movie on Prime Video"/>
          <div className="prompt-examples">{examples.map(example => <Link key={example} href={`/discover${queryString({ ...selected, q: example, page: undefined })}#results`}>{example}<ArrowRight size={14}/></Link>)}</div>
        </div>
      </div>
      <FilterSheet open={Boolean(results && (interprets || selected.genre || selected.language))}>
        <FilterFields filters={shown}/>
        <label className="check"><input type="checkbox" name="unwatched" value="1" defaultChecked={shown.unwatched === "1"}/> Hide previously watched titles</label>
        {user && <label className="check"><input type="checkbox" name="subscriptions" value="1" defaultChecked={shown.subscriptions === "1"}/> Only titles on my saved streaming services</label>}
      </FilterSheet>
      <div className="buttons">
        <button className="button primary" type="submit">Find my picks <ArrowRight size={17}/></button>
        <button className="button secondary" name="mode" value="roulette" type="submit"><Shuffle size={17}/> Movie Roulette</button>
        {results && <Link href="/discover" className="text-link">Clear selection</Link>}
      </div>
    </Form>
    {results && <div id="results" className="content-section stack">
      {interprets && interprets.length > 0 && <div className="chips" aria-label="Interpreted filters">{interprets.map(String).map(item => <span key={item} className="chip">{item}</span>)}
        <Link className="text-link" href={`/discover${queryString({ ...shown, q: undefined })}`}>Edit structured filters</Link></div>}
      {selected.q && !results.parsed.recognized && <p className="notice">CineHour couldn’t interpret that description. Use the filters above to specify what you want.</p>}
      {results.parsed.notes.map(note => <p key={note} className="notice">{note}</p>)}
      {results.hadError && <p className="notice" role="status">{results.allFailed ? "Live TMDB recommendations are unavailable. These picks come from the editorial programme." : "Some live catalogue results could not be loaded."}</p>}
      {query.status === "save-error" && <p className="notice" role="alert">Feedback could not be saved. Try again.</p>}
      <ShareButton label="Copy discovery link"/>
      <Section title={roulette ? "Your roulette pick" : "Recommended for you"}>
        {!ranked.length ? <Empty title="No titles fit these filters" href="/discover" action="Start again">Try widening the release window, removing a streaming service or selecting a different mood.</Empty> :
          user ? <div className="stack">
            {roulette && ranked.length > 1 && <Link className="button secondary" href={`/discover${queryString({ ...selected, mode: "roulette" })}&draw=${seed + 1}#results`}>Draw another title</Link>}
            <div className="poster-grid">{entries.map(item => <div key={titleKey(item.title)} className="stack">
              <Card title={item.title} reasons={item.reasons} browsePath={returnTo}/>
              {account && !account.unavailable && <WatchlistButton id={item.title.id} kind={item.title.kind} saved={account.records.some(record =>
                record.kind === item.title.kind && record.tmdb_id === item.title.id && record.saved)}/>}
              <form action={changeTitle} className="stack">
                <input type="hidden" name="returnTo" value={returnTo + "#results"}/><input type="hidden" name="kind" value={item.title.kind}/>
                <input type="hidden" name="id" value={item.title.id}/><input type="hidden" name="operation" value="feedback"/>
                <label className="field">Your feedback<select name="value" defaultValue={taste.feedback?.[titleKey(item.title)]?.value ?? "clear"}>
                  <option value="clear">No feedback</option>{Object.entries(feedbackChoices).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select></label><button type="submit" className="button secondary">Save feedback</button>
              </form>
            </div>)}</div></div> : <GuestResults key={returnTo} entries={ranked} roulette={Boolean(roulette)} unwatched={results.filters.unwatched === "1"} initialIndex={seed} browsePath={returnTo}/>}
      </Section>
      {!roulette && <Pagination href="/discover" filters={selected} page={selected.page ?? 1} pages={results.pages}/>}
    </div>}
  </div>;
}
