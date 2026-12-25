import "server-only";
import { editorialSearch } from "./editorial";
import { editorialPeople } from "./editorial-people";
import { tmdb } from "./tmdb";

export const searchQuery = (query: unknown) => typeof query === "string" ? query.trim().replace(/\s+/g, " ").slice(0, 100) : "";

export async function cinemaSearch(query: string, page = 1, type: "multi" | "movie" | "tv" | "person" = "multi") {
  try {
    const results = await tmdb.search(query, page, type);
    const order = (name: string) => name.toLowerCase() === query.toLowerCase() ? 2 : name.toLowerCase().startsWith(query.toLowerCase()) ? 1 : 0;
    results.titles.sort((a, b) => order(b.name) - order(a.name) || b.popularity - a.popularity);
    results.people.sort((a, b) => order(b.name) - order(a.name) || b.popularity - a.popularity);
    return { ...results, fallback: false };
  } catch {
    return { titles: type === "person" || page > 1 ? [] : editorialSearch(query).filter(title => type === "multi" || type === title.kind),
      people: page <= 1 && (type === "multi" || type === "person") ? editorialPeople(query).map(person => ({ ...person, popularity: 0 })) : [],
      pages: 1, fallback: true };
  }
}
