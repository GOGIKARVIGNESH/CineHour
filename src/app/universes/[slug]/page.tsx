import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "@/components/cards";
import { changeTitle } from "@/lib/actions";
import { titlePath } from "@/lib/catalogue";
import { library } from "@/lib/library";
import type { Query } from "@/lib/recommend";
import { getUniverse } from "@/lib/universes";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) {
  const universe = getUniverse((await params).slug);
  return { title: universe?.name ?? "Universe not found", description: universe?.summary };
}
export default async function UniversePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const universe = getUniverse(slug);
  if (!universe) notFound();
  const [query, account] = await Promise.all([searchParams, library()]);
  const byStory = query.order === "story" && universe.chronological;
  const essentials = query.scope === "essential";
  const path = `/universes/${slug}`;
  const link = (story: boolean, essentials: boolean) => `${path}?${new URLSearchParams({ order: story ? "story" : "release", scope: essentials ? "essential" : "all" })}`;
  const entries = [...universe.entries].filter(entry => !essentials || entry.essential).sort((a, b) =>
    byStory ? byStory.indexOf(a.id) - byStory.indexOf(b.id) : a.compactDate.localeCompare(b.compactDate));
  const watched = new Set(account?.records.filter(item => item.kind === "movie" && item.watched_at).map(item => item.tmdb_id) ?? []);
  const progress = entries.filter(entry => watched.has(entry.id)).length;
  return <div className="shell page-space stack-wide">
    <Link className="text-link" href="/universes">All cinematic universes</Link>
    <PageIntro eyebrow={universe.range} title={universe.name}>{universe.summary}</PageIntro>
    <div className="details-content">
      <section className="panel stack">
        <h2>Watch order</h2>
        <nav className="tabs" aria-label="Timeline order">
          <Link href={link(false, essentials)} aria-current={!byStory ? "page" : undefined}>Release order</Link>
          {universe.chronological && <Link href={link(true, essentials)} aria-current={byStory ? "page" : undefined}>Story order</Link>}
        </nav>
        <nav className="tabs" aria-label="Franchise scope">
          <Link href={link(Boolean(byStory), false)} aria-current={!essentials ? "page" : undefined}>All films</Link>
          <Link href={link(Boolean(byStory), true)} aria-current={essentials ? "page" : undefined}>Essentials</Link>
        </nav>
        {account?.unavailable ? <p className="notice">Library progress is temporarily unavailable.</p> :
          account ? <div className="muted">{progress} of {entries.length} films watched<progress className="progress" aria-label="Franchise progress" max={entries.length} value={progress}/></div> :
            <Link className="text-link" href={`/login?next=${encodeURIComponent(path)}`}>Sign in to track this timeline</Link>}
        {query.status === "save-error" && <p className="notice" role="alert">Progress couldn’t be saved.</p>}
        <ol className="timeline">{entries.map((entry, index) => <li className="compact-row" key={entry.id}>
          <Link className="row-main" href={titlePath("movie", entry.id)}><span className="timeline-number">{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{entry.name}</h3><small className="muted">{entry.year} · {entry.essential ? "Essential" : "Optional"}</small></div>
          </Link>
          {account && !account.unavailable && <form action={changeTitle}>{Object.entries({
            kind: "movie", id: entry.id, operation: "watched", returnTo: link(Boolean(byStory), essentials),
          }).map(([name, value]) => <input key={name} type="hidden" name={name} value={value}/>)}
            <button className="button secondary" type="submit" name="value" value={String(!watched.has(entry.id))} aria-pressed={watched.has(entry.id)}><Check size={16}/>{watched.has(entry.id) ? "Watched" : "Mark watched"}</button>
          </form>}
        </li>)}</ol>
      </section>
      <aside className="panel stack"><h2>Before you watch</h2>
        <p>{universe.viewing ?? "Start with the first release in this selection."}</p>
        <p className="muted">{universe.chronological ? "Story order follows the official viewing guide for these titles." : "The timeline uses original release order. A verified story chronology is unavailable for this selection."}</p>
        {universe.connections && <details><summary>Characters and connections</summary><ul className="row-list">{universe.connections.map(connection => <li key={connection}>{connection}</li>)}</ul></details>}
        {universe.source && <a className="text-link" href={universe.source} target="_blank" rel="noreferrer">Franchise guide <ArrowUpRight size={16}/></a>}
      </aside>
    </div>
  </div>;
}
