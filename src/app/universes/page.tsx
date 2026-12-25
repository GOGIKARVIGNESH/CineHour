import Link from "next/link";
import { ArrowRight, Layers3 } from "lucide-react";
import { PageIntro } from "@/components/cards";
import { universes } from "@/lib/universes";

export const metadata = { title: "Cinematic universes" };
export default function Universes() {
  return <div className="shell page-space">
    <PageIntro eyebrow="Cinematic exploration" title="Cinematic universes">Follow a story across films with curated watch orders, starting points and progress tracking.</PageIntro>
    <div className="two-col">{universes.map(universe => <Link key={universe.slug} className="feature-link" href={`/universes/${universe.slug}`}>
      <Layers3 size={24}/><div><h3>{universe.name}</h3><p>{universe.range} · {universe.entries.length} films</p></div><ArrowRight size={17}/>
    </Link>)}</div>
  </div>;
}
