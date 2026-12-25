import Link from "next/link";
import { Bell, Check, Heart } from "lucide-react";
import { changeDiary, changeTitle, collectionItem } from "@/lib/actions";
import { titlePath, type Title } from "@/lib/catalogue";
import { library, type Collection } from "@/lib/library";
import { feedbackChoices } from "@/lib/recommend";
import { viewer } from "@/lib/supabase";
import { GuestSave } from "./guest";
import { WatchlistButton } from "./watchlist-button";

export async function TitleActions({ title, status, returnTo, guestShortcut = false }: { title: Title; status?: string; returnTo?: string; guestShortcut?: boolean }) {
  const user = await viewer();
  const path = returnTo ?? titlePath(title.kind, title.id);
  if (!user) return <div id="title-actions" className="panel stack">
    <h2>Your library</h2>{!guestShortcut && <GuestSave kind={title.kind} id={title.id} name={title.name}/>}
    <p className="muted">Guest watchlists stay on this device. <Link className="body-link" href={`/login?next=${encodeURIComponent(path)}`}>Sign in</Link> for favourites, episode progress, ratings and collections.</p>
  </div>;
  const account = await library();
  if (account?.unavailable) return <div className="panel" id="title-actions"><p className="notice" role="status">Your account is signed in, but the library database is unavailable.</p></div>;
  const current = account?.records.find(record => record.kind === title.kind && record.tmdb_id === title.id);
  const { data } = await user.db.from("cinema_collections").select("id,user_id,name,description,is_public").eq("user_id", user.id).order("name").limit(100);
  const collections = (data ?? []) as Collection[];
  const fields = <><input type="hidden" name="kind" value={title.kind}/><input type="hidden" name="id" value={title.id}/><input type="hidden" name="returnTo" value={path + "#title-actions"}/></>;
  const upcoming = title.date && title.date >= new Date().toISOString().slice(0, 10);
  const toggles = [
    { key: "favorite", label: "Favourite", active: current?.favorite, Icon: Heart },
    { key: "watched", label: "Watched", active: Boolean(current?.watched_at), Icon: Check },
    ...(upcoming || current?.followed_release ? [{ key: "followed_release", label: "Follow release", active: current?.followed_release, Icon: Bell }] : []),
  ];
  return <div id="title-actions" className="panel stack">
    <h2>Your library</h2>
    {status && <p className="notice" role="alert">The change couldn’t be saved. Try again.</p>}
    <div className="buttons"><WatchlistButton id={title.id} kind={title.kind} saved={Boolean(current?.saved)}/>{toggles.map(({ key, label, active, Icon }) => <form action={changeTitle} key={key}>
      {fields}<input type="hidden" name="operation" value={key}/><button className="button secondary" type="submit" name="value" value={String(!active)} aria-pressed={Boolean(active)}><Icon size={16}/>{label}</button>
    </form>)}</div>
    <details className="filter-sheet">
      <summary>Rating and private review</summary>
      <form action={changeTitle} className="stack">{fields}<input type="hidden" name="operation" value="review"/>
        <label className="field">Your rating<select name="rating" defaultValue={current?.rating ?? ""}><option value="">Unrated</option>
          {Array.from({ length: 10 }, (_, index) => index + 1).map(value => <option key={value} value={value}>{value} / 10</option>)}</select></label>
        <label className="field">Private review<textarea name="review" rows={3} maxLength={2000} defaultValue={current?.review}/></label>
        <button type="submit" className="button primary">Save review</button>
      </form>
    </details>
    <details className="filter-sheet">
      <summary>Log a viewing</summary>
      <form action={changeDiary} className="stack">{fields}
        <label className="field">Viewing date<input name="viewed_on" type="date" required max={new Date().toISOString().slice(0, 10)} defaultValue={new Date().toISOString().slice(0, 10)} min="1870-01-01"/></label>
        <label className="field">Diary notes<textarea name="notes" rows={2} maxLength={1000}/></label>
        <button type="submit" className="button primary">Save diary entry</button>
      </form>
    </details>
    <details className="filter-sheet"><summary>Recommendation feedback</summary>
      <form action={changeTitle} className="stack">{fields}<input type="hidden" name="operation" value="feedback"/>
        <label className="field">Your feedback<select name="value" defaultValue={current?.feedback ?? "clear"}>
          <option value="clear">No feedback</option>{Object.entries(feedbackChoices).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select></label><button type="submit" className="button secondary">Save feedback</button>
      </form>
    </details>
    {collections.length > 0 ? <form action={collectionItem} className="stack">{fields}
      <label className="field">Add to a collection<select name="collection" required defaultValue=""><option value="" disabled>Choose a collection</option>
        {collections.map(collection => <option key={collection.id} value={collection.id}>{collection.name}</option>)}</select></label>
      <button className="button secondary" type="submit">Add title</button>
    </form> : <Link className="text-link" href="/library/collections">Create a collection</Link>}
  </div>;
}
