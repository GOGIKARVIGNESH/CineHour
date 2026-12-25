import { Suspense } from "react";
import Link from "next/link";
import { Card, Section } from "@/components/cards";
import { Hero } from "@/components/hero";
import { MoodPreview } from "@/components/moods";
import { discoveryLinks, ShelfLinks } from "@/components/shelves";
import { titleKey } from "@/lib/catalogue";
import { recommendations } from "@/lib/discovery";
import { editorial, spotlight } from "@/lib/editorial";
import { hydrate, library, tasteForViewer } from "@/lib/library";
import { tmdb } from "@/lib/tmdb";

async function Trending() {
  const live = await tmdb.trending("all").catch(() => null);
  const candidates = live?.titles.filter(title => title.poster) ?? editorial.slice(2);
  const titles = candidates.length ? candidates.slice(0, 6) : editorial.slice(2, 8);
  return <Section title={live?.titles.length ? "Trending this week" : "The CineHour programme"}
    subtitle={live?.titles.length ? "What film and TV audiences are exploring now." : "An editor’s selection of films from around the world."}
    href={live?.titles.length ? "/movies?mode=trending" : "/movies"}>
    <div className="poster-grid">{titles.map(title => <Card key={titleKey(title)} title={title}/>)}</div>
  </Section>;
}

async function Personal() {
  const account = await library();
  if (!account || account.unavailable) return null;
  const saved = account.records.filter(item => item.saved || item.watched_at).slice(0, 6);
  const taste = await tasteForViewer();
  const personal = Boolean(taste.languages?.length || taste.genres?.length || taste.favorites?.length || taste.people?.length || taste.countries?.length || taste.eras?.length || taste.providers?.length);
  if (!saved.length && !personal) return null;
  const [picks, recent] = await Promise.all([
    personal ? recommendations({ unwatched: "1" }, taste).then(result => result.ranked.slice(0, 6)) : [],
    hydrate(saved),
  ]);
  return <>
    {picks.length > 0 && <Section title="For you" href="/discover"><div className="poster-grid">{picks.map(item => <Card key={titleKey(item.title)} title={item.title} reasons={item.reasons}/>)}</div></Section>}
    {recent.size > 0 && <Section title="Back to your library" href="/library"><div className="poster-grid">{[...recent.values()].map(title => <Card key={titleKey(title)} title={title}/>)}</div></Section>}
  </>;
}

export default async function Home() {
  const account = await library();
  const saved = account && !account.unavailable ? account.records.filter(item => item.saved).map(item => titleKey({ kind: item.kind, id: item.tmdb_id })) : undefined;
  return <>
    <div className="shell home-lead"><MoodPreview/><Hero titles={spotlight} saved={saved}/></div>
    <div className="shell home-content">
      <Suspense fallback={null}><Personal /></Suspense>
      <Suspense fallback={<Section title="From the catalogue"><div className="poster-grid" aria-busy="true">{editorial.slice(2, 8).map(title => <div key={title.id} className="skeleton poster"/>)}</div></Section>}><Trending /></Suspense>
      <Section title="Beyond the usual" href="/explore"><ShelfLinks items={discoveryLinks.slice(0, 3)}/></Section>
      <Section title="Explore by original language" href="/world"><div className="chips">
        {[["te", "Telugu"], ["ta", "Tamil"], ["ml", "Malayalam"], ["hi", "Hindi"], ["kn", "Kannada"], ["bn", "Bengali"], ["ko", "Korean"], ["ja", "Japanese"]].map(([code, name]) =>
          <Link className="chip" key={code} href={`/world?language=${code}`}>{name}</Link>)}
      </div></Section>
      <div className="home-index">
        <Link href="/time-machine"><strong>Cinema Time Machine</strong><span>Go back to a favourite decade.</span></Link>
        <Link href="/watch-together"><strong>Watch Together</strong><span>Find a film for the whole room.</span></Link>
        <Link href="/upcoming"><strong>Upcoming Radar</strong><span>See what’s coming to the screen.</span></Link>
      </div>
    </div>
  </>;
}
