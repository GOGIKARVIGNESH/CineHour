import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, UsersRound } from "lucide-react";
import { Art } from "@/components/art";
import { Card, Empty, PageIntro, Section } from "@/components/cards";
import { validId } from "@/components/details";
import { followPerson } from "@/lib/actions";
import { titleKey, type Kind } from "@/lib/catalogue";
import { editorialPerson } from "@/lib/editorial-people";
import { library } from "@/lib/library";
import type { Query } from "@/lib/recommend";
import { CatalogueError, mapBatches, normalize, tmdb } from "@/lib/tmdb";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) {
  const id = validId((await params).id);
  const person = id ? editorialPerson(id) ?? await tmdb.person(id).catch(() => null) : null;
  return { title: person?.name ?? "Cinema personality", description: person?.biography?.slice(0, 150) };
}

export default async function Person({ params, searchParams }: Props) {
  const id = validId((await params).id);
  if (!id) notFound();
  const [live, account, query] = await Promise.all([
    tmdb.person(id).catch((error: unknown) => {
      if (error instanceof CatalogueError && error.reason === "not-found") notFound();
      return null;
    }),
    library(), searchParams,
  ]);
  const curated = live ? undefined : editorialPerson(id);
  const person = live ?? curated;
  const path = `/person/${id}`;
  if (!person) return <div className="shell page-space"><Empty title="This profile couldn’t load" href={path} action="Try again">The live TMDB people catalogue is unavailable.</Empty></div>;
  const roles = new Map<string, string[]>();
  const entries = [...person.combined_credits?.cast ?? [], ...person.combined_credits?.crew ?? []]
    .filter(entry => (entry.media_type === "movie" || entry.media_type === "tv") && !entry.adult);
  const titles = [...new Map(entries.map(entry => {
    const title = normalize(entry, entry.media_type as Kind);
    const key = titleKey(title);
    const role = "character" in entry ? String(entry.character || "Cast") : "job" in entry ? String(entry.job || "Crew") : "Cast or crew";
    roles.set(key, [...new Set([...(roles.get(key) ?? []), role])]);
    return [key, title];
  })).values()];
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = titles.filter(title => title.date > today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  const known = titles.filter(title => (title.date && title.date <= today) || !title.date).sort((a, b) => b.votes - a.votes).slice(0, 6);
  const availableRoles = [...new Set(titles.flatMap(title =>
    roles.get(titleKey(title))?.map(role => role === "Cast" || person.combined_credits?.cast.some(entry => entry.id === title.id && entry.media_type === title.kind && entry.character === role) ? "Cast" : role) ?? []))].sort();
  const role = typeof query.role === "string" && availableRoles.includes(query.role) ? query.role : undefined;
  const hasCastRole = (title: typeof titles[number]) => person.combined_credits?.cast.some(entry => entry.id === title.id && entry.media_type === title.kind);
  const sorted = titles.filter(title => !role || (role === "Cast" ? hasCastRole(title) : roles.get(titleKey(title))?.includes(role))).sort((a, b) => b.date.localeCompare(a.date));
  const page = /^d+$/.test(String(query.page)) ? Math.max(1, Math.min(100, Number(query.page))) : 1;
  const collaborators = new Map<number, { name: string; count: number }>();
  if (query.connections === "1") {
    const details = await mapBatches(known.slice(0, 4), 4, title => tmdb.details(title.kind, title.id));
    details.forEach(result => {
      if (result.status !== "fulfilled") return;
      const credits = new Map([...result.value.credits?.cast.slice(0, 12) ?? [], ...result.value.credits?.crew.filter(credit => ["Director", "Writer", "Screenplay", "Original Music Composer", "Director of Photography"].includes(credit.job ?? "")) ?? []].map(credit => [credit.id, credit]));
      credits.forEach(credit => {
        if (credit.id === id) return;
        collaborators.set(credit.id, { name: credit.name, count: (collaborators.get(credit.id)?.count ?? 0) + 1 });
      });
    });
  }
  return <div className="shell page-space stack-wide">
    <div className="detail-layout personality-header">
      <Art path={person.profile_path} alt={person.name} className="poster" sizes="220px"/>
      <div className="stack"><PageIntro title={person.name} eyebrow={person.known_for_department ?? "Person"}>{person.place_of_birth ?? ""}</PageIntro>
        {person.birthday && <p className="muted">Born {person.birthday}{person.deathday ? ` · Died ${person.deathday}` : ""}</p>}
        {account ? <form action={followPerson}><input type="hidden" name="id" value={id}/>
          <button className="button primary" type="submit" name="value" value={String(!account.people.includes(id))} aria-pressed={account.people.includes(id)}><Star size={16}/>{account.people.includes(id) ? "Following" : "Follow person"}</button>
        </form> : <Link href={`/login?next=${encodeURIComponent(path)}`} className="button secondary">Sign in to follow</Link>}
        {query.status === "save-error" && <p className="notice" role="alert">This follow could not be saved.</p>}
      </div>
    </div>
    {curated && <p className="notice">Showing a CineHour editorial profile and selected credits. <a href={curated.source}>Festival de Cannes</a></p>}
    {person.biography && <div className="detail-section prose"><h2>Biography</h2>{person.biography.split(/\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}
    {!curated && known.length > 0 && <Section title="Known work"><div className="poster-grid">{known.map(title => <Card key={titleKey(title)} title={title}/>)}</div></Section>}
    {upcoming.length > 0 && <Section title="Upcoming projects"><div className="poster-grid">{upcoming.map(title => <Card key={titleKey(title)} title={title} reasons={[title.date]}/>)}</div></Section>}
    {live && <section id="connections" className="detail-section stack"><h2>Collaborations</h2>
      {query.connections !== "1" ? <Link className="button secondary" href={path + "?connections=1#connections"}><UsersRound size={16}/> Find recurring collaborators</Link> :
        <><p className="muted">Shared cast and crew across up to four of this person’s best-known titles.</p>
          <ul className="row-list">{[...collaborators.entries()].filter(([, entry]) => entry.count > 1).sort((a, b) => b[1].count - a[1].count).slice(0, 12).map(([personId, person]) =>
            <li key={personId}><Link className="body-link" href={`/person/${personId}`}>{person.name}</Link> · {person.count} shared titles</li>)}</ul>
          {![...collaborators.values()].some(entry => entry.count > 1) && <p className="muted">No recurring credits were found in this sample.</p>}</>}
    </section>}
    {titles.length > 0 && <Section title={curated ? "Selected credits" : "Filmography"}>
      {availableRoles.length > 1 && <nav className="tabs filmography-roles" aria-label="Filmography roles">
        <Link href={path} aria-current={!role ? "page" : undefined}>All roles</Link>
        {availableRoles.map(value => <Link key={value} href={`${path}?${new URLSearchParams({ role: value })}`} aria-current={role === value ? "page" : undefined}>{value}</Link>)}
      </nav>}
      <div className="poster-grid">{sorted.slice((page - 1) * 24, page * 24).map(title =>
      <Card key={titleKey(title)} title={title} reasons={(roles.get(titleKey(title)) ?? []).slice(0, 2)}/>)}</div>
      <div className="form-actions">{page > 1 && <Link className="button secondary" href={`${path}?${new URLSearchParams({ page: String(page - 1), ...(role && { role }) })}`}>Previous credits</Link>}
        {sorted.length > page * 24 && <Link className="button secondary" href={`${path}?${new URLSearchParams({ page: String(page + 1), ...(role && { role }) })}`}>More credits</Link>}</div></Section>}
  </div>;
}
