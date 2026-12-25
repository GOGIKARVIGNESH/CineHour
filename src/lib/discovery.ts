import "server-only";
import { editorial, editorialSearch } from "./editorial";
import { titleKey, type Kind, type Title } from "./catalogue";
import { effectiveFilters, eligible, moods, parseQuery, rankTitles, tvGenre, type Filters, type Taste } from "./recommend";
import { mapBatches, tmdb, type ProviderRegion } from "./tmdb";
import { keyToTitle } from "./library";

const kinds = (filters: Filters): Kind[] => filters.kind && filters.kind !== "all" ? [filters.kind] : ["movie", "tv"];
const monetizations = ["flatrate", "free", "ads", "rent", "buy"] as const;

export function matchesProvider(region: ProviderRegion | undefined, filters: Filters) {
  if (!region) return false;
  const lists = filters.monetization ? [filters.monetization] : monetizations;
  return lists.some(list => region[list]?.some(provider => !filters.provider || provider.provider_id === filters.provider));
}

function sortTitles(items: Title[], filters: Filters) {
  const sorted = [...items];
  switch (filters.sort) {
    case "date.asc": return sorted.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
    case "date.desc": return sorted.sort((a, b) => b.date.localeCompare(a.date));
    case "vote_average.desc": return sorted.sort((a, b) => b.rating - a.rating || b.votes - a.votes);
    default: return sorted.sort((a, b) => (filters.mode === "upcoming" ? a.date.localeCompare(b.date) : b.popularity - a.popularity));
  }
}

export async function browse(filters: Filters) {
  const selected = effectiveFilters({}, filters);
  if (selected.sort === "vote_average.desc") selected.minVotes ??= 100;
  const results = await Promise.allSettled(kinds(selected).map(kind =>
    selected.mode === "trending" && !selected.provider && !selected.monetization ? tmdb.trending(kind, selected.page) : tmdb.discover(kind, selected)));
  const hadError = results.some(result => result.status === "rejected");
  const allFailed = results.every(result => result.status === "rejected");
  const data = results.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
  const latest = new Date().toISOString().slice(0, 10);
  const source = allFailed && !selected.provider && !selected.monetization && (selected.page ?? 1) === 1
    ? editorial.filter(title => selected.mode !== "upcoming" || title.date >= latest)
    : data.flatMap(result => result.titles);
  const needsDetails = !allFailed && (selected.maxRuntime || selected.minRuntime || selected.country);
  const candidates = needsDetails ? await withDetails(source.slice(0, 24)) : source;
  return { titles: sortTitles(candidates.filter(title => eligible(title, selected)), selected), pages: Math.max(1, ...data.map(result => result.pages)), hadError, allFailed };
}

const withDetails = async (titles: Title[], credits = false) => {
  const results = await mapBatches(titles, 8, async title => {
    if (credits) {
      const detail = await tmdb.details(title.kind, title.id);
      return { ...title, runtime: title.kind === "movie" ? detail.runtime ?? undefined : detail.episode_run_time?.[0],
        countries: detail.origin_country?.length ? detail.origin_country : detail.production_countries?.map(country => country.iso_3166_1) ?? title.countries,
        people: [...detail.credits?.cast ?? [], ...detail.credits?.crew ?? []].map(person => person.id) };
    }
    return tmdb.title(title.kind, title.id);
  });
  return results.map((result, index) => result.status === "fulfilled" ? result.value : titles[index]);
};

