import Link from "next/link";
import { Art } from "@/components/art";
import { PageIntro } from "@/components/cards";
import { titleKey } from "@/lib/catalogue";
import { library } from "@/lib/library";
import { universeArt } from "@/lib/universe-art";
import { universes } from "@/lib/universes";

export const metadata = { title: "Cinematic universes" };
export default async function Universes() {
  const account = await library();
  const watched = new Set(account?.records.filter(item => item.watched_at).map(item => titleKey({ kind: item.kind, id: item.tmdb_id })));
  const display = ["star-wars", "lcu", "mcu", "dc-extended", "dc-universe", "wizarding-world", "x-men", "monsterverse"];
  return <div className="shell page-space">
    <PageIntro title="Cinematic universes">Find a starting point, follow the story, and keep track of where you left off.</PageIntro>
    <div className="universe-grid">{display.flatMap((slug, index) => {
      const universe = universes.find(item => item.slug === slug);
      if (!universe) return [];
      const progress = watched.size ? universe.entries.filter(entry => watched.has(titleKey(entry))).length : 0;
      return <Link key={slug} className={`universe-card ${index === 0 ? "universe-feature" : ""}`} href={`/universes/${slug}`}>
        <Art path={universeArt[slug]?.backdrop} alt="" wide priority={index === 0} sizes={index === 0 ? "(max-width: 600px) 95vw, 65vw" : "(max-width: 600px) 95vw, 33vw"}/>
        <div className="universe-card-copy"><small>{universe.entries.length} selected titles{account && !account.unavailable && ` · ${progress} watched`}</small>
          <h2>{universe.name}</h2><p>{universe.summary}</p>
        </div>
      </Link>;
    })}</div>
  </div>;
}
