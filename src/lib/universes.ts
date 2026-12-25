import type { Kind } from "./catalogue";

export type UniverseEntry = { id: number; kind: Kind; name: string; year: number; essential: boolean; compactDate: string };
const film = (id: number, name: string, date: string, essential = true, kind: Kind = "movie"): UniverseEntry =>
  ({ id, kind, name, year: Number(date.slice(0, 4)), essential, compactDate: date });
export type Universe = {
  slug: string; name: string; range: string; summary: string; entries: UniverseEntry[];
  viewing?: string; source?: string; chronological?: number[]; connections?: string[];
};

export const universes: Universe[] = [
  { slug: "mcu", name: "Marvel Cinematic Universe", range: "Infinity Saga selection",
    summary: "An introduction to the films that bring the Avengers together, from Tony Stark’s first suit to Endgame.",
    viewing: "Start with Iron Man if you want the original release experience. For the main Avengers arc, watch the essential films in release order.",
    source: "https://www.marvel.com/movies",
    entries: [
      film(1726, "Iron Man", "2008-04-30"), film(1724, "The Incredible Hulk", "2008-06-12", false),
      film(10138, "Iron Man 2", "2010-04-28", false), film(10195, "Thor", "2011-04-21"),
      film(1771, "Captain America: The First Avenger", "2011-07-22"), film(24428, "The Avengers", "2012-04-25"),
      film(100402, "Captain America: The Winter Soldier", "2014-03-20"), film(118340, "Guardians of the Galaxy", "2014-07-30"),
      film(99861, "Avengers: Age of Ultron", "2015-04-22"), film(102899, "Ant-Man", "2015-07-14", false),
      film(271110, "Captain America: Civil War", "2016-04-27"), film(284052, "Doctor Strange", "2016-10-25", false),
      film(284053, "Thor: Ragnarok", "2017-10-02"), film(284054, "Black Panther", "2018-02-13"),
      film(299536, "Avengers: Infinity War", "2018-04-25"), film(363088, "Ant-Man and the Wasp", "2018-07-04", false),
      film(299537, "Captain Marvel", "2019-03-06", false), film(299534, "Avengers: Endgame", "2019-04-24"),
    ], connections: ["Iron Man and Captain America anchor the early Avengers films.", "Guardians of the Galaxy introduces the cosmic side of the Infinity Saga."],
  },
  { slug: "dc-extended", name: "DC Extended Universe", range: "DCEU selection · 2013–2023",
    summary: "The continuity launched by Man of Steel, with selected Justice League films and character stories.",
    source: "https://www.dc.com/blog/2025/04/14/how-to-watch-superman-s-live-action-movies-in-order",
    viewing: "The 2021 Zack Snyder’s Justice League is an alternate version of the 2017 film. Pick one for a first watch.",
    entries: [
      film(49521, "Man of Steel", "2013-06-12"), film(209112, "Batman v Superman: Dawn of Justice", "2016-03-23"),
      film(297761, "Suicide Squad", "2016-08-03", false), film(297762, "Wonder Woman", "2017-05-30"),
      film(141052, "Justice League", "2017-11-15"), film(297802, "Aquaman", "2018-12-07", false),
      film(791373, "Zack Snyder’s Justice League", "2021-03-18", false), film(298618, "The Flash", "2023-06-13", false),
    ], connections: ["Henry Cavill’s Superman appears in Man of Steel, Batman v Superman and the two Justice League versions."],
  },
  { slug: "dc-universe", name: "DC Universe", range: "DC Studios continuity · film selection",
    summary: "The shared DC Studios continuity launched on film with James Gunn’s Superman.",
    source: "https://www.dc.com/blog/2025/07/16/the-heroes-call-the-shots-in-james-gunn-s-superman",
    entries: [film(1061474, "Superman", "2025-07-09"), film(1081003, "Supergirl", "2026-06-24", false)],
  },
  { slug: "x-men", name: "X-Men", range: "Fox X-Men film selection",
    summary: "Follow the original X-Men film continuity through the original ensemble, the prequel cast and selected spin-offs.",
    viewing: "Days of Future Past bridges the original and prequel casts. Release order preserves that reveal.",
    entries: [
      film(36657, "X-Men", "2000-07-13"), film(36658, "X2", "2003-04-27"), film(36668, "X-Men: The Last Stand", "2006-05-24"),
      film(2080, "X-Men Origins: Wolverine", "2009-04-28", false), film(49538, "X-Men: First Class", "2011-06-01"),
      film(76170, "The Wolverine", "2013-07-21", false), film(127585, "X-Men: Days of Future Past", "2014-05-15"),
      film(246655, "X-Men: Apocalypse", "2016-05-18", false), film(263115, "Logan", "2017-02-28", false),
      film(320288, "Dark Phoenix", "2019-06-05", false),
    ], connections: ["Professor Xavier and Magneto connect the original trilogy and the prequel cast."],
  },
  { slug: "star-wars", name: "Star Wars", range: "Skywalker Saga and selected stories",
    summary: "Follow the nine Skywalker films and selected films and series from the Rebellion and New Republic.",
    viewing: "Start with A New Hope for the original release experience, or follow the official story order to start in the prequel era.",
    source: "https://www.starwars.com/news/star-wars-movies-and-series-guide",
    chronological: [1893, 1894, 1895, 348350, 83867, 330459, 11, 1891, 1892, 82856, 140607, 181808, 181812],
    entries: [
      film(11, "Star Wars: A New Hope", "1977-05-25"), film(1891, "The Empire Strikes Back", "1980-05-20"),
      film(1892, "Return of the Jedi", "1983-05-25"), film(1893, "The Phantom Menace", "1999-05-19"),
      film(1894, "Attack of the Clones", "2002-05-15"), film(1895, "Revenge of the Sith", "2005-05-17"),
      film(140607, "The Force Awakens", "2015-12-15"), film(330459, "Rogue One", "2016-12-14", false),
      film(181808, "The Last Jedi", "2017-12-13"), film(348350, "Solo: A Star Wars Story", "2018-05-15", false),
      film(181812, "The Rise of Skywalker", "2019-12-18"),
      film(82856, "The Mandalorian", "2019-11-12", false, "tv"),
      film(83867, "Andor", "2022-09-21", false, "tv"),
    ], connections: ["Rogue One leads directly into the opening of A New Hope.", "Solo follows a younger Han and Chewbacca."],
  },
  { slug: "lcu", name: "Lokesh Cinematic Universe", range: "Tamil cinema · initial connected films",
    summary: "Explore the Tamil crime and action films connected across Lokesh Kanagaraj’s cinematic universe.",
    viewing: "Begin with Kaithi before Vikram to recognize the returning connections.",
    entries: [film(587030, "Kaithi", "2019-10-25"), film(743563, "Vikram", "2022-06-02"), film(949709, "Leo", "2023-10-18")],
    connections: ["Kaithi gives context for characters and events referenced in Vikram."],
  },
  { slug: "wizarding-world", name: "Wizarding World", range: "Harry Potter films and Fantastic Beasts",
    summary: "Follow Harry’s years at Hogwarts and the earlier Fantastic Beasts stories.",
    source: "https://www.harrypotter.com/discover/films",
    viewing: "The Harry Potter films follow the school years in release order. Fantastic Beasts is a companion prequel series.",
    entries: [
      film(671, "Harry Potter and the Philosopher’s Stone", "2001-11-16"), film(672, "Harry Potter and the Chamber of Secrets", "2002-11-13"),
      film(673, "Harry Potter and the Prisoner of Azkaban", "2004-05-31"), film(674, "Harry Potter and the Goblet of Fire", "2005-11-16"),
      film(675, "Harry Potter and the Order of the Phoenix", "2007-07-08"), film(767, "Harry Potter and the Half-Blood Prince", "2009-07-15"),
      film(12444, "Harry Potter and the Deathly Hallows: Part 1", "2010-11-17"), film(12445, "Harry Potter and the Deathly Hallows: Part 2", "2011-07-12"),
      film(259316, "Fantastic Beasts and Where to Find Them", "2016-11-16", false),
      film(338952, "Fantastic Beasts: The Crimes of Grindelwald", "2018-11-14", false),
      film(338953, "Fantastic Beasts: The Secrets of Dumbledore", "2022-04-06", false),
    ],
  },
  { slug: "monsterverse", name: "MonsterVerse", range: "Legendary film selection",
    summary: "Legendary’s connected Godzilla and Kong films trace the world of the Titans.",
    source: "https://www.legendary.com/franchise/monsterverse/",
    entries: [
      film(124905, "Godzilla", "2014-05-14"), film(293167, "Kong: Skull Island", "2017-03-08"),
      film(373571, "Godzilla: King of the Monsters", "2019-05-29"), film(399566, "Godzilla vs. Kong", "2021-03-24"),
      film(823464, "Godzilla x Kong: The New Empire", "2024-03-27"),
    ], connections: ["Kong: Skull Island introduces the Kong continuity that converges with Godzilla in Godzilla vs. Kong."],
  },
];

export const getUniverse = (slug: string) => universes.find(universe => universe.slug === slug);

export function universePhase(slug: string, entry: UniverseEntry) {
  if (slug !== "mcu") return undefined;
  if (entry.year <= 2012) return "Phase One";
  if (entry.year <= 2015) return "Phase Two";
  return "Phase Three";
}
