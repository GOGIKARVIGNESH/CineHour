import { lookup } from "node:dns/promises";
import { setTimeout as wait } from "node:timers/promises";

const { TMDB_READ_ACCESS_TOKEN: token, NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = process.env;
if (!token?.trim() || !url || !key) {
  console.error("TMDB and Supabase configuration is required.");
  process.exit(1);
}

async function check(label, endpoint, headers, verify = response => response.ok) {
  try {
    const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(7500) });
    const success = await verify(response);
    console.log(`${label} · HTTP ${response.status}${success ? " · verified" : ""}`);
    if (!success) process.exitCode = 1;
  } catch (error) {
    console.log(`${label} · ${error.cause?.code ?? error.name}`);
    process.exitCode = 1;
  }
}
const auth = { apikey: key };
const tables = {
  cinema_profiles: ["id,display_name,bio,is_public", true],
  cinema_collections: ["id,user_id,name,description,is_public", true],
  cinema_collection_items: ["collection_id,kind,tmdb_id", true],
  cinema_preferences: ["user_id,languages,ranked_movies,ranked_series,release_alerts", false],
  cinema_titles: ["user_id,kind,tmdb_id,saved,watched_at,feedback", false],
  cinema_diary: ["id,user_id,viewed_on", false],
  cinema_episodes: ["user_id,series_id,season,episode", false],
  cinema_people: ["user_id,tmdb_id", false],
  cinema_notifications: ["user_id,event,event_date,region", false],
};
const supabase = Promise.all([
  check("Supabase email Auth settings", new URL("/auth/v1/settings", url), auth,
    async response => response.ok && (await response.json()).external?.email === true),
  ...Object.entries(tables).map(([table, [select, publicReading]]) => {
    const endpoint = new URL(`/rest/v1/${table}?${new URLSearchParams({ select, limit: "0" })}`, url);
    return check(`Supabase anonymous ${table}`, endpoint, auth, async response => {
      if (publicReading) return response.ok && Array.isArray(await response.json());
      const result = await response.json();
      return [401, 403].includes(response.status) && result.code === "42501";
    });
  }),
]);

const endpoints = {
  "Movie search": "/search/movie?query=Interstellar",
  "TV search": "/search/tv?query=The%20Last%20of%20Us",
  "Personality search": "/search/person?query=Denis%20Villeneuve",
  "Discover movies": "/discover/movie?with_original_language=te",
  "Discover TV": "/discover/tv?with_original_language=ko",
  "Trending": "/trending/all/week",
  "Popular": "/movie/popular",
  "Top rated": "/movie/top_rated",
  "Upcoming": "/movie/upcoming",
  "Movie details": "/movie/693134",
  "TV details": "/tv/100088",
  "Credits": "/movie/693134/credits",
  "Images": "/movie/693134/images",
  "Videos and trailers": "/movie/693134/videos",
  "Recommendations": "/movie/693134/recommendations",
  "Similar titles": "/movie/693134/similar",
  "Movie watch providers": "/movie/693134/watch/providers",
  "TV watch providers": "/tv/100088/watch/providers",
  "Movie provider list": "/watch/providers/movie?watch_region=IN",
  "TV provider list": "/watch/providers/tv?watch_region=IN",
  "Supported provider regions": "/watch/providers/regions",
  "Genre catalogue": "/genre/movie/list",
  "Season": "/tv/100088/season/1",
  "Episode": "/tv/100088/season/1/episode/3",
  "Personality filmography": "/person/137427/combined_credits",
};
const platformAddresses = await lookup("api.themoviedb.org", { all: true }).catch(() => []);
console.log(`TMDB system DNS · ${platformAddresses.map(address => `IPv${address.family}`).join(", ") || "no addresses"}`);
const tmdbHeaders = { Authorization: `Bearer ${token.trim()}`, Accept: "application/json" };
const rows = Object.entries(endpoints);
for (let offset = 0; offset < rows.length; offset += 8) {
  await Promise.all(rows.slice(offset, offset + 8).map(([label, endpoint]) =>
    check(`TMDB ${label}`, `https://api.themoviedb.org/3${endpoint}`, tmdbHeaders, async response => {
      if (!response.ok) return false;
      const body = await response.json();
      return typeof body === "object" && body !== null && !Array.isArray(body);
    })));
  if (offset + 8 < rows.length) await wait(100);
}
await supabase;
