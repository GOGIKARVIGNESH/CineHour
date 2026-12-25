import { z } from "zod";
import { countries, genres, languageName, languages, providers, titleKey, yearOf, type Title } from "./catalogue";

export const moods = [
  { key: "uplifting", label: "Something uplifting", short: "Uplifting", icon: "sun", genres: [35, 10751, 16], keywords: ["feel good", "heartwarming", "hope"], words: /uplifting|feel[ -]good|light[ -]hearted/ },
  { key: "laugh", label: "A good laugh", short: "A good laugh", icon: "smile", genres: [35], keywords: ["satire", "buddy comedy"], words: /laugh|funny|comedy/ },
  { key: "emotional", label: "An emotional story", short: "Emotional", icon: "waves", genres: [18, 10749], keywords: ["grief", "family relationships"], words: /emotional|tearjerker|moving/ },
  { key: "adrenaline", label: "An adrenaline rush", short: "Adrenaline", icon: "zap", genres: [28, 53, 10759], keywords: ["chase", "heist"], words: /adrenaline|fast[ -]paced/ },
  { key: "romance", label: "A little romance", short: "Romance", icon: "heart", genres: [10749, 18], keywords: ["falling in love", "first love"], words: /romance|romantic|love story/ },
  { key: "mind", label: "Something mind-bending", short: "Mind-bending", icon: "brain", genres: [878, 9648, 53, 10765], keywords: ["time travel", "alternate reality", "parallel universe"], words: /mind[ -]bend|thought[ -]provoking/ },
  { key: "comfort", label: "A comforting watch", short: "Comforting", icon: "coffee", genres: [10751, 35, 16], keywords: ["friendship", "cozy"], words: /comfort|cozy|cosy/ },
  { key: "escape", label: "An escape from reality", short: "Escapist", icon: "moon", genres: [14, 878, 12, 10765], keywords: ["magic", "space travel"], words: /escape|escapis/ },
  { key: "nostalgia", label: "Something nostalgic", short: "Nostalgic", icon: "tape", genres: [18, 35, 10751], keywords: ["coming of age", "childhood"], words: /nostalgi/ },
  { key: "suspense", label: "Something suspenseful", short: "Suspenseful", icon: "eye", genres: [53, 9648, 80, 27], keywords: ["investigation", "conspiracy"], words: /suspense|tense/ },
  { key: "motivation", label: "A motivational story", short: "Motivational", icon: "flame", genres: [18, 36, 99], keywords: ["underdog", "inspiration"], words: /motivat|inspir/ },
  { key: "adventure", label: "Something adventurous", short: "Adventure", icon: "compass", genres: [12, 28, 10759], keywords: ["expedition", "journey"], words: /adventur|expedition/ },
  { key: "dark", label: "Something dark and intense", short: "Dark and intense", icon: "moon", genres: [80, 53, 27], keywords: ["revenge", "noir"], words: /dark|intense/ },
  { key: "peace", label: "Something peaceful", short: "Peaceful", icon: "leaf", genres: [99, 16, 10751], keywords: ["nature", "slice of life"], words: /peaceful|calm|relax/ },
  { key: "surprise", label: "Surprise me", short: "Surprise me", icon: "shuffle", genres: [], keywords: [], words: /surprise/ },
];

const bounded = (min: number, max: number) => z.coerce.number().int().min(min).max(max).optional();
export const filtersSchema = z.object({
  q: z.string().trim().max(180).optional(),
  kind: z.enum(["movie", "tv", "all"]).optional(),
  mood: z.array(z.string()).max(5).optional(),
  genre: bounded(1, 99999), language: z.string().regex(/^[a-z]{2,3}$/).optional(),
  country: z.string().regex(/^[A-Z]{2}$/).optional(), region: z.string().regex(/^[A-Z]{2}$/).optional(),
  from: bounded(1870, 2100), to: bounded(1870, 2100), maxRuntime: bounded(1, 1000), minRuntime: bounded(1, 1000),
  minRating: z.coerce.number().min(0).max(10).optional(), minVotes: bounded(0, 1000000),
  maxPopularity: z.coerce.number().positive().max(1000).optional(), provider: bounded(1, 100000),
  monetization: z.enum(["flatrate", "free", "ads", "rent", "buy"]).optional(),
  sort: z.enum(["popularity.desc", "vote_average.desc", "date.desc", "date.asc"]).optional(),
  page: bounded(1, 100), mode: z.enum(["trending", "upcoming", "classics", "gems", "roulette"]).optional(),
  unwatched: z.literal("1").optional(),
  subscriptions: z.literal("1").optional(),
});
export type Filters = z.infer<typeof filtersSchema>;
export type Query = Record<string, string | string[] | undefined>;
export type Feedback = "loved" | "liked" | "seen" | "negative" | "today";
export const feedbackChoices = {
  loved: "Loved it", liked: "Liked it", seen: "Already watched", negative: "Not interested", today: "Not in the mood today",
};

