import { describe, expect, it } from "vitest";
import { imagePath, titleKey, titlePath, type Title } from "../src/lib/catalogue";
import { effectiveFilters, eligible, moods, parseQuery, queryString, rankTitles, readFilters } from "../src/lib/recommend";
import { challengeProgress, viewingStats } from "../src/lib/stats";

const movie: Title = { kind: "movie", id: 10, name: "Sample film", date: "1996-01-10", poster: null,
  backdrop: null, overview: "An investigation turns into a journey.", genres: [35, 9648], language: "te",
  countries: ["IN"], rating: 7.6, votes: 900, popularity: 14, runtime: 101 };

describe("moods and structured discovery", () => {
  it("covers the complete mood list and puts related genres in the right formats", () => {
    expect(moods).toHaveLength(15);
    expect(moods.find(mood => mood.key === "mind")?.genres).toContain(878);
    expect(eligible({ ...movie, kind: "tv", genres: [10765] }, { genre: 878 })).toBe(true);
  });
  it("parses original language, strict runtime, distinct formats and providers", () => {
    expect(parseQuery("Something light-hearted in Telugu under two hours").filters).toMatchObject({ language: "te", maxRuntime: 119, mood: ["uplifting"] });
    expect(parseQuery("A short comedy series").filters).toMatchObject({ kind: "tv", genre: 35, maxRuntime: 30 });
    expect(parseQuery("A feel-good movie available on Prime Video").filters).toMatchObject({ provider: 119, kind: "movie" });
    expect(parseQuery("A thriller available on my streaming services").filters).toMatchObject({ subscriptions: "1", genre: 53 });
    expect(effectiveFilters({ kind: "tv" }, { kind: "all" }).kind).toBe("tv");
    expect(parseQuery("A rated 8/10 French thriller from France in the 1990s").filters).toMatchObject({ minRating: 8, country: "FR", language: "fr", genre: 53, from: 1990, to: 1999 });
    expect(parseQuery("Something like Interstellar.").reference).toBe("Interstellar");
  });
  it("handles exclusions and labels unsupported content preferences", () => {
    const parsed = parseQuery("A mind-bending thriller without too much violence");
    expect(parsed.notes).toHaveLength(1);
    expect(parsed.filters.genre).toBe(53);
    expect(parseQuery("A comedy without horror").exclusions).toEqual([27]);
    expect(parseQuery("Tell me something peculiar").recognized).toBe(false);
  });
  it("validates query inputs, discards unknown keys and round-trips the viable filters", () => {
    const selected = readFilters({ q: "film", language: "te", maxRuntime: "-1", minRating: "32", mode: "gems",
      mood: ["laugh", "missing", "mind"], toString: "unsafe", page: "4" });
    expect(selected).toEqual({ q: "film", language: "te", mood: ["laugh", "mind"], page: 4, mode: "gems" });
    expect(queryString(selected)).toContain("mood=laugh&mood=mind");
    expect(effectiveFilters({ language: "te" }, { language: "ml", mode: "gems", provider: 119 }))
      .toMatchObject({ language: "ml", minVotes: 150, minRating: 7, maxPopularity: 45, region: "IN" });
  });
});

describe("recommendation matching", () => {
  it("applies hard constraints and rejects unknown runtime for a time window", () => {
    expect(eligible(movie, { kind: "movie", genre: 35, maxRuntime: 101, country: "IN", from: 1990, to: 1999, minVotes: 150 })).toBe(true);
    expect(eligible(movie, { maxRuntime: 100 })).toBe(false);
    expect(eligible({ ...movie, runtime: undefined }, { maxRuntime: 120 })).toBe(false);
    expect(eligible(movie, { language: "ja" })).toBe(false);
    expect(eligible(movie, {}, {}, [35])).toBe(false);
  });
  it("requires verified provider data and explains the exact filters", () => {
    expect(rankTitles([movie], { provider: 119 })).toEqual([]);
    const result = rankTitles([movie], { provider: 119, region: "IN", maxRuntime: 105, language: "te" }, {}, { providerMatched: new Set([titleKey(movie)]) });
    expect(result[0].reasons).toContain("Original audio in Telugu");
    expect(result[0].reasons).toContain("Listed on Prime Video in India");
    expect(result[0].reasons.join(" ")).toContain("101 min");
  });
  it("ranks by matching taste and avoids duplicate rows without conflating movies and series", () => {
    const tv = { ...movie, kind: "tv" as const, language: "ko", rating: 8.5 };
    const result = rankTitles([tv, movie, movie], { mood: ["laugh"] }, { languages: ["te"], genres: [35] });
    expect(result).toHaveLength(2);
    expect(result[0].title).toEqual(movie);
    expect(result[0].reasons).toContain("Includes a genre you saved");
  });
  it("separates permanent rejections, temporary rejections and already-watched titles", () => {
    const now = Date.parse("2026-01-02T12:00:00Z");
    const item = (value: "today" | "negative" | "seen", time: string) => ({ feedback: { [titleKey(movie)]: { value, time } } });
    expect(eligible(movie, {}, item("today", "2026-01-02T00:00:00Z"), [], now)).toBe(false);
    expect(eligible(movie, {}, item("today", "2026-01-01T00:00:00Z"), [], now)).toBe(true);
    expect(eligible(movie, {}, item("negative", "2026-01-01T00:00:00Z"), [], now)).toBe(false);
    expect(eligible(movie, {}, item("seen", "2026-01-01T00:00:00Z"), [], now)).toBe(true);
    expect(eligible(movie, { unwatched: "1" }, item("seen", "2026-01-01T00:00:00Z"), [], now)).toBe(false);
  });
});

describe("library statistics and utilities", () => {
  it("counts real viewings separately from unique titles and estimates movie runtime from known data", () => {
    const key = titleKey(movie);
    const catalogue = new Map([[key, movie]]);
    const stats = viewingStats([{ key, date: "2026-03-01" }, { key, date: "2026-04-01" },
      { key: "movie:42", date: "2026-04-01" }, { key, date: "2025-03-01" }], catalogue, 2026);
    expect(stats).toMatchObject({ watched: 3, unique: 2, known: 2, minutes: 202, measured: 2, countries: 1, languages: [["Telugu", 2]] });
    expect(stats.months).toEqual([["2026-03", 1], ["2026-04", 2]]);
  });
  it("deduplicates challenge progress and rejects unsafe image paths", () => {
    expect(challengeProgress([movie, movie])[0].count).toBe(1);
    expect(titlePath("tv", 10)).toBe("/series/10");
    expect(imagePath("//random.example/secret.jpg")).toBeUndefined();
    expect(imagePath("/still.jpg", "w500")).toBe("https://image.tmdb.org/t/p/w500/still.jpg");
  });
});
