import Link from "next/link";
import { Bell, Bookmark, Settings2, UserRound } from "lucide-react";
import { RankForm } from "@/components/account";
import { Card, Empty, PageIntro, Section } from "@/components/cards";
import { titleKey } from "@/lib/catalogue";
import { hydrate, library } from "@/lib/library";

export const metadata = { title: "Your profile", robots: { index: false, follow: false } };
export default async function ProfilePage() {
  const account = await library();
  if (!account) return <div className="shell page-space stack-wide">
    <PageIntro title="Your cinema profile">Keep a ranked list of favourites, track what you watch and get recommendations based on your taste.</PageIntro>
    <div className="panel stack narrow"><UserRound size={27}/><h2>Make CineHour yours</h2><div className="buttons">
      <Link className="button primary" href="/login">Sign in</Link><Link className="button secondary" href="/register">Create account</Link>
    </div></div>
  </div>;
  if (account.unavailable) return <div className="shell page-space stack">
    <PageIntro title="Your cinema profile"/><Empty title="The account database is unavailable">Your session is active. Try again once the Supabase migration has been applied.</Empty>
    <Link href="/settings" className="text-link">Account settings</Link>
  </div>;
  const records = account.records.filter(item => item.favorite || item.saved).slice(0, 40);
  const { ranked_movies, ranked_series } = account.preferences;
  const catalogue = await hydrate([
    ...ranked_movies.map(tmdb_id => ({ kind: "movie" as const, tmdb_id })),
    ...ranked_series.map(tmdb_id => ({ kind: "tv" as const, tmdb_id })), ...records,
  ]);
  const ranked = [...ranked_movies.map(id => catalogue.get(`movie:${id}`)), ...ranked_series.map(id => catalogue.get(`tv:${id}`))].filter(title => title !== undefined);
  return <div className="shell page-space stack-wide">
    <PageIntro eyebrow="Your cinema profile" title={account.profile.display_name}>{account.profile.bio || "Your favourites, preferences and viewing activity."}</PageIntro>
    <nav className="buttons" aria-label="Account sections">
      <Link className="button secondary" href="/settings"><Settings2 size={16}/> Settings</Link>
      <Link className="button secondary" href="/library"><Bookmark size={16}/> Library</Link>
      <Link className="button secondary" href="/notifications"><Bell size={16}/> Alerts</Link>
      <Link className="button secondary" href="/library/stats">Movie DNA and Wrapped</Link>
      <Link className="button secondary" href="/library/people">Followed people</Link>
      {account.profile.is_public && <Link className="button secondary" href={`/u/${account.profile.id}`}>Public profile</Link>}
    </nav>
    {ranked.length > 0 && <Section title="Your ranked favourites"><div className="poster-grid">{ranked.map(title => <Card key={titleKey(title)} title={title}/>)}</div></Section>}
    <div className="two-col">
      <RankForm kind="movie" ranks={ranked_movies} titles={[...catalogue.values()].filter(title => title.kind === "movie")}/>
      <RankForm kind="tv" ranks={ranked_series} titles={[...catalogue.values()].filter(title => title.kind === "tv")}/>
    </div>
  </div>;
}