export function readFilters(query: Query): Filters {
  const selected: Filters = {};
  for (const [key, value] of Object.entries(query)) {
    if (!Object.hasOwn(filtersSchema.shape, key) || !value) continue;
    const schema = filtersSchema.shape[key as keyof Filters];
    const input = key === "mood" ? (Array.isArray(value) ? value : [value]).filter(key => moods.some(mood => mood.key === key)).slice(0, 5) : Array.isArray(value) ? value[0] : value;
    if (!input) continue;
    const result = schema.safeParse(input);
    if (result.success) Object.assign(selected, { [key]: result.data });
  }
  return selected;
}

export function queryString(filters: Filters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const search = params.toString();
  return search ? `?${search}` : "";
}

const genreTerms: [RegExp, number][] = [
  [/sci[ -]fi|science fiction/, 878], [/rom[ -]?com|comedy|funny/, 35], [/thriller/, 53],
  [/action/, 28], [/documentar/, 99], [/horror|scary/, 27], [/mystery/, 9648], [/fantasy/, 14],
  [/animation|anime|animated/, 16], [/romance|romantic/, 10749], [/drama/, 18],
  [/crime|detective/, 80], [/western/, 37], [/adventure/, 12], [/family/, 10751],
];
const wordMinutes: Record<string, number> = { half: 0.5, one: 1, two: 2, three: 3, four: 4 };

