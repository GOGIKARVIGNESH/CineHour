const firstSeason = {
  name: "Season 1",
  overview: "Joel and Ellie cross a fractured United States after a fungal outbreak.",
  source: "https://www.hbo.com/the-last-of-us/season-1",
  episodes: [
    ["When You’re Lost in the Darkness", "A family faces the early hours of the outbreak. Years later, a new assignment puts Joel in Ellie’s path."],
    ["Infected", "Joel, Tess and Ellie make their way through the remains of Boston."],
    ["Long, Long Time", "The story turns to two people who build a life together in the years after the outbreak."],
    ["Please Hold to My Hand", "A detour forces Joel and Ellie to navigate a city under the control of a resistance movement."],
    ["Endure and Survive", "Joel and Ellie make a temporary alliance with two brothers who are also trying to leave the city."],
    ["Kin", "Joel searches for Tommy and weighs how to continue the journey."],
    ["Left Behind", "Ellie remembers a night that changed the course of her life."],
    ["When We Are in Need", "Ellie looks for supplies and encounters a group of survivors with its own priorities."],
    ["Look for the Light", "Joel and Ellie approach their destination and face the consequences of the journey."],
  ].map(([name, overview], index) => ({ id: index + 1, episode_number: index + 1, name, overview, air_date: null, runtime: null, still_path: null })),
};

export function editorialSeason(series: number, season: number) {
  return series === 100088 && season === 1 ? firstSeason : null;
}
