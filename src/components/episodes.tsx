import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { Art } from "./art";
import { Empty, PageIntro } from "./cards";
import { validId } from "./details";
import { markEpisode } from "@/lib/actions";
import { editorialTitle } from "@/lib/editorial";
import { editorialSeason } from "@/lib/editorial-seasons";
import { viewer } from "@/lib/supabase";
import { CatalogueError, tmdb } from "@/lib/tmdb";
import type { Query } from "@/lib/recommend";

export const seasonNumber = (value: string) => /^\d{1,4}$/.test(value) ? Number(value) : null;
export function EpisodeButton({ path, id, season, number, saved }: { path: string; id: number; season: number; number: number; saved: boolean }) {
  return <form action={markEpisode}>
    {Object.entries({ id, season, episode: number, returnTo: path }).map(([name, value]) => <input key={name} type="hidden" name={name} value={value}/>)}
    <button type="submit" name="value" value={String(!saved)} aria-pressed={saved} className="button secondary"><Check size={16}/>{saved ? "Watched" : "Mark watched"}</button>
  </form>;
}

export async function SeasonView({ rawId, rawSeason, query }: { rawId: string; rawSeason: string; query: Query }) {
  const id = validId(rawId);
  const season = seasonNumber(rawSeason);
  if (!id || season === null) notFound();
  const path = `/series/${id}/season/${season}`;
  const user = await viewer();
  const [series, live, progress] = await Promise.all([
    tmdb.title("tv", id).catch(() => editorialTitle("tv", id)),
    tmdb.season(id, season).catch((error: unknown) => {
      if (error instanceof CatalogueError && error.reason === "not-found") notFound();
      return null;
    }),
    user?.db.from("cinema_episodes").select("episode").eq("user_id", user.id).eq("series_id", id).eq("season", season),
  ]);
  const curated = live ? null : editorialSeason(id, season);
  const data = live ?? curated;
  const watched = new Set((progress?.data ?? []).map(item => item.episode as number));
  const watchedCount = data?.episodes.filter(item => watched.has(item.episode_number)).length ?? 0;
  return <div className="shell page-space stack">
    <Link className="text-link" href={`/series/${id}`}>Back to {series?.name ?? "series"}</Link>
    <PageIntro title={data?.name ?? `Season ${season}`} eyebrow={series?.name}>{data?.overview}</PageIntro>
    {curated && <p className="notice">Using the editorial episode guide while TMDB is unavailable. <a href={curated.source}>HBO episode guide</a></p>}
    {query.status === "save-error" && <p className="notice" role="alert">Episode progress could not be saved.</p>}
    {!data ? <Empty title="Episodes couldn’t load" href={path} action="Try again">Live episode information is unavailable.</Empty> :
      <div className="panel stack">
        {user ? <p className="muted">{watchedCount} of {data.episodes.length} episodes watched<progress className="progress" aria-label="Season progress" max={Math.max(1, data.episodes.length)} value={watchedCount}/></p> :
          <Link className="text-link" href={`/login?next=${encodeURIComponent(path)}`}>Sign in to track episode progress</Link>}
        <ul className="row-list">{data.episodes.map(episode => <li key={episode.id} className="compact-row">
          <Link className="row-main" href={`${path}/episode/${episode.episode_number}`}><span className="timeline-number">{episode.episode_number}</span>
            <div><h3>{episode.name}</h3><span className="muted">{[episode.air_date, episode.runtime ? `${episode.runtime} min` : ""].filter(Boolean).join(" · ")}</span></div><ChevronRight size={15}/></Link>
          {user && <EpisodeButton path={path} id={id} season={season} number={episode.episode_number} saved={watched.has(episode.episode_number)}/>}
        </li>)}</ul>
      </div>}
  </div>;
}

export async function EpisodeView({ rawId, rawSeason, rawEpisode, query }: { rawId: string; rawSeason: string; rawEpisode: string; query: Query }) {
  const id = validId(rawId);
  const season = seasonNumber(rawSeason);
  const number = validId(rawEpisode);
  if (!id || season === null || !number) notFound();
  const path = `/series/${id}/season/${season}`;
  const user = await viewer();
  const [live, progress] = await Promise.all([
    tmdb.episode(id, season, number).catch((error: unknown) => {
      if (error instanceof CatalogueError && error.reason === "not-found") notFound();
      return null;
    }),
    user?.db.from("cinema_episodes").select("episode").eq("user_id", user.id).eq("series_id", id).eq("season", season).eq("episode", number).maybeSingle(),
  ]);
  const curated = live ? null : editorialSeason(id, season);
  const episode = live ?? curated?.episodes.find(episode => episode.episode_number === number);
  if (curated && !episode) notFound();
  return <div className="shell page-space stack">
    <Link className="text-link" href={path}>Back to season {season}</Link>
    <PageIntro title={episode?.name ?? `Episode ${number}`} eyebrow={`Season ${season} · Episode ${number}`}>
      {[episode?.air_date, episode?.runtime ? `${episode.runtime} min` : ""].filter(Boolean).join(" · ")}
    </PageIntro>
    {query.status === "save-error" && <p className="notice" role="alert">Episode progress could not be saved.</p>}
    {curated && <p className="notice">Using the editorial episode guide while TMDB is unavailable. <a href={curated.source}>HBO episode guide</a></p>}
    {episode ? <div className="panel narrow stack">
      {episode.still_path && <Art className="aspect-video" path={episode.still_path} alt="" sizes="600px" wide/>}
      {episode.overview && <details><summary>Episode synopsis · may contain spoilers</summary><p>{episode.overview}</p></details>}
      {user ? <EpisodeButton path={`${path}/episode/${number}`} id={id} season={season} number={number} saved={Boolean(progress?.data)}/> :
        <Link className="text-link" href={`/login?next=${encodeURIComponent(`${path}/episode/${number}`)}`}>Sign in to mark this episode watched</Link>}
    </div> : <Empty title="Episode details couldn’t load">Live episode information is unavailable.</Empty>}
  </div>;
}
