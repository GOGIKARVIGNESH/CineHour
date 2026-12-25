"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { genres, titlePath, yearOf, type Title } from "@/lib/catalogue";
import { Art } from "./art";
import { GuestSave } from "./guest";
import { WatchlistButton } from "./watchlist-button";

export function Hero({ titles, saved }: { titles: Title[]; saved?: string[] }) {
  const [index, setIndex] = useState(0);
  const feature = titles[index % titles.length];
  const href = titlePath(feature.kind, feature.id);
  function step(direction: number) { setIndex(previous => (previous + direction + titles.length) % titles.length); }
  return <section aria-roledescription="carousel" aria-label="CineHour spotlight" className="spotlight">
    <Art className="hero-art" path={feature.backdrop ?? feature.poster} alt="" sizes="100vw" wide priority={index === 0} />
    <div className="hero-shadow" />
    <div className="spotlight-inner">
      <div className="hero-copy" aria-live="polite">
        <p className="spotlight-label">CineHour spotlight</p>
        <h2>{feature.name}</h2>
        <p className="hero-meta">{[yearOf(feature.date), feature.genres.slice(0, 2).map(genre => genres[genre]).filter(Boolean).join(" / "), feature.runtime ? `${Math.floor(feature.runtime / 60)}h ${feature.runtime % 60}m` : ""].filter(Boolean).map(item => <span key={item}>{item}</span>)}</p>
        <p className="hero-overview">{feature.overview}</p>
        <div className="hero-buttons">
          <Link className="button primary" href={href}>Explore title <ArrowRight size={16}/></Link>
          {saved ? <WatchlistButton key={feature.id} id={feature.id} kind={feature.kind} saved={saved.includes(`${feature.kind}:${feature.id}`)} artwork/> :
            <GuestSave kind={feature.kind} id={feature.id} name={feature.name} onArtwork compact/>}
        </div>
      </div>
      <div className="hero-rail">
        <div className="hero-controls">
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} <i/> {String(titles.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => step(-1)} aria-label="Previous featured title"><ChevronLeft size={19}/></button>
          <button type="button" onClick={() => step(1)} aria-label="Next featured title"><ChevronRight size={19}/></button>
        </div>
      </div>
    </div>
  </section>;
}
