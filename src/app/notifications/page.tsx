import Link from "next/link";
import { Bell } from "lucide-react";
import { Empty, PageIntro } from "@/components/cards";
import { ActionForm } from "@/components/forms";
import { dismissNotice, refreshNotices } from "@/lib/actions";
import { countries, titlePath, type Kind } from "@/lib/catalogue";
import { hydrate } from "@/lib/library";
import type { Query } from "@/lib/recommend";
import { requireViewer } from "@/lib/supabase";

export const metadata = { title: "Release alerts", robots: { index: false, follow: false } };
type Notice = { kind: Kind; tmdb_id: number; event: string; event_date: string; region: string; seen_at: string | null };

export default async function Notifications({ searchParams }: { searchParams: Promise<Query> }) {
  const { db, id } = await requireViewer("/notifications");
  const [query, result] = await Promise.all([
    searchParams,
    db.from("cinema_notifications").select("kind,tmdb_id,event,event_date,region,seen_at").eq("user_id", id).is("seen_at", null).order("event_date", { ascending: false }).limit(100),
  ]);
  const notices = (result.data ?? []) as Notice[];
  const titles = await hydrate(notices);
  return <div className="shell page-space stack-wide">
    <PageIntro title="Release alerts">Check the latest release and streaming listings for titles you follow.</PageIntro>
    <div className="buttons"><ActionForm action={refreshNotices}><button className="button primary" type="submit"><Bell size={16}/> Check for updates</button></ActionForm>
      <Link className="text-link" href="/settings">Alert preferences</Link><Link className="text-link" href="/library/radar">Followed titles</Link></div>
    {query.status && <p className="notice" role="alert">This alert could not be dismissed.</p>}
    {result.error ? <Empty title="The inbox is unavailable"/> : notices.length ? <div className="panel"><ul className="row-list">{notices.map(notice => <li className="compact-row" key={`${notice.kind}-${notice.tmdb_id}-${notice.event}-${notice.event_date}-${notice.region}`}>
      <div><Link className="text-link" href={titlePath(notice.kind, notice.tmdb_id)}>{titles.get(`${notice.kind}:${notice.tmdb_id}`)?.name}</Link>
        <p className="muted">{notice.event === "release" ? `TMDB release date: ${notice.event_date}` : `Streaming listed in ${countries[notice.region] ?? notice.region}`}</p></div>
      <form action={dismissNotice}>
        {Object.entries({ kind: notice.kind, id: notice.tmdb_id, event: notice.event, date: notice.event_date, region: notice.region }).map(([name, value]) => <input key={name} type="hidden" name={name} value={value}/>)}
        <button className="button secondary" type="submit">Mark as read</button>
      </form>
    </li>)}</ul></div> : <Empty title="No unread alerts">Follow an upcoming title and check for updates to see new alerts here.</Empty>}
  </div>;
}