export async function recommendations(explicit: Filters, taste: Taste = {}) {
  const parsed = parseQuery(explicit.q ?? "");
  const filters = effectiveFilters(parsed.filters, { ...(taste.region && { region: taste.region }), ...explicit });
  const subscriptionIds = filters.subscriptions ? taste.providers ?? [] : [];
  if (filters.subscriptions && !subscriptionIds.length) {
    parsed.notes.push("Save streaming services in your profile or choose a specific provider in the filters.");
    return { ranked: [], filters, parsed, hadError: false, allFailed: false, pages: 1 };
  }
  if (filters.unwatched && !taste.watched?.length && !taste.feedback) parsed.notes.push("Watched-title filtering uses viewing history and feedback saved to your account.");
  if (filters.subscriptions) filters.monetization ??= "flatrate";
  const moodGenres = moods.filter(mood => filters.mood?.includes(mood.key)).flatMap(mood => mood.genres);
  const allTasks = kinds(filters).map(kind => tmdb.discover(kind, filters, moodGenres, [], subscriptionIds));
  const initial = await Promise.allSettled(allTasks);
  const allFailed = initial.every(result => result.status === "rejected");
  const hadError = initial.some(result => result.status === "rejected");
  const live = initial.flatMap(result => result.status === "fulfilled" ? result.value.titles.slice(0, 15) : []);
  const pages = Math.max(1, ...initial.flatMap(result => result.status === "fulfilled" ? [result.value.pages] : []));
  let referenceName: string | undefined;
  let related: Title[] = [];
  if (!allFailed) {
    if (parsed.reference) {
      const found = await tmdb.search(parsed.reference).catch(() => null);
      const seed = found?.titles.find(item => item.name.toLowerCase() === parsed.reference?.toLowerCase());
      if (seed) {
        referenceName = seed.name;
        related = await tmdb.related(seed.kind, seed.id);
      } else parsed.notes.push(`No exact catalogue match for “${parsed.reference}”. Try its full title.`);
    } else {
      const seeds = [...new Set(taste.favorites ?? [])].slice(0, 2).flatMap(key => keyToTitle(key) ?? []);
      const results = await Promise.allSettled(seeds.map(seed => tmdb.related(seed.kind, seed.tmdb_id)));
      related = results.flatMap(result => result.status === "fulfilled" ? result.value.slice(0, 6) : []);
    }
    if (taste.people?.length && !parsed.reference) {
      const followed = await Promise.allSettled([
        ...(filters.kind !== "tv" ? [tmdb.discover("movie", filters, moodGenres, taste.people.slice(0, 6)).then(result => result.titles.slice(0, 7))] : []),
        ...(filters.kind !== "movie" ? [tmdb.person(taste.people[0]).then(person => [...person.combined_credits?.cast ?? [], ...person.combined_credits?.crew ?? []]
          .filter(entry => entry.media_type === "tv" && !entry.adult)
          .sort((a, b) => (b.vote_count ?? 0) - (a.vote_count ?? 0)).slice(0, 5)
          .map(entry => ({ ...entry, people: [taste.people![0]] }))
          .map(entry => ({
            id: entry.id, kind: "tv" as const, name: entry.name ?? "Untitled", date: entry.first_air_date ?? "",
            poster: entry.poster_path ?? null, backdrop: entry.backdrop_path ?? null, overview: entry.overview ?? "",
            genres: entry.genre_ids ?? [], language: entry.original_language ?? "", countries: entry.origin_country ?? [],
            rating: entry.vote_average ?? 0, votes: entry.vote_count ?? 0, popularity: entry.popularity ?? 0, people: entry.people,
          })))] : []),
      ]);
      followed.forEach(result => { if (result.status === "fulfilled") live.unshift(...result.value); });
    }
    if (!filters.language && taste.languages?.length && !parsed.reference) {
      const preferred = await tmdb.discover(filters.kind === "tv" ? "tv" : "movie", { ...filters, language: taste.languages[0] }, moodGenres).catch(() => null);
      if (preferred) live.unshift(...preferred.titles.slice(0, 6));
    }
  } else if (parsed.reference) {
    const seed = editorialSearch(parsed.reference).find(item => item.name.toLowerCase() === parsed.reference?.toLowerCase());
    if (seed) {
      referenceName = seed.name;
      filters.mood ??= seed.genres.includes(878) ? ["mind"] : undefined;
      filters.genre ??= seed.genres[0];
    }
    parsed.notes.push("Live similar-title data is unavailable. Any matches shown use the editorial selection.");
  }
  const relatedKeys = new Set(related.map(titleKey));
  const editorialMatches = filters.provider || filters.monetization || (filters.page ?? 1) > 1 ? [] : editorial;
  const candidates = [...new Map((allFailed ? editorialMatches : [...related, ...live]).map(title => [titleKey(title), title])).values()]
    .filter(title => !referenceName || title.name.toLowerCase() !== referenceName.toLowerCase())
    .filter(title => !allFailed || !moodGenres.length || Boolean(filters.genre) ||
      moodGenres.some(genre => title.genres.includes(title.kind === "tv" ? tvGenre(genre) : genre)));
  const enrich = !allFailed && (filters.maxRuntime || filters.minRuntime || filters.country || taste.people?.length);
  const pool = enrich ? await withDetails(candidates.slice(0, 25), Boolean(taste.people?.length)) : candidates;
  const providerMatched = new Set<string>();
  const preferredProviderMatched = new Set<string>();
  if (!allFailed && (filters.provider || filters.monetization || taste.providers?.length)) {
    const results = await mapBatches(pool.slice(0, filters.provider || filters.subscriptions ? 24 : 12), 8, async title => {
      const availability = await tmdb.availability(title.kind, title.id);
      const region = availability.results[filters.region ?? "IN"];
      if (matchesProvider(region, filters)) providerMatched.add(titleKey(title));
      if (taste.providers?.some(provider => matchesProvider(region, { provider, monetization: filters.subscriptions ? filters.monetization : "flatrate" }))) {
        preferredProviderMatched.add(titleKey(title));
      }
    });
    if (results.some(result => result.status === "rejected")) parsed.notes.push("Some provider details could not be verified.");
  }
  const ranked = rankTitles(pool.filter(title => (!filters.monetization || providerMatched.has(titleKey(title)))
    && (!filters.subscriptions || preferredProviderMatched.has(titleKey(title)))), filters, taste, {
    exclusions: parsed.exclusions, related: relatedKeys, reference: referenceName, providerMatched, preferredProviderMatched,
  });
  return { ranked, filters, parsed, hadError, allFailed, pages };
}
