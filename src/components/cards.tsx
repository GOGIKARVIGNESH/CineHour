import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Film, Star } from "lucide-react";
import { Art } from "./art";
import { genres, languageName, titlePath, yearOf, type Title } from "@/lib/catalogue";
import { queryString, type Filters } from "@/lib/recommend";

export function Card({ title, reasons, browsePath }: { title: Title; reasons?: string[]; browsePath?: string }) {
  const meta = [yearOf(title.date), title.kind === "tv" ? "Series" : genres[title.genres[0]] || "Movie", title.runtime ? `${title.runtime} min` : "", title.language ? languageName(title.language) : ""].filter(Boolean);
  const anchor = browsePath ? `pick-${title.kind}-${title.id}` : undefined;
  const path = titlePath(title.kind, title.id);
  const href = browsePath ? `${path}?${new URLSearchParams({ from: `${browsePath}#${anchor}` })}` : path;
  return <article className="title-card" id={anchor}>
    <Link href={href} className="poster-link">
      <Art className="poster" alt="" path={title.poster} />
      {title.votes > 0 && <span className="rating" aria-label={`TMDB rating ${title.rating.toFixed(1)} out of 10`}><Star size={12} fill="currentColor" />{title.rating.toFixed(1)}</span>}
      <h3>{title.name}</h3>
    </Link>
    <p className="card-meta">{meta.join(" · ")}</p>
    {reasons && <ul className="reasons">{reasons.map(reason => <li key={reason}>{reason}</li>)}</ul>}
  </article>;
}

export function PersonCard({ person }: { person: { id: number; name: string; image?: string | null } }) {
  return <article className="title-card"><Link href={`/person/${person.id}`} className="poster-link">
    <Art className="poster" alt="" path={person.image} /><h3>{person.name}</h3>
  </Link></article>;
}

export function Section({ title, subtitle, href, children }: { title: string; subtitle?: string; href?: string; children: React.ReactNode }) {
  return <section className="content-section">
    <div className="section-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
      {href && <Link className="text-link" href={href}>View all <ArrowRight size={17}/></Link>}
    </div>{children}
  </section>;
}

export function Empty({ title, children, href, action }: { title: string; children?: React.ReactNode; href?: string; action?: string }) {
  return <div className="empty"><Film size={27} strokeWidth={1.35} aria-hidden="true"/><h2>{title}</h2>{children && <p>{children}</p>}
    {href && action && <Link className="button secondary" href={href}>{action}<ArrowRight size={16}/></Link>}
  </div>;
}

export function PageIntro({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: React.ReactNode }) {
  return <div className="page-intro">{eyebrow && <p className="kicker"><span />{eyebrow}</p>}<h1>{title}</h1>{children && <p>{children}</p>}</div>;
}

export function Pagination({ href, page, pages, filters, extra }: { href: string; page: number; pages: number; filters?: Filters; extra?: Record<string, string> }) {
  if (page <= 1 && pages <= 1) return null;
  const url = (index: number) => {
    const params = new URLSearchParams(queryString({ ...filters, page: index }));
    Object.entries(extra ?? {}).forEach(([name, value]) => params.set(name, value));
    return `${href}?${params}`;
  };
  return <nav className="pagination" aria-label="Pagination">
    {page > 1 && <Link className="button secondary" href={url(page - 1)}><ChevronLeft size={16}/> Previous</Link>}
    <span>Page {page}</span>
    {page < Math.min(pages, 100) && <Link className="button secondary" href={url(page + 1)}>Next <ChevronRight size={16}/></Link>}
  </nav>;
}
