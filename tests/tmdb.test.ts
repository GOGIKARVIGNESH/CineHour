import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
import { normalize, tmdb } from "../src/lib/tmdb";

const fetchMock = vi.fn<typeof fetch>();
beforeEach(() => {
  vi.stubEnv("TMDB_READ_ACCESS_TOKEN", "test-only");
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("TMDB endpoint contracts with synthetic responses", () => {
  it("deduplicates overlapping availability reads for the same title", async () => {
    fetchMock.mockResolvedValue(Response.json({ results: { IN: { link: "https://www.themoviedb.org/movie/12/watch?locale=IN",
      flatrate: [{ provider_id: 119, provider_name: "Prime Video" }] } } }));
    const responses = await Promise.all([tmdb.availability("movie", 12), tmdb.availability("movie", 12)]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(responses[0].results.IN.flatrate?.[0].provider_id).toBe(119);
    expect(responses[1]).toEqual(responses[0]);
  });
  it("passes pagination, date, original language and provider constraints to Discover", async () => {
    fetchMock.mockResolvedValue(Response.json({ total_pages: 4, results: [{
      id: 12, title: "Fixture", original_language: "ta", release_date: "2014-01-15", genre_ids: [35], adult: false,
    }, { id: 13, title: "Excluded Fixture", adult: true }] }));
    const result = await tmdb.discover("movie", { genre: 35, language: "ta", page: 2, from: 2010, to: 2016, provider: 119, region: "IN", monetization: "flatrate", sort: "date.desc" });
    const [url, request] = fetchMock.mock.calls[0];
    const parsed = new URL(String(url));
    expect(parsed.origin).toBe("https://api.themoviedb.org");
    expect(parsed.pathname).toBe("/3/discover/movie");
    expect(parsed.searchParams.get("primary_release_date.gte")).toBe("2010-01-01");
    expect(parsed.searchParams.get("primary_release_date.lte")).toBe("2016-12-31");
    expect(parsed.searchParams.get("with_watch_providers")).toBe("119");
    expect(parsed.searchParams.get("watch_region")).toBe("IN");
    expect(parsed.searchParams.get("with_original_language")).toBe("ta");
    expect(parsed.searchParams.get("page")).toBe("2");
    expect((request?.headers as Record<string, string>).Authorization).toBe("Bearer test-only");
    expect(result.titles).toHaveLength(1);
    expect(result.pages).toBe(4);
  });
  it("separates people and series results and preserves missing metadata", async () => {
    fetchMock.mockResolvedValue(Response.json({ results: [
      { id: 14, media_type: "person", name: "Fixture Person", profile_path: null },
      { id: 15, media_type: "tv", name: "Fixture Series", poster_path: null, vote_average: null },
    ] }));
    const results = await tmdb.search("fixture");
    expect(results.people.map(person => person.name)).toEqual(["Fixture Person"]);
    expect(results.titles[0]).toMatchObject({ kind: "tv", name: "Fixture Series", poster: null, votes: 0 });
  });
  it("validates the response and recognizes a genuine not-found response", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ inconsistent: true })).mockResolvedValueOnce(new Response(null, { status: 404 }));
    await expect(tmdb.search("invalid fixture")).rejects.toMatchObject({ reason: "unavailable" });
    await expect(tmdb.title("movie", 123)).rejects.toMatchObject({ reason: "not-found" });
    expect(normalize({ id: 15, name: "Fixture Series", episode_run_time: [43], origin_country: ["IN"] }, "tv"))
      .toMatchObject({ countries: ["IN"], runtime: 43 });
  });
});
