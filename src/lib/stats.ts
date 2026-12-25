import { genres, languageName, titleKey, type Title } from "./catalogue";
import { universes } from "./universes";

type Watch = { key: string; date: string };

export function viewingStats(watches: Watch[], catalogue: Map<string, Title>, year?: number) {
  const eligible = watches.filter(watch => !year || Number(watch.date.slice(0, 4)) === year);
  const titles = new Set(eligible.map(watch => watch.key));
  const genreCounts = new Map<string, number>();
  const languageCounts = new Map<string, number>();
  const monthCounts = new Map<string, number>();
  const people = new Map<number, number>();
  const countries = new Set<string>();
  let minutes = 0;
  let measured = 0;
  let known = 0;
  const add = <T>(counts: Map<T, number>, key: T) => counts.set(key, (counts.get(key) ?? 0) + 1);
  for (const watch of eligible) {
    if (watch.date) add(monthCounts, watch.date.slice(0, 7));
    const title = catalogue.get(watch.key);
    if (!title?.language && !title?.genres.length && !title?.countries.length && !title?.runtime) continue;
    known++;
    if (title.language) add(languageCounts, languageName(title.language));
    [...new Set(title.genres)].forEach(genre => add(genreCounts, genres[genre] ?? String(genre)));
    title.people?.forEach(person => add(people, person));
    title.countries.forEach(country => countries.add(country));
    if (title.kind === "movie" && title.runtime) { minutes += title.runtime; measured++; }
  }
  const top = <T>(source: Map<T, number>) => [...source.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  return { watched: eligible.length, unique: titles.size, known, minutes, measured, countries: countries.size,
    genres: top(genreCounts), languages: top(languageCounts), people: top(people), months: [...monthCounts.entries()].sort() };
}

export function challengeProgress(titles: Title[], watched = new Set(titles.map(titleKey))) {
  const unique = [...new Map(titles.map(title => [titleKey(title), title])).values()];
  const languages = new Set(unique.filter(title => title.language).map(title => title.language));
  return [
    { label: "Passport to cinema", detail: "Watch films or series in five original languages.", count: languages.size, goal: 5 },
    { label: "Before the nineties", detail: "Watch three movies released before 1990.", count: unique.filter(title => title.kind === "movie" && title.date && title.date < "1990").length, goal: 3 },
    { label: "Start a new universe", detail: "Finish the essential films in one curated universe.",
      count: universes.filter(universe => universe.entries.filter(entry => entry.essential).every(entry => watched.has(`movie:${entry.id}`))).length, goal: 1 },
  ];
}
