import "server-only";
import { z } from "zod";
import { titleKey, type Kind, type Title } from "./catalogue";
import { tvGenre, type Filters } from "./recommend";

const item = z.object({
  id: z.number().int().positive(), media_type: z.string().optional(),
  title: z.string().optional(), name: z.string().optional(),
  release_date: z.string().optional(), first_air_date: z.string().optional(),
  poster_path: z.string().nullish(), backdrop_path: z.string().nullish(), profile_path: z.string().nullish(),
  overview: z.string().nullish(), genre_ids: z.array(z.number()).optional(),
  genres: z.array(z.object({ id: z.number(), name: z.string() })).optional(),
  original_language: z.string().optional(), origin_country: z.array(z.string()).optional(),
  production_countries: z.array(z.object({ iso_3166_1: z.string() })).optional(),
  vote_average: z.number().nullish(), vote_count: z.number().nullish(), popularity: z.number().nullish(),
  runtime: z.number().nullish(), episode_run_time: z.array(z.number()).optional(),
  adult: z.boolean().optional(), tagline: z.string().optional(),
});

const credit = z.object({ id: z.number(), name: z.string(), profile_path: z.string().nullish(), character: z.string().optional(), job: z.string().optional(), department: z.string().optional() });
const credits = z.object({ cast: z.array(credit), crew: z.array(credit) });
const video = z.object({ key: z.string(), name: z.string(), site: z.string(), type: z.string(), official: z.boolean().optional() });
const artwork = z.object({ file_path: z.string() });
const provider = z.object({ provider_id: z.number(), provider_name: z.string(), logo_path: z.string().nullish() });
const providerRegion = z.object({
  link: z.string(),
  flatrate: z.array(provider).optional(), free: z.array(provider).optional(), ads: z.array(provider).optional(),
  rent: z.array(provider).optional(), buy: z.array(provider).optional(),
});
const resultList = z.object({ results: z.array(item), total_pages: z.number().optional(), total_results: z.number().optional() });
const titleDetails = item.extend({
  original_title: z.string().optional(), original_name: z.string().optional(), status: z.string().optional(),
  number_of_seasons: z.number().optional(), number_of_episodes: z.number().optional(), budget: z.number().optional(),
  seasons: z.array(z.object({ id: z.number(), season_number: z.number(), name: z.string(), episode_count: z.number(), air_date: z.string().nullish(), poster_path: z.string().nullish() })).optional(),
  credits: credits.optional(), videos: z.object({ results: z.array(video) }).optional(),
  images: z.object({ posters: z.array(artwork), backdrops: z.array(artwork) }).optional(),
  recommendations: resultList.optional(), similar: resultList.optional(),
  "watch/providers": z.object({ results: z.record(z.string(), providerRegion) }).optional(),
  belongs_to_collection: z.object({ id: z.number(), name: z.string() }).nullish(),
  release_dates: z.object({ results: z.array(z.object({ iso_3166_1: z.string(), release_dates: z.array(z.object({ certification: z.string(), release_date: z.string(), type: z.number() })) })) }).optional(),
  content_ratings: z.object({ results: z.array(z.object({ iso_3166_1: z.string(), rating: z.string() })) }).optional(),
});
const episode = z.object({ id: z.number(), episode_number: z.number(), name: z.string(),
  overview: z.string(), air_date: z.string().nullish(), runtime: z.number().nullish(), still_path: z.string().nullish() });
const personDetails = z.object({
  id: z.number(), name: z.string(), biography: z.string().nullish(), profile_path: z.string().nullish(),
  known_for_department: z.string().nullish(), birthday: z.string().nullish(), deathday: z.string().nullish(),
  place_of_birth: z.string().nullish(),
  combined_credits: z.object({ cast: z.array(item.extend({ character: z.string().optional() })), crew: z.array(item.extend({ job: z.string().optional() })) }).optional(),
});
export type Details = z.infer<typeof titleDetails>;
export type Person = z.infer<typeof personDetails>;
export type ProviderRegion = z.infer<typeof providerRegion>;

export class CatalogueError extends Error {
  constructor(readonly reason: "unavailable" | "not-found" | "configuration") {
    super(reason === "not-found" ? "Title not found." : "The live cinema catalogue is temporarily unavailable.");
  }
}

let retryAfter = 0;
const pendingRequests = new Map<string, Promise<unknown>>();

