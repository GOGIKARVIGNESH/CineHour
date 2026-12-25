import Link from "next/link";
import { RankForm } from "@/components/account";
import { Card, Empty, PageIntro } from "@/components/cards";
import { titleKey } from "@/lib/catalogue";
import { hydrate, library } from "@/lib/library";

export const metadata = { title: "My Cinema Universe", robots: { index: false, follow: false } };
export default async function ProfilePage() {
  const account = await library();
  if (!account) return <div className="shell page-space stack-wide">
    <PageIntro title="My Cinema Universe">Keep your favourite films, recent viewings, and the people whose work you follow in one place.</PageIntro>
    <div className="profile-entry stack"><h2>Start with your favourites</h2>
      <p>Rank five movies and five series. CineHour uses your choices to find titles you might enjoy next.</p><div className="buttons">
      <Link className="button primary" href="/login">Sign in</Link><Link className="button secondary" href="/register">Create account</Link>
    </div></div>
  </div>;
  if (account.unavailable) return <div className="shell page-space stack">
    <PageIntro title="My Cinema Universe"/><Empty title="The account database is unavailable" href="/profile" action="Try again">Your session is active. CineHour couldn’t load your profile just now.</Empty>
    <Link href="/settings" className="text-link">Account settings</Link>
  </div>;
  const records = account.records.filter(item => item.favorite || item.saved).slice(0, 40);
  const { ranked_movies, ranked_series } = account.preferences;
  const catalogue = await hydrate([
    ...ranked_movies.map(tmdb_id => ({ kind: "movie" as const, tmdb_id })),
    ...ranked_series.map(tmdb_id => ({ kind: "tv" as const, tmdb_id })), ...records,
  ]);
  const shelves = [{
    kind: "movie" as const, label: "Top five movies", ranks: ranked_movies,
  }, { kind: "tv" as const, label: "Top five series", ranks: ranked_series }];
  return <div className="shell page-space stack-wide">
    <PageIntro eyebrow="My Cinema Universe" title={account.profile.display_name}>{account.profile.bio || "Your favourites, preferences and viewing activity."}</PageIntro>
    <nav className="tabs" aria-label="Account sections">
      <Link href="/settings">Edit profile and taste</Link>
      <Link href="/library">Library</Link>
      <Link href="/library/stats">Movie DNA and Wrapped</Link>
      <Link href="/library/people">Followed people</Link>
      <Link href="/notifications">Alerts</Link>
      {account.profile.is_public && <Link href={`/u/${account.profile.id}`}>Public profile</Link>}
    </nav>
    <div className="profile-ranks">
      {shelves.map(({ kind, label, ranks }) => <div key={kind} className="stack">
        {ranks.length > 0 && <section className="profile-shelf stack"><h2>{label}</h2><ol className="poster-grid">
          {ranks.map((id, index) => {
            const title = catalogue.get(`${kind}:${id}`);
            return title && <li key={titleKey(title)}><span className="rank-position">{index + 1}</span><Card title={title}/></li>;
          })}
        </ol></section>}
        <RankForm kind={kind} ranks={ranks} titles={[...catalogue.values()].filter(title => title.kind === kind)}/>
      </div>)}
    </div>
  </div>;
}
