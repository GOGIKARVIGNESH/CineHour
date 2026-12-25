import Link from "next/link";
import { UsersRound } from "lucide-react";
import { Card, Empty, PageIntro, Section } from "@/components/cards";
import { Select } from "@/components/filters";
import { ShareButton } from "@/components/forms";
import { countries, genres, languages, providers, titleKey } from "@/lib/catalogue";
import { recommendations } from "@/lib/discovery";
import { moods, readFilters, tvGenre, type Filters, type Query } from "@/lib/recommend";

export const metadata = { title: "Watch Together", robots: { index: false, follow: false } };

const moodLabels = Object.fromEntries(moods.filter(mood => mood.key !== "surprise").map(mood => [mood.key, mood.short]));
export default async function Together({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const participants = [1, 2, 3, 4].map(index => {
    const picked = readFilters({ language: query[`language${index}`], kind: query[`kind${index}`], genre: query[`genre${index}`],
      mood: query[`mood${index}`], maxRuntime: query[`runtime${index}`],
    });
    return { ...picked, kind: picked.kind === "all" ? undefined : picked.kind };
  });
  const active = participants.filter(person => Object.values(person).some(value => Array.isArray(value) ? value.length : value !== undefined));
  const selected = readFilters(query);
  const wantedKinds = [...new Set(active.flatMap(person => person.kind ?? []))];
  const wantedLanguages = [...new Set(active.flatMap(person => person.language ?? []))];
  const requestedGenres = [...new Set(active.flatMap(person => person.genre ?? []))];
  const times = active.flatMap(person => person.maxRuntime ?? []);
  const conflict = wantedKinds.length > 1 || wantedLanguages.length > 1;
  const filters: Filters = {
    kind: wantedKinds.length === 1 ? wantedKinds[0] : "all",
    language: wantedLanguages.length === 1 ? wantedLanguages[0] : undefined,
    genre: requestedGenres[0], maxRuntime: times.length ? Math.min(...times) : undefined,
    mood: [...new Set(active.flatMap(person => person.mood ?? []))].slice(0, 5),
    region: selected.region, provider: selected.provider,
  };
  const results = query.run === "1" && active.length >= 2 && !conflict ? await recommendations(filters) : null;
  const rows = results?.ranked.flatMap(row => {
    if (!requestedGenres.every(id => row.title.genres.includes(row.title.kind === "tv" ? tvGenre(id) : id))) return [];
    const fits = active.filter(person => !person.mood?.length || moods.some(mood => person.mood?.includes(mood.key) &&
      mood.genres.some(id => row.title.genres.includes(row.title.kind === "tv" ? tvGenre(id) : id))));
    return [{ ...row, count: fits.length }];
  }).sort((a, b) => b.count - a.count).slice(0, 18) ?? [];
  return <div className="shell page-space stack-wide">
    <PageIntro title="Watch Together">Choose preferences for two to four viewers. Share the resulting URL so everyone can revisit or adjust the picks.</PageIntro>
    <form action="/watch-together#group-results" className="stack">
      <input type="hidden" name="run" value="1"/>
      <div className="two-col">{participants.map((person, index) => <fieldset className="panel stack" key={index}>
        <legend>Viewer {index + 1}{index > 1 ? " (optional)" : ""}</legend>
        <div className="two-col">
          <Select name={`mood${index + 1}`} label="Mood" value={person.mood?.[0]} values={moodLabels}/>
          <Select name={`genre${index + 1}`} label="Genre" value={person.genre} values={genres}/>
          <Select name={`kind${index + 1}`} label="Format" value={person.kind} values={{ movie: "Movie", tv: "Series" }}/>
          <Select name={`language${index + 1}`} label="Original language" value={person.language} values={languages}/>
        </div>
        <label className="field">Maximum runtime in minutes<input type="number" name={`runtime${index + 1}`} defaultValue={person.maxRuntime} min={1} max={1000}/></label>
      </fieldset>)}</div>
      <div className="two-col">
        <Select name="region" label="Group streaming region" value={selected.region} values={countries} empty="India (default)"/>
        <Select name="provider" label="Shared streaming provider" value={selected.provider} values={providers}/>
      </div>
      <div className="buttons"><button className="button primary" type="submit"><UsersRound size={17}/> Find group picks</button><Link href="/watch-together" className="text-link">Clear group</Link></div>
    </form>
    {query.run === "1" && <div id="group-results" className="stack">
      {active.length < 2 ? <Empty title="Add preferences for at least two viewers"/> : conflict ?
        <Empty title="The group’s filters conflict">Try leaving the format or original language open for one of the viewers.</Empty> : <>
          <ShareButton label="Copy group choices"/>
          {results?.hadError && <p className="notice">Live catalogue results are limited. The group picks may use the editorial programme.</p>}
          {rows.length > 0 ? <Section title="Group picks"><div className="poster-grid">{rows.map(row =>
            <Card key={titleKey(row.title)} title={row.title} reasons={[`Fits the mood choices of ${row.count} of ${active.length} viewers`, ...row.reasons]}/>)}</div></Section> :
            <Empty title="No group picks for these constraints">Try a longer runtime or remove a genre or streaming filter.</Empty>}
        </>}
    </div>}
  </div>;
}
