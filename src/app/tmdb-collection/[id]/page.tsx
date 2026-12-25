import { notFound } from "next/navigation";
import { Card, Empty, PageIntro } from "@/components/cards";
import { validId } from "@/components/details";
import { CatalogueError, normalize, tmdb } from "@/lib/tmdb";

export const metadata = { title: "Related films" };
export default async function CatalogueCollection({ params }: { params: Promise<{ id: string }> }) {
  const id = validId((await params).id);
  if (!id) notFound();
  const collection = await tmdb.collection(id).catch((error: unknown) => {
    if (error instanceof CatalogueError && error.reason === "not-found") notFound();
    return null;
  });
  return <div className="shell page-space"><PageIntro title={collection?.name ?? "Related films"}>{collection?.overview}</PageIntro>
    {collection ? <div className="poster-grid">{collection.parts.filter(item => !item.adult).map(item => normalize(item, "movie"))
      .sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999")).map(title => <Card key={title.id} title={title}/>)}</div> :
      <Empty title="This collection couldn’t load">The TMDB collection is temporarily unavailable.</Empty>}
  </div>;
}
