import Link from "next/link";
import Form from "next/form";
import { ArrowRight } from "lucide-react";
import { moods } from "@/lib/recommend";

export function MoodPreview() {
  return <section className="home-finder" aria-labelledby="mood-heading">
    <h1 id="mood-heading">Every mood<br className="finder-break"/> has a movie.</h1>
    <p>Find a film or series that fits tonight.</p>
    <Form className="quick-discover" action="/discover#results">
      <label htmlFor="home-discovery-input">What would you love to watch?</label>
      <div><input id="home-discovery-input" name="q" maxLength={180} required placeholder="A short comedy series"/><button type="submit" className="button primary" aria-label="Find films and series"><ArrowRight size={18}/></button></div>
    </Form>
    <nav className="mood-links" aria-label="Mood shortcuts">{[...moods.slice(0, 6), moods[moods.length - 1]].map(mood =>
      <Link key={mood.key} href={mood.key === "surprise" ? "/discover?mode=roulette#results" : `/discover?mood=${mood.key}#results`}>{mood.short}</Link>)}</nav>
    <Link href="/discover" className="text-link">All moods and filters <ArrowRight size={15}/></Link>
  </section>;
}
