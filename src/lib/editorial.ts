import type { Kind, Title } from "./catalogue";
import { timelineArt, universeArt } from "./universe-art";
import { universes } from "./universes";

type Editorial = Omit<Title, "kind" | "rating" | "votes" | "popularity"> & { kind?: Kind };
function franchise(slug: string, data: Omit<Editorial, "id" | "poster" | "backdrop">): Editorial {
  const art = universeArt[slug];
  return { ...data, id: art.title, poster: art.poster, backdrop: art.backdrop };
}

// An editor-selected shelf used if the live catalogue cannot be reached. No live rating claims.
const program: Editorial[] = [
  { id: 693134, name: "Dune: Part Two", date: "2024-02-27", genres: [878, 12], language: "en", countries: ["US"], runtime: 167,
    poster: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", backdrop: "/uhUO7vQQKvCTfQWubOt5MAKokbL.jpg",
    overview: "On Arrakis, Paul Atreides joins the Fremen and faces a choice between the people he loves and the future he can see." },
  { id: 157336, name: "Interstellar", date: "2014-11-05", genres: [12, 18, 878], language: "en", countries: ["US", "GB"], runtime: 169,
    poster: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", backdrop: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    overview: "With Earth struggling to sustain life, a former pilot joins a mission beyond the solar system to look for a new home." },
  { id: 666277, name: "Past Lives", date: "2023-06-02", genres: [18, 10749], language: "en", countries: ["US"], runtime: 106,
    poster: "/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg", backdrop: "/7HR38hMBl23lf38MAN63y4pKsHz.jpg",
    overview: "Two childhood friends reconnect in New York and reflect on the paths their lives might have taken." },
  { id: 496243, name: "Parasite", date: "2019-05-30", genres: [35, 53, 18], language: "ko", countries: ["KR"], runtime: 133,
    poster: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", backdrop: "/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg",
    overview: "A struggling family finds work in a wealthy household, drawing the two families into increasingly complicated arrangements." },
  { id: 872585, name: "Oppenheimer", date: "2023-07-19", genres: [18, 36], language: "en", countries: ["US", "GB"], runtime: 181,
    poster: "/ptpr0kGAckfQkJeJIt8st5dglvd.jpg", backdrop: "/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    overview: "Physicist J. Robert Oppenheimer leads the Manhattan Project and grapples with the consequences of its work." },
  { id: 579974, name: "RRR", date: "2022-03-24", genres: [28, 12, 18, 36], language: "te", countries: ["IN"], runtime: 185,
    poster: "/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg", backdrop: null,
    overview: "Two revolutionaries form an unlikely friendship in a fictional adventure set during British rule in India." },
  { id: 508442, name: "Soul", date: "2020-12-25", genres: [16, 35, 14, 10751], language: "en", countries: ["US"], runtime: 101,
    poster: "/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg", backdrop: null,
    overview: "A music teacher with a passion for jazz finds himself mentoring a soul reluctant to begin life on Earth." },
  { id: 807, name: "Se7en", date: "1995-09-22", genres: [80, 9648, 53], language: "en", countries: ["US"], runtime: 127,
    poster: "/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg", backdrop: null,
    overview: "Two detectives investigate a series of murders linked by a disturbing pattern." },
  { id: 129, name: "Spirited Away", date: "2001-07-20", genres: [16, 10751, 14], language: "ja", countries: ["JP"], runtime: 125,
    poster: "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg", backdrop: "/6oaL4DP75yABrd5EbC4H2zq5ghc.jpg",
    overview: "A young girl enters a world of spirits and works in a bathhouse while searching for a way to save her parents." },
  { id: 346698, name: "Barbie", date: "2023-07-19", genres: [35, 12], language: "en", countries: ["US", "GB"], runtime: 114,
    poster: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", backdrop: "/ctMserH8g2SeOAnCw5gFjdQF8mo.jpg",
    overview: "After strange changes interrupt life in Barbie Land, Barbie and Ken venture into the real world." },
  { id: 603, name: "The Matrix", date: "1999-03-30", genres: [28, 878], language: "en", countries: ["US"], runtime: 136,
    poster: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", backdrop: "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
    overview: "A programmer encounters a group that questions the nature of his world and offers him a way to see it differently." },
  { id: 100088, kind: "tv" as const, name: "The Last of Us", date: "2023-01-15", genres: [18, 10759, 10765], language: "en", countries: ["US"],
    poster: "/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg", backdrop: "/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg",
    overview: "A smuggler escorts a teenager across a United States transformed by a fungal outbreak." },
  { id: 1396, kind: "tv" as const, name: "Breaking Bad", date: "2008-01-20", genres: [18, 80], language: "en", countries: ["US"],
    poster: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", backdrop: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    overview: "A chemistry teacher partners with a former student to manufacture drugs after receiving a life-changing diagnosis." },
  { id: 87108, kind: "tv" as const, name: "Chernobyl", date: "2019-05-06", genres: [18], language: "en", countries: ["US", "GB"],
    poster: "/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg", backdrop: null,
    overview: "Scientists, workers and officials respond to the 1986 nuclear disaster at Chernobyl." },
  { id: 587030, name: "Kaithi", date: "2019-10-25", genres: [28, 53, 80], language: "ta", countries: ["IN"], runtime: 147,
    poster: "/s3VZHlvfU6Mg95Db2Q5Dkqy6gDY.jpg", backdrop: null,
    overview: "A man newly released from prison is pulled into a dangerous police operation on his way to meet his daughter." },
  { id: 244049, name: "Drishyam", date: "2013-12-19", genres: [53, 80, 18, 10751], language: "ml", countries: ["IN"], runtime: 164,
    poster: "/7d8GLneJkF81q1POdK7VUrjWafX.jpg", backdrop: null,
    overview: "A family in Kerala faces an investigation that tests a father's resourcefulness and his commitment to protecting them." },
  { id: 5801, name: "Pather Panchali", date: "1955-08-26", genres: [18], language: "bn", countries: ["IN"], runtime: 125,
    poster: "/frZj5djlU9hFEjMcL21RJZVuG5O.jpg", backdrop: null,
    overview: "Apu and his older sister Durga grow up together as their family struggles to make ends meet in rural Bengal." },
  { id: 20453, name: "3 Idiots", date: "2009-12-23", genres: [18, 35], language: "hi", countries: ["IN"], runtime: 170,
    poster: "/66A9MqXOyVFCssoloscw79z8Tew.jpg", backdrop: null,
    overview: "Two friends looking for a former classmate revisit their years at an engineering college and the way he challenged its expectations." },
  { id: 438631, name: "Dune", date: "2021-09-15", genres: [878, 12], language: "en", countries: ["US"], runtime: 155,
    poster: "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg", backdrop: null,
    overview: "Paul Atreides travels with his family to the desert planet Arrakis, where rival powers compete for control of a vital resource." },
  franchise("star-wars", { name: "Star Wars: A New Hope", date: "1977-05-25", genres: [12, 28, 878], language: "en", countries: ["US"], runtime: 121,
    overview: "Luke Skywalker leaves home after a message hidden in a droid draws him into the Rebellion." }),
  franchise("mcu", { name: "Avengers: Endgame", date: "2019-04-24", genres: [28, 12, 878], language: "en", countries: ["US"], runtime: 181,
    overview: "The remaining Avengers regroup after the defeat in Infinity War and look for a way to change what happened." }),
  franchise("dc-extended", { name: "Man of Steel", date: "2013-06-12", genres: [28, 12, 878], language: "en", countries: ["US", "GB"], runtime: 143,
    overview: "Clark Kent searches for his origins and must decide how to use his powers when someone from his home world arrives on Earth." }),
  franchise("dc-universe", { name: "Superman", date: "2025-07-09", genres: [28, 12, 878], language: "en", countries: ["US"],
    overview: "Already working as both a reporter and a hero, Clark Kent faces a public reckoning and a challenge from Lex Luthor." }),
  franchise("x-men", { name: "X-Men", date: "2000-07-13", genres: [28, 12, 878], language: "en", countries: ["US"],
    overview: "Two newcomers find refuge with Professor Xavier as disagreements over the place of mutants in society escalate." }),
  franchise("wizarding-world", { name: "Harry Potter and the Philosopher’s Stone", date: "2001-11-16", genres: [12, 14], language: "en", countries: ["GB", "US"],
    overview: "Harry learns he is a wizard, makes his first friends at Hogwarts and discovers a mystery inside the school." }),
  franchise("monsterverse", { name: "Godzilla x Kong: The New Empire", date: "2024-03-27", genres: [28, 12, 878], language: "en", countries: ["US"],
    overview: "A discovery in the Hollow Earth draws Kong and Godzilla into the same fight and reveals more about the Titans." }),
];

export const editorial: Title[] = program.map(title => ({
  ...title, kind: title.kind ?? "movie", rating: 0, votes: 0, popularity: 0,
}));
export const spotlight = editorial.slice(0, 3);
export function editorialTitle(kind: Kind, id: number): Title | undefined {
  const programmed = editorial.find(title => title.kind === kind && title.id === id);
  if (programmed) return programmed;
  const entry = universes.flatMap(universe => universe.entries).find(item => item.kind === kind && item.id === id);
  if (!entry) return undefined;
  return { kind, id, name: entry.name, date: entry.compactDate, poster: timelineArt[`${kind}:${id}`]?.poster ?? null,
    backdrop: null, overview: "", genres: [], language: "", countries: [], rating: 0, votes: 0, popularity: 0 } satisfies Title;
}

export function editorialSearch(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return editorial.filter(title => words.every(word => title.name.toLowerCase().includes(word)));
}
