"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bookmark, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { genres, titlePath, yearOf, type Title } from "@/lib/catalogue";
import { Art } from "./art";

export function Hero({ titles }: { titles: Title[] }) {
  const [index, setIndex] = useState(0);
  const feature = titles[index % titles.length];
  const href = titlePath(feature.kind, feature.id);
  function step(direction: number) { setIndex(previous => (previous + direction + titles.length) % titles.length); }
  return <section aria-roledescription="carousel" aria-label="CineHour spotlight" className="hero">
    <Art className="hero-art" path={feature.backdrop ?? feature.poster} alt="" sizes="100vw" wide priority={index === 0} />
    <div className="hero-shadow" />
    <div className="shell hero-inner">
      <div className="hero-copy" aria-live="polite">
        <div className="kicker hero-kicker"><span/> The CineHour spotlight</div>
        <h1>{feature.name === "Dune: Part Two" ? <>Dune<span className="hero-title-colon">:</span><br/>Part Two</> : feature.name}</h1>
        <p className="hero-meta">{[yearOf(feature.date), feature.genres.slice(0, 2).map(genre => genres[genre]).filter(Boolean).join(" / "), feature.runtime ? `${Math.floor(feature.runtime / 60)}h ${feature.runtime % 60}m` : ""].filter(Boolean).map(item => <span key={item}>{item}</span>)}</p>
        <p className="hero-overview">{feature.overview}</p>
        <div className="hero-buttons">
          <Link className="button primary" href={href}><Play size={16} fill="currentColor"/> Explore title</Link>
          <Link className="button over-art" href={`${href}#title-actions`}><Bookmark size={17}/> Watchlist</Link>
        </div>
      </div>
      <div className="hero-rail">
        <Link href="/discover" className="hero-discover">Every mood has a movie <ArrowRight size={16}/></Link>
        <div className="hero-controls">
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} <i/> {String(titles.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => step(-1)} aria-label="Previous featured title"><ChevronLeft size={19}/></button>
          <button type="button" onClick={() => step(1)} aria-label="Next featured title"><ChevronRight size={19}/></button>
        </div>
      </div>
    </div>
  </section>;
}