async function fetchTmdb(endpoint: string, search: string, ttl: number): Promise<unknown> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN?.trim();
  if (!token) throw new CatalogueError("configuration");
  if (Date.now() < retryAfter) throw new CatalogueError("unavailable");
  for (let attempt = 0; attempt < 2; attempt++) {
    let response: Response;
    try {
      response = await fetch(`https://api.themoviedb.org/3${endpoint}?${search}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        next: { revalidate: ttl }, signal: AbortSignal.timeout(attempt ? 3500 : 4500),
      });
    } catch {
      if (!attempt) continue;
      retryAfter = Date.now() + 30000;
      throw new CatalogueError("unavailable");
    }
    if (response.ok) return response.json().catch(() => { throw new CatalogueError("unavailable"); });
    if (response.status === 404) throw new CatalogueError("not-found");
    if (response.status === 401 || response.status === 403) throw new CatalogueError("configuration");
    if (!attempt && (response.status === 429 || response.status >= 500)) {
      const retry = Number(response.headers.get("retry-after") ?? 0);
      if (retry <= 1) {
        await new Promise(resolve => setTimeout(resolve, retry ? retry * 1000 : 250));
        continue;
      }
    }
    if (response.status === 429) retryAfter = Date.now() + 30000;
    throw new CatalogueError("unavailable");
  }
  throw new CatalogueError("unavailable");
}

async function request<T extends z.ZodType>(schema: T, endpoint: string, params: Record<string, string | number | undefined> = {}, ttl = 900): Promise<z.infer<T>> {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined) search.set(key, String(value));
  search.sort();
  const query = search.toString();
  const key = `${ttl}:${endpoint}?${query}`;
  let pending = pendingRequests.get(key);
  if (!pending) {
    if (pendingRequests.size >= 128) throw new CatalogueError("unavailable");
    pending = fetchTmdb(endpoint, query, ttl).finally(() => pendingRequests.delete(key));
    pendingRequests.set(key, pending);
  }
  const result = schema.safeParse(await pending);
  if (!result.success) throw new CatalogueError("unavailable");
  return result.data;
}

export function normalize(data: z.infer<typeof item>, kind: Kind): Title {
  return {
    id: data.id, kind, name: (kind === "movie" ? data.title : data.name) ?? data.name ?? data.title ?? "Untitled",
    date: (kind === "movie" ? data.release_date : data.first_air_date) ?? "",
    poster: data.poster_path ?? null, backdrop: data.backdrop_path ?? null, overview: data.overview ?? "",
    genres: data.genre_ids ?? data.genres?.map(genre => genre.id) ?? [],
    language: data.original_language ?? "", countries: data.origin_country?.length ? data.origin_country : data.production_countries?.map(country => country.iso_3166_1) ?? [],
    rating: data.vote_average ?? 0, votes: data.vote_count ?? 0, popularity: data.popularity ?? 0,
    runtime: (kind === "movie" ? data.runtime : data.episode_run_time?.[0]) || undefined, tagline: data.tagline,
  };
}

function titles(data: z.infer<typeof resultList>, fallback?: Kind) {
  return data.results.flatMap(entry => {
    const kind = entry.media_type ?? fallback;
    return !entry.adult && (kind === "movie" || kind === "tv") ? [normalize(entry, kind)] : [];
  });
}

export const tmdb = {
  async trending(kind: Kind | "all", page = 1) {
    const data = await request(resultList, `/trending/${kind}/week`, { page }, 1800);
    return { titles: titles(data, kind === "all" ? undefined : kind), pages: data.total_pages ?? 1 };
  },
  async discover(kind: Kind, filters: Filters, moodGenres: number[] = [], people: number[] = [], subscriptionIds: number[] = []) {
    const today = new Date().toISOString().slice(0, 10);
    const release = kind === "movie" ? "primary_release_date" : "first_air_date";
    const sort = filters.sort?.startsWith("date.") ? `${release}.${filters.sort.slice(5)}` : filters.sort ?? (filters.mode === "upcoming" ? `${release}.asc` : "popularity.desc");
    const selection = filters.genre ? [filters.genre] : moodGenres;
    const from = filters.from && `${filters.from}-01-01`;
    const to = filters.to && `${filters.to}-12-31`;
    const data = await request(resultList, `/discover/${kind}`, {
      include_adult: "false", include_video: kind === "movie" ? "false" : undefined,
      include_null_first_air_dates: kind === "tv" ? "false" : undefined,
      page: filters.page ?? 1, sort_by: sort, with_original_language: filters.language,
      with_origin_country: filters.country, "vote_average.gte": filters.minRating,
      "vote_count.gte": filters.minVotes ?? (sort === "vote_average.desc" ? 100 : undefined),
      with_genres: selection.length ? [...new Set(selection.map(id => kind === "tv" ? tvGenre(id) : id))].join("|") : undefined,
      [`${release}.gte`]: filters.mode === "upcoming" ? (from && from > today ? from : today) : from || undefined,
      [`${release}.lte`]: to || (filters.mode === "upcoming" ? new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10) : undefined),
      "with_runtime.gte": filters.minRuntime, "with_runtime.lte": filters.maxRuntime,
      with_watch_providers: filters.provider ?? (subscriptionIds.length ? subscriptionIds.join("|") : undefined),
      watch_region: filters.provider || filters.monetization || subscriptionIds.length ? filters.region ?? "IN" : undefined,
      with_watch_monetization_types: filters.monetization ?? (subscriptionIds.length ? "flatrate" : undefined),
      with_people: kind === "movie" && people.length ? people.join("|") : undefined,
    });
    return { titles: titles(data, kind), pages: data.total_pages ?? 1 };
  },
  async search(query: string, page = 1, type: "multi" | Kind | "person" = "multi") {
    const data = await request(resultList, `/search/${type}`, { query, page, include_adult: "false" }, 900);
    const people = data.results.filter(entry => !entry.adult && (entry.media_type === "person" || type === "person")).map(entry => ({
      id: entry.id, name: entry.name ?? "Unnamed", image: entry.profile_path, popularity: entry.popularity ?? 0,
    }));
    return { titles: titles(data, type === "movie" || type === "tv" ? type : undefined), people, pages: data.total_pages ?? 1 };
  },
  title: (kind: Kind, id: number) => request(item, `/${kind}/${id}`, {}, 86400).then(data => normalize(data, kind)),
  details: (kind: Kind, id: number) => request(titleDetails, `/${kind}/${id}`, {
    append_to_response: `credits,videos,images,recommendations,similar,${kind === "movie" ? "release_dates" : "content_ratings"}`,
    include_image_language: "en,null", include_video_language: "en,null",
  }, 10800),
  async related(kind: Kind, id: number) {
    const settled = await Promise.allSettled(["recommendations", "similar"].map(path => request(resultList, `/${kind}/${id}/${path}`, {}, 10800)));
    return [...new Map(settled.flatMap(result => result.status === "fulfilled" ? titles(result.value, kind).map(title => [titleKey(title), title] as const) : [])).values()];
  },
  availability: (kind: Kind, id: number) => request(z.object({ results: z.record(z.string(), providerRegion) }), `/${kind}/${id}/watch/providers`, {}, 3600),
  season: (id: number, season: number) => request(z.object({ name: z.string(), overview: z.string(), episodes: z.array(episode) }), `/tv/${id}/season/${season}`, {}, 10800),
  episode: (id: number, season: number, number: number) => request(episode, `/tv/${id}/season/${season}/episode/${number}`, {}, 10800),
  person: (id: number) => request(personDetails, `/person/${id}`, { append_to_response: "combined_credits" }, 10800),
  people: (page = 1) => request(resultList, "/person/popular", { page }, 3600).then(data => ({
    people: data.results.filter(entry => !entry.adult).map(entry => ({ id: entry.id, name: entry.name ?? "Unnamed", image: entry.profile_path })),
    pages: data.total_pages ?? 1,
  })),
  collection: (id: number) => request(z.object({ name: z.string(), overview: z.string(), parts: z.array(item) }), `/collection/${id}`, {}, 86400),
  languages: () => request(z.array(z.object({ iso_639_1: z.string(), english_name: z.string() })), "/configuration/languages", {}, 86400),
  countries: () => request(z.array(z.object({ iso_3166_1: z.string(), english_name: z.string() })), "/configuration/countries", {}, 86400),
  genres: (kind: Kind) => request(z.object({ genres: z.array(z.object({ id: z.number(), name: z.string() })) }), `/genre/${kind}/list`, {}, 86400),
  providers: (kind: Kind, region: string) => request(z.object({ results: z.array(provider) }), `/watch/providers/${kind}`, { watch_region: region }, 86400),
  watchRegions: () => request(z.object({ results: z.array(z.object({ iso_3166_1: z.string(), english_name: z.string() })) }), "/watch/providers/regions", {}, 86400),
  configuration: () => request(z.object({ images: z.object({ secure_base_url: z.string() }) }), "/configuration", {}, 86400),
};

export async function mapBatches<T, U>(items: T[], size: number, mapper: (item: T) => Promise<U>) {
  const results: PromiseSettledResult<U>[] = [];
  for (let start = 0; start < items.length; start += size) {
    results.push(...await Promise.allSettled(items.slice(start, start + size).map(mapper)));
  }
  return results;
}

export function availabilityLink(link: string | undefined, kind: Kind, id: number, region: string) {
  if (link) {
    try {
      const parsed = new URL(link);
      if (parsed.protocol === "https:" && ["www.themoviedb.org", "themoviedb.org"].includes(parsed.hostname)) return parsed.href;
    } catch { /* Use the documented title destination below. */ }
  }
  return `https://www.themoviedb.org/${kind}/${id}/watch?locale=${region}`;
}
