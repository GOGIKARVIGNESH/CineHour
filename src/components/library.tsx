import Link from "next/link";
import { redirect } from "next/navigation";
import { Empty, PageIntro, Pagination, Section } from "./cards";
import { ActionForm, ConfirmButton } from "./forms";
import { GuestLibrary } from "./guest";
import { LibraryShelf } from "./library-shelf";
import { changeDiary, saveCollection } from "@/lib/actions";
import { genres, languageName, titleKey, titlePath, type Kind } from "@/lib/catalogue";
import { hydrate, library, type Collection, type Diary } from "@/lib/library";
import { readFilters, type Query } from "@/lib/recommend";
import { challengeProgress, viewingStats } from "@/lib/stats";
import { viewer } from "@/lib/supabase";
import { mapBatches, tmdb } from "@/lib/tmdb";

export const views = {
  watchlist: "Watchlist", favourites: "Favourites", history: "Viewing history", collections: "Collections",
  episodes: "Episode progress", stats: "Movie DNA and Wrapped", challenges: "Challenges", people: "Following", radar: "Followed releases",
} as const;
export type LibraryView = keyof typeof views;
const pageSize = 24;

export function CollectionForm({ collection }: { collection?: Collection }) {
  return <ActionForm action={saveCollection}>
    {collection && <input type="hidden" name="collection" value={collection.id}/>}
    <label className="field">Name<input name="name" defaultValue={collection?.name} required maxLength={80}/></label>
    <label className="field">Description<textarea name="description" rows={3} maxLength={400} defaultValue={collection?.description}/></label>
    <label className="check"><input name="is_public" type="checkbox" defaultChecked={collection?.is_public}/> Anyone with the collection link can view it</label>
    <button className="button primary" type="submit">{collection ? "Save changes" : "Create collection"}</button>
  </ActionForm>;
}

function Bars({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map(([, count]) => count));
  return <ul className="row-list">{rows.map(([label, count]) => <li className="bar-row" key={label}>
    <span>{label}</span><progress className="progress" aria-label={label} max={max} value={count}/><strong>{count}</strong>
  </li>)}</ul>;
}

