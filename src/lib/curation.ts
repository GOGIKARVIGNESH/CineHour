export const titleNotes = {
  "movie:693134": {
    before: "Dune: Part Two continues directly after Dune (2021). Start with the earlier film for the fall of House Atreides and Paul and Jessica’s flight into the desert.",
    after: "Paul defeats Feyd-Rautha and moves to claim the throne through a political marriage to Princess Irulan. Chani leaves after seeing how he uses the prophecy and consolidates power. The ending leaves the wider conflict open.",
    source: "https://www.warnerbros.com/movies/dune-part-two",
    spoilerSource: "https://www.gamesradar.com/dune-2-ending-explained/",
    prerequisite: 438631,
    trailer: "_YUzQa_1RCE",
  },
  "movie:438631": {
    before: "Start here for Denis Villeneuve’s adaptation. House Atreides is sent to Arrakis, the only source of spice. Follow Paul, Lady Jessica and Duke Leto as the family takes over its new assignment.",
    after: "The film ends after Paul and Jessica win a place among the Fremen. Their decision to continue into the desert leads directly into the second film.",
    source: "https://www.warnerbros.com/movies/dune",
    followUp: 693134,
    trailer: "8g18jFHCLXk",
  },
  "movie:11": {
    before: "This is the first Star Wars film released. Luke, Leia and Han are introduced here, so a first-time viewer can begin with this film.",
    after: "The destruction of the Death Star is a victory for the Rebellion. The struggle continues in The Empire Strikes Back, which opens with the Rebels on the move.",
    source: "https://www.starwars.com/films/star-wars-episode-iv-a-new-hope",
    followUp: 1891,
  },
  "movie:299534": {
    before: "Start with Avengers: Infinity War. Endgame picks up after that story and revisits people and events from across the Infinity Saga.",
    source: "https://www.marvel.com/movies/avengers-endgame",
    prerequisite: 299536,
  },
  "movie:49521": {
    before: "This is the starting point for Henry Cavill’s Superman and the DC Extended Universe. Clark grows up as a human and learns about Krypton during the film.",
    source: "https://www.dc.com/blog/2025/04/14/how-to-watch-superman-s-live-action-movies-in-order",
    followUp: 209112,
  },
} as Record<string, { before: string; after?: string; source: string; spoilerSource?: string; prerequisite?: number; followUp?: number; trailer?: string }>;