export function parseQuery(raw: string) {
  const text = raw.toLowerCase().replace(/[’]/g, "'");
  const filters: Filters = {};
  const reference = raw.match(/(?:something like|similar to|movies? like|shows? like)\s+["“]?(.+?)["”.!?]*$/i)?.[1]?.trim();
  const exclusions = genreTerms.filter(([term]) => new RegExp(`(?:no|without|exclude)\\s+(?:any\\s+)?(?:${term.source})`).test(text)).map(([, id]) => id);
  const notes: string[] = [];
  if (/violence|gore|nudity|profanity|dubbed/.test(text)) notes.push("The catalogue cannot verify violence, gore, language, nudity or dubbed audio. Check the title’s advisory or your streaming service.");
  if (!reference) {
    filters.language = Object.keys(languages).find(code => new RegExp(`\\b${languages[code].toLowerCase()}\\b`).test(text));
    filters.genre = genreTerms.find(([term, id]) => !exclusions.includes(id) && term.test(text))?.[1];
    filters.mood = moods.filter(mood => mood.words.test(text)).map(mood => mood.key).slice(0, 5);
    if (!filters.mood.length) delete filters.mood;
    if (/\b(series|tv|shows?|sitcom)\b/.test(text)) filters.kind = "tv";
    else if (/\b(films?|movies?)\b/.test(text)) filters.kind = "movie";
    filters.country = Object.keys(countries).find(code => new RegExp(`\\b(?:from|made in|produced in) ${countries[code].toLowerCase()}\\b`).test(text));
    const runtime = text.match(/(under|less than|up to|at most|over|more than|at least|within|max|min)\s+(\d+(?:\.\d+)?|half|one|two|three|four)\s*[- ]?(hours?|hrs?|minutes?|mins?|h\b|m\b)/);
    if (runtime) {
      const minutes = Math.round((wordMinutes[runtime[2]] ?? Number(runtime[2])) * (/^h/.test(runtime[3]) ? 60 : 1));
      if (minutes > 0 && minutes <= 1000) {
        if (/^over|more than|at least|min/.test(runtime[1])) filters.minRuntime = minutes + (/^over|more than/.test(runtime[1]) ? 1 : 0);
        else filters.maxRuntime = Math.max(1, minutes - (/under|less than/.test(runtime[1]) ? 1 : 0));
      }
    } else if (/\b(short|quick)\b/.test(text)) filters.maxRuntime = filters.kind === "tv" ? 30 : 90;
    for (const [id, name] of Object.entries(providers)) {
      if (text.includes(name.toLowerCase()) || (id === "119" && /amazon prime/.test(text))) {
        filters.provider = Number(id);
        break;
      }
    }
    const range = text.match(/\b((?:19|20)\d{2})\s*(?:-|–|to|through)\s*((?:19|20)\d{2})\b/);
    const year = text.match(/\b((?:19|20)\d{2})(s)?\b/);
    const shortDecade = text.match(/\b([2-9]0)s\b/);
    if (range) [filters.from, filters.to] = [Number(range[1]), Number(range[2])];
    else if (year) {
      if (/\b(before|pre[- ])/.test(text)) filters.to = Number(year[1]) - 1;
      else if (/\b(after|since)\b/.test(text)) filters.from = Number(year[1]) + (/\bafter\b/.test(text) ? 1 : 0);
      else [filters.from, filters.to] = [Number(year[1]), Number(year[1]) + (year[2] ? 9 : 0)];
    } else if (shortDecade) [filters.from, filters.to] = [1900 + Number(shortDecade[1]), 1909 + Number(shortDecade[1])];
    const rating = text.match(/(?:rating|rated|over|above|at least)\s*(?:of\s*)?(\d(?:\.\d+)?|10)\s*(?:\/\s*10|stars?\b|\+|$)/);
    if (rating && Number(rating[1]) <= 10) filters.minRating = Number(rating[1]);
    if (/underrated|hidden gem|lesser[ -]known/.test(text)) filters.mode = "gems";
    if (/unwatched|haven't (?:seen|watched)|have not (?:seen|watched)/.test(text)) filters.unwatched = "1";
    if (/my (?:streaming services|streaming subscriptions|subscriptions|platforms)/.test(text)) filters.subscriptions = "1";
    if (/satisfying ending|happy ending|without spoilers/.test(text)) notes.push("The catalogue cannot reliably filter how a story ends.");
  }
  const recognized = Boolean(reference || exclusions.length || Object.values(filters).some(value => value !== undefined));
  return { filters, reference, exclusions, notes, recognized };
}

export function tvGenre(id: number) {
  return ({ 28: 10759, 12: 10759, 878: 10765, 14: 10765, 53: 9648, 10752: 10768 } as Record<number, number>)[id] ?? id;
}

export type Taste = {
  languages?: string[]; genres?: number[]; countries?: string[]; eras?: number[];
  providers?: number[]; region?: string; people?: number[]; watched?: string[];
  feedback?: Record<string, { value: Feedback; time: string }>;
  favorites?: string[];
};

export function eligible(title: Title, filters: Filters, taste: Taste = {}, exclusions: number[] = [], now = Date.now()) {
  const year = Number(yearOf(title.date));
  const key = titleKey(title);
  const feedback = taste.feedback?.[key];
  if (feedback?.value === "negative" || (feedback?.value === "today" && now - Date.parse(feedback.time) < 86400000)) return false;
  return (
    (!filters.kind || filters.kind === "all" || title.kind === filters.kind) &&
    (!filters.genre || title.genres.includes(title.kind === "tv" ? tvGenre(filters.genre) : filters.genre)) &&
    (!filters.language || title.language === filters.language) &&
    (!filters.country || title.countries.includes(filters.country)) &&
    (!filters.from || year >= filters.from) && (!filters.to || (year > 0 && year <= filters.to)) &&
    (!filters.maxRuntime || (title.runtime !== undefined && title.runtime <= filters.maxRuntime)) &&
    (!filters.minRuntime || (title.runtime !== undefined && title.runtime >= filters.minRuntime)) &&
    (!filters.minRating || title.rating >= filters.minRating) && (!filters.minVotes || title.votes >= filters.minVotes) &&
    (!filters.maxPopularity || title.popularity <= filters.maxPopularity) &&
    (!filters.unwatched || (!taste.watched?.includes(key) && feedback?.value !== "seen")) &&
    !exclusions.some(id => title.genres.includes(title.kind === "tv" ? tvGenre(id) : id))
  );
}

export type Ranked = { title: Title; reasons: string[]; score: number };
export function rankTitles(titles: Title[], filters: Filters, taste: Taste = {}, options: {
  exclusions?: number[]; related?: Set<string>; reference?: string; providerMatched?: Set<string>;
  preferredProviderMatched?: Set<string>;
} = {}): Ranked[] {
  const moodList = moods.filter(mood => filters.mood?.includes(mood.key) && mood.key !== "surprise");
  const unique = new Map(titles.map(title => [titleKey(title), title]));
  const remaining = [...unique.values()].filter(title => eligible(title, filters, taste, options.exclusions)
    && (!filters.provider || options.providerMatched?.has(titleKey(title)))).map(title => {
    const reasons: string[] = [];
    const key = titleKey(title);
    let score = (title.rating * title.votes + 6.5 * 150) / (title.votes + 150) + Math.min(Math.log1p(title.popularity) * 0.25, 1.5);
    for (const mood of moodList) {
      const matchesGenre = mood.genres.some(genre => title.genres.includes(title.kind === "tv" ? tvGenre(genre) : genre));
      const matchesText = mood.keywords.find(keyword => title.overview.toLowerCase().includes(keyword));
      if (matchesGenre && !filters.genre) {
        score += 3;
        reasons.push(`${mood.short} pick based on its genres`);
      }
      if (matchesText) {
        score += 2;
        reasons.push(`Synopsis mentions ${matchesText}`);
      }
    }
    if (filters.language || taste.languages?.includes(title.language)) {
      score += filters.language ? 0 : 3;
      reasons.push(`Original audio in ${languageName(title.language)}`);
    }
    if (filters.genre) {
      const matchedGenre = title.kind === "tv" ? tvGenre(filters.genre) : filters.genre;
      reasons.push(matchedGenre === filters.genre ? `Matches your ${genres[filters.genre] ?? "genre"} filter`
        : `Series genre on TMDB: ${genres[matchedGenre]}`);
    }
    if (filters.country) reasons.push(`Country of origin includes ${countries[filters.country] ?? filters.country}`);
    if (taste.genres?.some(id => title.genres.includes(id))) {
      score += 2;
      reasons.push("Includes a genre you saved");
    }
    if (taste.countries?.some(code => title.countries.includes(code))) { score += 1.5; reasons.push("From a country you saved"); }
    if (taste.eras?.includes(Math.floor(Number(yearOf(title.date)) / 10) * 10)) { score += 1.5; reasons.push("From a decade you saved"); }
    if (title.people?.some(id => taste.people?.includes(id))) { score += 4; reasons.push("Features a person you follow"); }
    if (options.related?.has(key)) { score += 5; reasons.push(options.reference ? `Related to ${options.reference} on TMDB` : "Related to a title you saved or liked"); }
    if (options.preferredProviderMatched?.has(key)) { score += 2; reasons.push("Listed on one of your saved streaming services"); }
    if (title.runtime && (filters.maxRuntime || filters.minRuntime)) reasons.push(`Fits your time window · ${title.runtime} min${title.kind === "tv" ? " per episode" : ""}`);
    if (filters.provider) reasons.push(`Listed on ${providers[filters.provider] ?? "your selected service"} in ${countries[filters.region ?? "IN"] ?? filters.region}`);
    if (filters.from || filters.to) reasons.push(`Released in ${yearOf(title.date)}, within your selected period`);
    if (filters.mode === "gems") reasons.push(`TMDB rating ${title.rating.toFixed(1)} from ${title.votes.toLocaleString("en")} votes`);
    if (taste.watched?.includes(key) || taste.feedback?.[key]?.value === "seen") score -= 5;
    if (taste.feedback?.[key]?.value === "loved") { score += 2; reasons.push("You loved this title"); }
    if (taste.feedback?.[key]?.value === "liked") { score += 1; reasons.push("You liked this title"); }
    if (!reasons.length) reasons.push(title.votes ? `TMDB audience rating ${title.rating.toFixed(1)} from ${title.votes.toLocaleString("en")} votes` : "From the current TMDB catalogue");
    return { title, score, reasons: [...new Set(reasons)].slice(0, 4) };
  });
  const result: Ranked[] = [];
  while (remaining.length) {
    remaining.sort((a, b) => {
      const adjusted = (item: Ranked) => item.score - result.slice(-3).filter(previous =>
        previous.title.language === item.title.language && previous.title.genres[0] === item.title.genres[0]).length * 0.7;
      return adjusted(b) - adjusted(a) || b.title.votes - a.title.votes || a.title.id - b.title.id;
    });
    result.push(remaining.shift()!);
  }
  return result;
}

export function effectiveFilters(parsed: Filters, explicit: Filters): Filters {
  const merged = { ...parsed, ...explicit };
  if (explicit.kind === "all" && parsed.kind) merged.kind = parsed.kind;
  if (merged.mode === "gems") {
    merged.minVotes ??= 150;
    merged.minRating ??= 7;
    merged.maxPopularity ??= 45;
    merged.sort ??= "vote_average.desc";
  }
  if (merged.mode === "classics") merged.to ??= 1989;
  if (merged.provider || merged.monetization) merged.region ??= "IN";
  return merged;
}
