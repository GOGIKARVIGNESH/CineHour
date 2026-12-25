import { notFound } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import { Card, Empty, PageIntro, Pagination } from "@/components/cards";
import { ConfirmButton, ShareButton } from "@/components/forms";
import { CollectionForm } from "@/components/library";
import { collectionItem, removeCollection } from "@/lib/actions";
import { titleKey, type Kind } from "@/lib/catalogue";
import { hydrate, type Collection } from "@/lib/library";
import { readFilters, type Query } from "@/lib/recommend";
import { supabase, viewer } from "@/lib/supabase";

export const metadata = { title: "Cinema collection", robots: { index: false, follow: false } };
export default async function CollectionPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const [db, user, query] = await Promise.all([supabase(), viewer(), searchParams]);
  if (!db) notFound();
  const result = await db.from("cinema_collections").select("id,user_id,name,description,is_public").eq("id", id.data).maybeSingle();
  if (!result.data) notFound();
  const collection = result.data as Collection;
  const page = readFilters(query).page ?? 1;
  const start = (page - 1) * 24;
  const items = await db.from("cinema_collection_items").select("kind,tmdb_id", { count: "exact" })
    .eq("collection_id", collection.id).order("added_at", { ascending: false }).range(start, start + 23);
  const owner = user?.id === collection.user_id;
  const titles = await hydrate((items.data ?? []) as { kind: Kind; tmdb_id: number }[]);
  const path = `/collections/${collection.id}`;
  return <div className="shell page-space stack-wide">
    <PageIntro title={collection.name} eyebrow={collection.is_public ? "Public collection" : "Private collection"}>{collection.description}</PageIntro>
    {collection.is_public && <ShareButton label="Copy collection link"/>}
    {query.status && <p className="notice" role="alert">The collection could not be updated.</p>}
    {items.error ? <Empty title="Collection titles couldn’t load"/> : titles.size ? <div className="poster-grid">
      {[...titles.values()].map(title => <div key={titleKey(title)} className="stack">
        <Card title={title}/>
        {owner && <form action={collectionItem}>{Object.entries({ collection: collection.id, kind: title.kind, id: title.id, operation: "remove", returnTo: path }).map(([name, value]) =>
          <input key={name} type="hidden" name={name} value={value}/>)}
          <button className="button secondary" type="submit">Remove title</button></form>}
      </div>)}</div> : <Empty title="No titles in this collection yet" href={owner ? "/search" : undefined} action={owner ? "Find a title to add" : undefined}>
        {owner ? "Open a title and choose this collection under Your library." : "The owner hasn’t added any titles yet."}
      </Empty>}
    <Pagination href={path} page={page} pages={Math.ceil((items.count ?? 0) / 24)}/>
    {owner && <div className="panel narrow stack"><h2>Edit collection</h2><CollectionForm collection={collection}/>
      <form action={removeCollection}><input type="hidden" name="collection" value={collection.id}/>
        <ConfirmButton label="Delete collection" confirmation="Delete this collection and its title list? Your watchlist and favourites will stay in your library."/>
      </form><Link className="text-link" href="/library/collections">Back to your collections</Link>
    </div>}
  </div>;
}
