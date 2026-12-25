import { editorial } from "./editorial";
import type { Person } from "./tmdb";

const directors = [{
  id: 137427, name: "Denis Villeneuve", image: "/zdDx9Xs93UIrJFWYApYR28J8M6b.jpg", profession: "Directing",
  biography: "Denis Villeneuve is a filmmaker from Québec. His work spans French-language drama, crime films and large-scale science fiction. He directed Arrival, Blade Runner 2049, and the first two films in his Dune adaptation.",
  source: "https://www.festival-cannes.com/en/2018/close-up-with-denis-villeneuve-feature-films-jury-member/",
  selectedTitles: [693134, 438631],
}];

export function editorialPeople(query = "") {
  return directors.filter(person => query.toLocaleLowerCase().split(/\s+/).every(word => person.name.toLocaleLowerCase().includes(word)));
}

export function editorialPerson(id: number): (Person & { source: string }) | undefined {
  const director = directors.find(person => person.id === id);
  if (!director) return undefined;
  return { id, name: director.name, biography: director.biography, profile_path: director.image,
    known_for_department: director.profession, source: director.source, combined_credits: {
      cast: [], crew: editorial.filter(title => title.kind === "movie" && director.selectedTitles.includes(title.id)).map(title => ({
        id: title.id, title: title.name, media_type: "movie", poster_path: title.poster, release_date: title.date,
        original_language: title.language, genre_ids: title.genres, job: "Director",
      })),
    },
  };
}
