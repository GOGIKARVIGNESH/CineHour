import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play } from "lucide-react";
import { Art } from "./art";
import { Card, Empty, Section } from "./cards";
import { TitleActions } from "./title-actions";
import { countries, genres, imagePath, languageName, titleKey, titlePath, yearOf, type Kind } from "@/lib/catalogue";
import { titleNotes } from "@/lib/curation";
import { editorialTitle } from "@/lib/editorial";
import { editorialSeason } from "@/lib/editorial-seasons";
import { library } from "@/lib/library";
import { availabilityLink, CatalogueError, normalize, tmdb } from "@/lib/tmdb";
import type { Query } from "@/lib/recommend";

export async function titleMetadata(kind: Kind, rawId: string) {
  const id = validId(rawId);
  if (!id) return { title: "Title not found" };
  const title = editorialTitle(kind, id) ?? await tmdb.details(kind, id).then(data => normalize(data, kind)).catch(() => null);
  if (!title) return { title: kind === "movie" ? "Movie" : "Series" };
  const picture = imagePath(title.backdrop ?? title.poster, "w1280");
  return { title: title.name, description: title.overview.slice(0, 150), openGraph: { images: picture ? [picture] : undefined } };
}

export function validId(raw: string) {
  return /^\d{1,10}$/.test(raw) && Number(raw) > 0 && Number(raw) <= 2147483647 ? Number(raw) : undefined;
}

