const { TMDB_READ_ACCESS_TOKEN: token, NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = process.env;

async function check(label, endpoint, headers, verify) {
  try {
    const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(12000) });
    const data = await response.json();
    const success = response.ok && verify(data);
    console.log(`${label}: HTTP ${response.status}${success ? " (verified)" : ""}`);
    if (!success) process.exitCode = 1;
  } catch (error) {
    console.log(`${label}: ${error.cause?.code ?? error.name}`);
    process.exitCode = 1;
  }
}

const tmdb = { Authorization: `Bearer ${token}` };
await Promise.all([
  check("TMDB trending", "https://api.themoviedb.org/3/trending/movie/week", tmdb, data => data.results?.length > 0),
  check("TMDB feature", "https://api.themoviedb.org/3/movie/693134", tmdb, data => data.id === 693134 && Boolean(data.backdrop_path)),
  check("TMDB TV season", "https://api.themoviedb.org/3/tv/100088/season/1", tmdb, data => data.episodes?.length > 0),
  check("Supabase Auth", new URL("/auth/v1/settings", url), { apikey: key }, data => data.external?.email === true),
  check("Supabase public API", new URL("/rest/v1/cinema_profiles?select=id&is_public=eq.true&limit=0", url), { apikey: key }, Array.isArray),
]);
