import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Fragment, Suspense } from "react";
import { Art } from "@/components/art";
import { PageIntro } from "@/components/cards";
import { changeTitle } from "@/lib/actions";
import { titleKey, titlePath } from "@/lib/catalogue";
import { library } from "@/lib/library";
import type { Query } from "@/lib/recommend";
import { getUniverse, universePhase, type UniverseEntry } from "@/lib/universes";
import { tmdb } from "@/lib/tmdb";
import { timelineArt, universeArt } from "@/lib/universe-art";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Query> };
export async function generateMetadata({ params }: Props) {
  const universe = getUniverse((await params).slug);
  return { title: universe?.name ?? "Universe not found", description: universe?.summary };
}

async function TimelinePoster({ entry, cover }: { entry: UniverseEntry; cover?: string }) {
  const path = cover ?? timelineArt[titleKey(entry)]?.poster ?? (await tmdb.title(entry.kind, entry.id).catch(() => null))?.poster;
  return path ? <Art className="timeline-art" path={path} alt="" sizes="46px"/> : <span className="timeline-art-gap" aria-hidden="true"/>;
}

export default async function UniversePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const universe = getUniverse(slug);
  if (!universe) notFound();
  const [query, account] = await Promise.all([searchParams, library()]);
  const byStory = query.order === "story" && universe.chronological;
  const scope = query.scope === "essential" || query.scope === "optional" ? query.scope : "all";
  const path = `/universes/${slug}`;
  const link = (story: boolean, filter: "essential" | "optional" | "all") => `${path}?${new URLSearchParams({ order: story ? "story" : "release", scope: filter })}`;
  const entries = [...universe.entries].filter(entry => scope === "all" || entry.essential === (scope === "essential")).sort((a, b) =>
    byStory ? byStory.indexOf(a.id) - byStory.indexOf(b.id) : a.compactDate.localeCompare(b.compactDate));
  const watched = new Set(account?.records.filter(item => item.watched_at).map(item => titleKey({ kind: item.kind, id: item.tmdb_id })) ?? []);
  const progress = entries.filter(entry => watched.has(titleKey(entry))).length;
  const art = universeArt[slug];
  return <div className="shell page-space stack-wide">
    <Link className="text-link" href="/universes">All cinematic universes</Link>
    <div className="universe-banner">
      <Art path={art?.backdrop} alt="" wide priority sizes="(max-width: 820px) 95vw, 85vw"/>
      <PageIntro eyebrow={universe.range} title={universe.name}>{universe.summary}</PageIntro>
    </div>
    <div className="details-content">
      <section className="universe-timeline stack">
        <h2>Watch order</h2>
        <nav className="tabs" aria-label="Timeline order">
          <Link href={link(false, scope)} scroll={false} aria-current={!byStory ? "page" : undefined}>Release order</Link>
          {universe.chronological && <Link href={link(true, scope)} scroll={false} aria-current={byStory ? "page" : undefined}>Story order</Link>}
        </nav>
        <nav className="tabs" aria-label="Franchise scope">
          {(["all", "essential", "optional"] as const).map(value => <Link key={value} href={link(Boolean(byStory), value)} scroll={false} aria-current={scope === value ? "page" : undefined}>
            {{ all: "All titles", essential: "Essentials", optional: "Optional" }[value]}
          </Link>)}
        </nav>
        {account?.unavailable ? <p className="notice">Library progress is temporarily unavailable.</p> :
          account ? <div className="muted">{progress} of {entries.length} titles watched<progress className="progress" aria-label="Franchise progress" max={Math.max(entries.length, 1)} value={progress}/></div> :
            <Link className="text-link" href={`/login?next=${encodeURIComponent(path)}`}>Sign in to track this timeline</Link>}
        {query.status === "save-error" && <p className="notice" role="alert">Progress couldn’t be saved.</p>}
        {!entries.length && <p className="muted">This selection has no optional titles.</p>}
        <ol className="timeline">{entries.map((entry, index) => {
          const phase = universePhase(slug, entry);
          const position = watched.has(titleKey(entry));
          const anchor = `entry-${entry.kind}-${entry.id}`;
          const from = `${link(Boolean(byStory), scope)}#${anchor}`;
          const entryLink = `${titlePath(entry.kind, entry.id)}?${new URLSearchParams({ from })}`;
          return <Fragment key={titleKey(entry)}>
          {phase && (!index || universePhase(slug, entries[index - 1]) !== phase) && <li className="timeline-period" aria-label={phase}>{phase}</li>}
          <li className="compact-row" id={anchor}>
          <Link className="row-main" href={entryLink}><span className="timeline-number">{String(index + 1).padStart(2, "0")}</span>
            <Suspense fallback={<div className="timeline-art skeleton"/>}><TimelinePoster entry={entry} cover={art?.title === entry.id && entry.kind === "movie" ? art.poster : undefined}/></Suspense>
            <div><h3>{entry.name}</h3><small className="muted">{entry.year} · {entry.kind === "movie" ? "Film" : "Series"} · {entry.essential ? "Essential" : "Optional"}</small></div>
          </Link>
          {account && !account.unavailable && <form action={changeTitle}>{Object.entries({
            kind: entry.kind, id: entry.id, operation: "watched", returnTo: link(Boolean(byStory), scope),
          }).map(([name, value]) => <input key={name} type="hidden" name={name} value={value}/>)}
            <button className="button secondary" type="submit" name="value" value={String(!position)} aria-pressed={position}><Check size={16}/>{position ? "Watched" : "Mark watched"}</button>
          </form>}
        </li></Fragment>;})}</ol>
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
