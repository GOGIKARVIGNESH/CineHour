import Link from "next/link";
import { ArrowRight, CalendarDays, Clapperboard, Compass, Gem, Globe2, Layers3, Shuffle, UsersRound } from "lucide-react";

export const discoveryLinks = [
  { href: "/world", label: "World cinema", description: "Explore original languages and countries.", Icon: Globe2 },
  { href: "/universes", label: "Cinematic universes", description: "Find your way through a franchise.", Icon: Layers3 },
  { href: "/hidden-gems", label: "Hidden Gems", description: "Well-rated films and series with a smaller audience.", Icon: Gem },
  { href: "/time-machine", label: "Cinema Time Machine", description: "Browse the catalogue by decade.", Icon: Compass },
  { href: "/upcoming", label: "Upcoming Radar", description: "See upcoming releases and premieres.", Icon: CalendarDays },
  { href: "/people", label: "People in cinema", description: "Explore credits and filmographies.", Icon: UsersRound },
  { href: "/watch-together", label: "Watch Together", description: "Find a pick your group can agree on.", Icon: UsersRound },
  { href: "/discover?mode=roulette", label: "Movie Roulette", description: "Draw a title that fits your filters.", Icon: Shuffle },
  { href: "/movies?mode=classics", label: "Classic movies", description: "Explore films released before 1990.", Icon: Clapperboard },
];
export function ShelfLinks({ items = discoveryLinks }: { items?: typeof discoveryLinks }) {
  return <div className="feature-links">{items.map(({ href, label, description, Icon }) =>
    <Link key={href} href={href} className="feature-link"><Icon size={23} strokeWidth={1.6}/><div><h3>{label}</h3><p>{description}</p></div><ArrowRight size={16}/></Link>)}</div>;
}