export async function Library({ tab, query }: { tab: LibraryView; query: Query }) {
  const [user, account] = await Promise.all([viewer(), library()]);
  const path = `/library/${tab}`;
  if (!user || !account) {
    if (tab !== "watchlist") redirect(`/login?next=${encodeURIComponent(path)}`);
    return <div className="shell page-space stack-wide">
      <PageIntro title="Your library">Keep the films and series you want to return to.</PageIntro><GuestLibrary/>
      <div className="buttons"><Link className="button primary" href="/login?next=/library">Sign in for a synced library</Link><Link className="button secondary" href="/discover">Find something to watch</Link></div>
    </div>;
  }
  const page = readFilters(query).page ?? 1;
  const from = (page - 1) * pageSize;
  const { db, id } = user;
  const { records } = account;
  let content: React.ReactNode;
  if (account.unavailable) {
    content = <Empty title="Your library could not load">The account database is unavailable.</Empty>;
  } else if (tab === "collections") {
    const result = await db.from("cinema_collections").select("id,user_id,name,description,is_public", { count: "exact" }).eq("user_id", id).order("created_at", { ascending: false }).range(from, from + pageSize - 1);
    const collections = (result.data ?? []) as Collection[];
    content = <div className="two-col">
      <section className="panel stack"><h2>Your collections</h2>
        {result.error ? <p className="notice">Collections could not load.</p> : !collections.length ? <p className="muted">Create your first collection to group titles by theme, mood or viewing plan.</p> :
          <ul className="row-list">{collections.map(collection => <li key={collection.id}>
            <Link className="text-link" href={`/collections/${collection.id}`}>{collection.name}</Link>
            <p className="muted">{collection.is_public ? "Public" : "Private"}{collection.description ? ` · ${collection.description}` : ""}</p>
          </li>)}</ul>}
        <Pagination href={path} page={page} pages={Math.ceil((result.count ?? 0) / pageSize)}/>
      </section><section className="panel stack"><h2>Create a collection</h2><CollectionForm/></section>
    </div>;
  } else if (tab === "people") {
    const entries = account.people.slice(from, from + pageSize);
    const people = await mapBatches(entries, 8, id => tmdb.person(id));
    content = entries.length ? <div className="panel stack"><h2>People you follow</h2><ul className="row-list">{entries.map((id, index) => {
      const result = people[index];
      return <li key={id}><Link className="text-link" href={`/person/${id}`}>{result.status === "fulfilled" ? result.value.name : `Person #${id}`}</Link></li>;
    })}</ul><Pagination href={path} page={page} pages={Math.ceil(account.people.length / pageSize)}/></div> :
      <Empty title="You haven’t followed anyone yet" href="/people" action="Explore people">Follow actors and film crews to bring their work into your recommendations.</Empty>;
  } else if (tab === "episodes") {
    const result = await db.from("cinema_episodes").select("series_id,season,episode", { count: "exact" }).eq("user_id", id).order("watched_at", { ascending: false }).range(from, from + pageSize - 1);
    const episodes = result.data ?? [];
    const titles = await hydrate(episodes.map(item => ({ kind: "tv", tmdb_id: item.series_id })));
    content = result.error ? <Empty title="Episode progress could not load"/> : episodes.length ? <div className="panel">
      <ul className="row-list">{episodes.map(episode => <li key={`${episode.series_id}-${episode.season}-${episode.episode}`}>
        <Link className="text-link" href={`/series/${episode.series_id}/season/${episode.season}/episode/${episode.episode}`}>{titles.get(`tv:${episode.series_id}`)?.name} · Season {episode.season}, episode {episode.episode}</Link>
      </li>)}</ul><Pagination href={path} page={page} pages={Math.ceil((result.count ?? 0) / pageSize)}/>
    </div> : <Empty title="No episodes tracked yet" href="/series" action="Browse series">Mark an episode watched on its season page to see it here.</Empty>;
  } else if (tab === "stats" || tab === "challenges") {
    const result = await db.from("cinema_diary").select("kind,tmdb_id,viewed_on").eq("user_id", id).order("viewed_on", { ascending: false }).limit(1000);
    const diary = result.data ?? [];
    const recordedKeys = new Set(diary.map(item => `${item.kind}:${item.tmdb_id}`));
    const watched = records.filter(item => item.watched_at && !recordedKeys.has(`${item.kind}:${item.tmdb_id}`));
    const allWatches = [...diary.map(item => ({ key: `${item.kind}:${item.tmdb_id}`, date: item.viewed_on as string })),
      ...watched.map(item => ({ key: `${item.kind}:${item.tmdb_id}`, date: item.watched_at!.slice(0, 10) }))].sort((a, b) => b.date.localeCompare(a.date));
    const currentYear = new Date().getFullYear();
    const year = /^\d{4}$/.test(String(query.year)) ? Number(query.year) : currentYear;
    const requestedYear = query.coverage === "year";
    const yearFirst = requestedYear ? [...allWatches.filter(watch => watch.date.startsWith(`${year}-`)),
      ...allWatches.filter(watch => !watch.date.startsWith(`${year}-`))] : allWatches;
    const metadataTargets = [...new Map(yearFirst.map(watch => {
      const [kind, tmdbId] = watch.key.split(":");
      return [watch.key, { kind: kind as Kind, tmdb_id: Number(tmdbId) }];
    })).values()].slice(0, requestedYear ? 100 : 30);
    const titles = await hydrate(metadataTargets);
    const peopleNames = new Map<number, string>();
    if (tab === "stats" && metadataTargets.length) {
      const credits = await mapBatches(metadataTargets.slice(0, 8), 8, entry => tmdb.details(entry.kind, entry.tmdb_id));
      credits.forEach((result, index) => {
        if (result.status !== "fulfilled") return;
        const entry = metadataTargets[index];
        const title = titles.get(`${entry.kind}:${entry.tmdb_id}`);
        if (!title) return;
        const contributors = [...result.value.credits?.cast.slice(0, 5) ?? [], ...result.value.credits?.crew.filter(member =>
          ["Director", "Original Music Composer", "Director of Photography"].includes(member.job ?? "")) ?? []];
        title.people = [...new Set(contributors.map(member => member.id))];
        contributors.forEach(member => peopleNames.set(member.id, member.name));
      });
    }
    if (tab === "challenges") {
      const challenge = challengeProgress([...titles.values()], new Set(allWatches.map(watch => watch.key)));
      content = <div className="stack">
        <p className="muted">Genre and language challenges use metadata for up to 30 recently watched titles. Franchise progress follows your marked films.</p>
        {challenge.map(item => <div className="panel stack" key={item.label}><h2>{item.label}</h2><p>{item.detail}</p>
          <progress className="progress" max={item.goal} value={Math.min(item.count, item.goal)} aria-label={item.label}/><p>{item.count >= item.goal ? "Completed" : `${item.count} of ${item.goal}`}</p></div>)}
        <Link className="text-link" href="/universes">Open franchise timelines</Link>
      </div>;
    } else {
      const dna = viewingStats(allWatches, titles);
      const wrapped = viewingStats(allWatches, titles, year);
      content = dna.watched ? <div className="two-col">
        <section className="panel stack"><h2>Movie DNA</h2><p className="muted">Based on {dna.known} recorded viewings with title metadata and your saved genres and languages.</p>
          {account.preferences.genres.length > 0 && <p className="muted">Saved genres: {account.preferences.genres.map(id => genres[id] ?? String(id)).join(", ")}</p>}
          {account.preferences.languages.length > 0 && <p className="muted">Saved languages: {account.preferences.languages.map(languageName).join(", ")}</p>}
          <h3>Genres you watch</h3><Bars rows={dna.genres}/><h3>Original languages</h3><Bars rows={dna.languages}/>
        </section>
        <section className="panel stack"><h2>Cinema Wrapped</h2>
          <form className="buttons" action={path}><label className="field">Viewing year<select name="year" defaultValue={year}>
            {[...new Set([currentYear, year, ...allWatches.map(watch => Number(watch.date.slice(0, 4)))])].sort((a, b) => b - a).map(value => <option key={value}>{value}</option>)}
          </select></label><button className="button secondary" type="submit">View year</button>
            <button className="button secondary" type="submit" name="coverage" value="year">Load more title details</button></form>
          <p>{wrapped.watched} viewings · {wrapped.unique} different titles · {wrapped.countries} countries with known metadata</p>
          <p className="muted">Genre and language totals cover {wrapped.known} of {wrapped.watched} recorded viewings. The expanded lookup prioritizes up to 100 titles from the selected year.</p>
          <p className="muted">{wrapped.minutes} movie minutes measured across {wrapped.measured} viewings.</p>
          <h3>Viewing activity</h3><Bars rows={wrapped.months}/>
          {wrapped.genres.length > 0 && <><h3>Top genres</h3><Bars rows={wrapped.genres}/></>}
          {wrapped.languages.length > 0 && <><h3>Top original languages</h3><Bars rows={wrapped.languages}/></>}
          {wrapped.people.length > 0 && <><h3>Recurring cast and crew</h3><p className="muted">Based on credits from up to eight recently watched titles.</p>
            <Bars rows={wrapped.people.map(([id, count]) => [peopleNames.get(id) ?? `Person #${id}`, count])}/></>}
        </section>
      </div> : <Empty title="Your taste profile is waiting" href="/library/history" action="Open viewing history">Log a viewing or mark a title watched to start your Movie DNA and Cinema Wrapped.</Empty>;
    }
  } else if (tab === "history") {
    const result = await db.from("cinema_diary").select("id,kind,tmdb_id,viewed_on,notes", { count: "exact" })
      .eq("user_id", id).order("viewed_on", { ascending: false }).range(from, from + pageSize - 1);
    const entries = (result.data ?? []) as Diary[];
    const watched = records.filter(item => item.watched_at).sort((a, b) => b.watched_at!.localeCompare(a.watched_at!)).slice(from, from + pageSize);
    const titles = await hydrate([...entries, ...watched]);
    const today = new Date().toISOString().slice(0, 10);
    content = <div className="two-col">
      <section className="panel stack"><h2>Viewing diary</h2>{result.error && <p className="notice">The diary could not load.</p>}
        {entries.length ? <ul className="row-list">{entries.map(entry => <li key={entry.id} className="stack">
          <Link className="text-link" href={titlePath(entry.kind, entry.tmdb_id)}>{titles.get(`${entry.kind}:${entry.tmdb_id}`)?.name}</Link>
          <p className="muted">{entry.viewed_on}{entry.notes ? ` · ${entry.notes}` : ""}</p>
          <details><summary>Edit entry</summary><form action={changeDiary} className="stack">
            {Object.entries({ id: entry.tmdb_id, kind: entry.kind, entry: entry.id }).map(([name, value]) => <input key={name} name={name} value={value} type="hidden"/>)}
            <label className="field">Viewing date<input name="viewed_on" type="date" defaultValue={entry.viewed_on} min="1870-01-01" max={today} required/></label>
            <label className="field">Notes<textarea name="notes" maxLength={1000} defaultValue={entry.notes}/></label><button className="button primary" type="submit">Save entry</button>
          </form><form action={changeDiary} className="form-actions"><input type="hidden" name="entry" value={entry.id}/><input type="hidden" name="operation" value="delete"/>
            <ConfirmButton label="Delete entry" confirmation="Delete this viewing diary entry?"/>
          </form></details>
        </li>)}</ul> : <p className="muted">Use “Log a viewing” on a title page to add a dated entry.</p>}
      </section>
      <section className="panel stack"><h2>Marked watched</h2>{watched.length ? <ul className="row-list">{watched.map(entry =>
        <li key={`${entry.kind}:${entry.tmdb_id}`}><Link className="text-link" href={titlePath(entry.kind, entry.tmdb_id)}>{titles.get(`${entry.kind}:${entry.tmdb_id}`)?.name}</Link><p className="muted">{entry.watched_at?.slice(0, 10)}</p></li>)}</ul> :
        <p className="muted">Mark a title watched from its detail page or a franchise timeline.</p>}</section>
      <Pagination href={path} page={page} pages={Math.ceil(Math.max(result.count ?? 0, records.filter(item => item.watched_at).length) / pageSize)}/>
    </div>;
  } else {
    const matching = records.filter(item => tab === "watchlist" ? item.saved : tab === "favourites" ? item.favorite : item.followed_release);
    const chosen = matching.slice(from, from + pageSize);
    const titles = await hydrate(chosen);
    content = chosen.length ? <Section title={views[tab]}>
      <LibraryShelf entries={chosen.flatMap(item => {
        const key = titleKey({ kind: item.kind, id: item.tmdb_id });
        const title = titles.get(key);
        return title ? [{ title, rating: item.rating, reasons: tab === "radar" && item.release_date ? [`Release date saved as ${item.release_date}`] : undefined }] : [];
      })}/><Pagination href={path} page={page} pages={Math.ceil(matching.length / pageSize)}/>
    </Section> : <Empty title={`No ${tab === "radar" ? "followed releases" : tab === "favourites" ? "favourites" : "saved titles"} yet`}
      href={tab === "radar" ? "/upcoming" : "/discover"} action={tab === "radar" ? "Open Upcoming Radar" : "Discover titles"}>Add a title from its detail page to see it here.</Empty>;
  }
  return <div className="shell page-space stack-wide">
    <PageIntro title="Your library">Your saved films, viewing activity and collections.</PageIntro>
    <nav className="tabs" aria-label="Library sections">{Object.entries(views).map(([key, label]) =>
      <Link key={key} href={`/library/${key}`} aria-current={key === tab ? "page" : undefined}>{label}</Link>)}</nav>
    {query.status && <p className="notice" role="alert">The change could not be saved. Try again.</p>}
    {content}
  </div>;
}