const groups = [["flatrate", "Subscription"], ["free", "Free"], ["ads", "With ads"], ["rent", "Rent"], ["buy", "Buy"]] as const;
export async function TitleDetails({ kind, rawId, query }: { kind: Kind; rawId: string; query: Query }) {
  const id = validId(rawId);
  if (!id) notFound();
  const edited = editorialTitle(kind, id);
  const [result, account] = await Promise.all([
    tmdb.details(kind, id).then(data => ({ data, error: null })).catch((error: unknown) => ({ data: null, error })),
    library(),
  ]);
  const detail = result.data;
  if (!detail && result.error instanceof CatalogueError && result.error.reason === "not-found" && !edited) notFound();
  const title = detail ? normalize(detail, kind) : edited;
  if (!title) return <div className="shell page-space"><Empty title="This title couldn’t load" href={titlePath(kind, id)} action="Try again">The live TMDB catalogue isn’t responding.</Empty></div>;
  const selectedRegion = typeof query.region === "string" && /^[A-Z]{2}$/.test(query.region) ? query.region : account?.preferences.region ?? "IN";
  const region = detail?.["watch/providers"]?.results[selectedRegion];
  const certification = kind === "movie"
    ? detail?.release_dates?.results.find(item => item.iso_3166_1 === selectedRegion)?.release_dates.find(item => item.certification)?.certification
    : detail?.content_ratings?.results.find(item => item.iso_3166_1 === selectedRegion)?.rating;
  const regionalDates = kind === "movie" ? detail?.release_dates?.results.find(item => item.iso_3166_1 === selectedRegion)?.release_dates
    .filter(item => item.release_date).slice(0, 6) ?? [] : [];
  const releaseTypes = ["", "Premiere", "Limited theatrical", "Theatrical", "Digital", "Physical", "TV"];
  const note = Object.hasOwn(titleNotes, titleKey(title)) ? titleNotes[titleKey(title)] : undefined;
  const trailers = detail?.videos?.results.filter(video => video.site === "YouTube" && /^[\w-]{11}$/.test(video.key) && video.type === "Trailer")
    .sort((a, b) => Number(Boolean(b.official)) - Number(Boolean(a.official))) ?? [];
  const trailerKey = trailers[0]?.key ?? note?.trailer;
  const related = [...new Map([...detail?.recommendations?.results ?? [], ...detail?.similar?.results ?? []]
    .filter(item => !item.adult && item.id !== id).map(item => [item.id, normalize(item, kind)])).values()].slice(0, 12);
  const cast = detail?.credits?.cast.slice(0, 12) ?? [];
  const crew = [...new Map(detail?.credits?.crew.filter(person => ["Director", "Writer", "Screenplay", "Original Music Composer", "Director of Photography", "Executive Producer", "Creator"].includes(person.job ?? "")).map(person => [`${person.id}/${person.job}`, person]) ?? []).values()].slice(0, 14);
  const route = titlePath(kind, id);
  const curatedSeason = !detail && kind === "tv" ? editorialSeason(id, 1) : null;
  const seasons = detail?.seasons ?? (curatedSeason ? [{ id: 1, season_number: 1, name: curatedSeason.name, poster_path: title.poster, episode_count: curatedSeason.episodes.length }] : []);
  return <>
    <header className="detail-banner">
      <Art className="hero-art" path={title.backdrop} alt="" wide priority sizes="100vw"/><div className="hero-shadow"/>
      <div className="shell detail-layout">
        <Art className="poster" path={title.poster} alt={`Poster for ${title.name}`} sizes="220px"/>
        <div className="detail-copy"><p className="kicker"><span/>{kind === "movie" ? "Movie" : "Series"}</p><h1>{title.name}</h1>
          <p className="hero-meta">{[yearOf(title.date), title.runtime ? `${title.runtime} min${kind === "tv" ? " per episode" : ""}` : "", certification, title.votes ? `TMDB ${title.rating.toFixed(1)} / 10` : "",
            ...title.genres.slice(0, 3).map(id => genres[id])].filter(Boolean).map((text, index) => <span key={index}>{text}</span>)}</p>
          {title.overview && <p className="hero-overview">{title.overview}</p>}
          <div className="buttons">{trailerKey && <a className="button primary" target="_blank" rel="noopener noreferrer" href={`https://www.youtube.com/watch?v=${trailerKey}`}><Play size={16}/> Watch trailer <ArrowUpRight size={16}/></a>}
            <Link href="#title-actions" className="button over-art">Your library</Link>{kind === "tv" && seasons.length ? <Link href="#seasons" className="button over-art">Seasons</Link> : null}</div>
        </div>
      </div>
    </header>
    <div className="shell page-space stack-wide">
      {!detail && <p className="notice" role="status">Live details are unavailable. This overview is from the editorial programme.</p>}
      <div className="details-content">
        <div className="stack">
          <section className="panel stack"><h2>About this {kind === "movie" ? "film" : "series"}</h2>
            <p className="muted">Original language: {languageName(title.language)}{title.countries.length ? ` · ${title.countries.map(code => countries[code] ?? code).join(", ")}` : ""}</p>
            {detail?.original_title && detail.original_title !== title.name && <p>Original title: {detail.original_title}</p>}
            {detail?.original_name && detail.original_name !== title.name && <p>Original title: {detail.original_name}</p>}
            {detail?.status && <p>Release status: {detail.status}</p>}
            {detail?.number_of_seasons !== undefined && <p>{detail.number_of_seasons} seasons · {detail.number_of_episodes ?? "Unknown number of"} episodes</p>}
            {regionalDates.length > 0 && <details><summary>Release dates in {countries[selectedRegion] ?? selectedRegion}</summary><ul className="row-list">
              {regionalDates.map((release, index) => <li key={index}>{release.release_date.slice(0, 10)} · {releaseTypes[release.type] || "Release"}{release.certification ? ` · ${release.certification}` : ""}</li>)}
            </ul></details>}
            {detail?.belongs_to_collection && <Link className="text-link" href={`/tmdb-collection/${detail.belongs_to_collection.id}`}>{detail.belongs_to_collection.name} <ArrowUpRight size={15}/></Link>}
          </section>
          {note && <section className="panel stack"><h2>Before you watch</h2><p>{note.before}</p>
            {note.prerequisite && <Link className="text-link" href={titlePath("movie", note.prerequisite)}>Explore the preceding film</Link>}
            {note.after && <details><summary>After you watch · contains spoilers</summary><p>{note.after}</p>
              {note.spoilerSource && <a className="text-link" href={note.spoilerSource} target="_blank" rel="noreferrer">Read the ending analysis <ArrowUpRight size={15}/></a>}
            </details>}
            <a className="text-link" href={note.source} target="_blank" rel="noreferrer">Studio film guide <ArrowUpRight size={15}/></a>
          </section>}
          {kind === "tv" && seasons.length > 0 && <section className="panel stack" id="seasons"><h2>Seasons and episodes</h2><div className="season-grid">
            {seasons.map(season => <Link className="season-link" key={season.id} href={`${route}/season/${season.season_number}`}>
              <Art className="poster" path={season.poster_path} alt="" sizes="45px"/><span>{season.name}<small>{season.episode_count} episodes</small></span>
            </Link>)}
          </div></section>}
          {(cast.length > 0 || crew.length > 0) && <section className="panel stack"><h2>Cast and crew</h2>
            {cast.length > 0 && <ul className="credit-list">{cast.map((person, index) => <li key={`${person.id}-${index}`}>
              <Link href={`/person/${person.id}`}><Art path={person.profile_path} alt="" sizes="112px"/><strong>{person.name}</strong><small>{person.character}</small></Link></li>)}</ul>}
            {crew.length > 0 && <details><summary>Production credits</summary><ul className="row-list">{crew.map(person => <li key={`${person.id}-${person.job}`}>
              <Link className="body-link" href={`/person/${person.id}`}>{person.name}</Link> <span className="muted">· {person.job}</span></li>)}</ul></details>}
          </section>}
          {Boolean(detail?.images?.backdrops.length) && <section className="panel stack"><h2>Film stills and artwork</h2><div className="season-grid">
            {detail?.images?.backdrops.slice(0, 6).map(image => <a href={imagePath(image.file_path, "original")} key={image.file_path} target="_blank" rel="noreferrer" aria-label="Open full size backdrop">
              <Art path={image.file_path} alt="" className="aspect-video" sizes="240px" wide/></a>)}
          </div></section>}
        </div>
        <aside className="stack">
          <section className="panel stack" aria-labelledby="where-to-watch"><h2 id="where-to-watch">Where to watch</h2>
            <form action={`${route}#where-to-watch`} className="form-actions">
              <label className="field">Streaming region<select name="region" defaultValue={selectedRegion}>
                {!countries[selectedRegion] && <option value={selectedRegion}>{selectedRegion}</option>}
                {Object.entries(countries).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select></label><button className="button secondary" type="submit">Change</button>
            </form>
            {region ? <>
              {groups.map(([key, label]) => region[key]?.length ? <div key={key} className="stack"><h3>{label}</h3><ul className="provider-list">
                {region[key]?.map(provider => <li key={provider.provider_id}><Art path={provider.logo_path} alt="" sizes="26px"/>{provider.provider_name}</li>)}
              </ul></div> : null)}
              <a className="text-link" href={availabilityLink(region.link, kind, id, selectedRegion)} target="_blank" rel="noreferrer">See regional watch options <ArrowUpRight size={15}/></a>
            </> : <p className="muted">{detail ? "TMDB has no current provider listings for this region." : "Live provider information is unavailable."}</p>}
            <p className="muted"><small>Provider data from <a className="body-link" href="https://www.justwatch.com/" rel="noreferrer">JustWatch</a> via TMDB. Audio and dubbed editions vary by provider and title.</small></p>
          </section>
          <TitleActions title={title} status={typeof query.status === "string" ? query.status : undefined}/>
        </aside>
      </div>
      {related.length > 0 && <Section title="More like this"><div className="poster-grid">{related.map(item => <Card key={titleKey(item)} title={item}/>)}</div></Section>}
    </div>
  </>;
}
