import Link from "next/link";
import { Art } from "@/components/art";
import { PageIntro } from "@/components/cards";
import { discoveryLinks } from "@/components/shelves";
import { editorialTitle } from "@/lib/editorial";
import { universeArt } from "@/lib/universe-art";

export const metadata = { title: "Explore" };
export default function Explore() {
  const features = [
    { title: "World cinema", copy: "Browse by original language and country.", href: "/world", image: editorialTitle("movie", 496243)?.backdrop },
    { title: "Cinematic universes", copy: "Follow a story across films and series.", href: "/universes", image: universeArt["star-wars"].backdrop },
    { title: "Cinema Time Machine", copy: "Pick a decade and see what was on screen.", href: "/time-machine", image: editorialTitle("movie", 603)?.backdrop },
  ];
  const featuredPaths = new Set(features.map(feature => feature.href));
  return <div className="shell page-space stack-wide"><PageIntro title="Explore cinema">Start with a place, a decade, or a story you want to follow.</PageIntro>
    <div className="universe-grid explore-features">{features.map(feature => <Link key={feature.href} href={feature.href} className="universe-card">
      <Art path={feature.image} alt="" wide sizes="(max-width: 600px) 95vw, 40vw"/>
      <div className="universe-card-copy"><h2>{feature.title}</h2><p>{feature.copy}</p></div>
    </Link>)}</div>
    <div className="home-index">{discoveryLinks.filter(item => !featuredPaths.has(item.href)).map(item =>
      <Link key={item.href} href={item.href}><strong>{item.label}</strong><span>{item.description}</span></Link>)}</div>
  </div>;
}
