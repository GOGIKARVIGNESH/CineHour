import "server-only";
import { cache } from "react";
import { type Kind, type Title, titleKey } from "./catalogue";
import { type Feedback, type Taste } from "./recommend";
import { viewer } from "./supabase";
import { mapBatches, tmdb } from "./tmdb";
import { editorialTitle } from "./editorial";
import { getUniverse } from "./universes";

export type TitleRecord = { kind: Kind; tmdb_id: number; saved: boolean; favorite: boolean; watched_at: string | null;
  rating: number | null; review: string; feedback: Feedback | null; feedback_at: string | null; followed_release: boolean;
  release_date: string | null; created_at: string };
export type Preferences = {
  languages: string[]; genres: number[]; countries: string[]; eras: number[]; industries: string[]; universes: string[];
  providers: number[]; region: string; ranked_movies: number[]; ranked_series: number[];
  release_alerts: boolean; availability_alerts: boolean;
};
export const defaultPreferences: Preferences = {
  languages: [], genres: [], countries: [], eras: [], industries: [], universes: [], providers: [],
  region: "IN", ranked_movies: [], ranked_series: [], release_alerts: false, availability_alerts: false,
};
export type Profile = { id: string; display_name: string; bio: string; is_public: boolean };
export type Collection = { id: string; user_id: string; name: string; description: string; is_public: boolean };
export type Diary = { id: string; kind: Kind; tmdb_id: number; viewed_on: string; notes: string };

export const library = cache(async () => {
  const user = await viewer();
  if (!user) return null;
  const { db, id } = user;
  const [profile, prefs, titles, people] = await Promise.all([
    db.from("cinema_profiles").select("id,display_name,bio,is_public").eq("id", id).maybeSingle(),
    db.from("cinema_preferences").select("*").eq("user_id", id).maybeSingle(),
    db.from("cinema_titles").select("*").eq("user_id", id).order("created_at", { ascending: false }).limit(1000),
    db.from("cinema_people").select("tmdb_id").eq("user_id", id).limit(1000),
  ]);
  return {
    profile: (profile.data as Profile | null) ?? { id, display_name: "Cinema fan", bio: "", is_public: false },
    preferences: (prefs.data as Preferences | null) ?? defaultPreferences,
    records: (titles.data ?? []) as TitleRecord[],
    people: (people.data ?? []).map(row => row.tmdb_id as number),
    unavailable: [profile, prefs, titles, people].some(result => result.error),
  };
});

export async function tasteForViewer(): Promise<Taste> {
  const [account, user] = await Promise.all([library(), viewer()]);
  if (!account || account.unavailable) return {};
  const { preferences, records, people } = account;
  const diary = await user?.db.from("cinema_diary").select("kind,tmdb_id").eq("user_id", user.id).order("viewed_on", { ascending: false }).limit(250);
  const watched = [...new Set([
    ...records.filter(item => item.watched_at).map(item => titleKey({ kind: item.kind, id: item.tmdb_id })),
    ...(diary?.data ?? []).map(item => `${item.kind}:${item.tmdb_id}`),
  ])];
  const feedback = Object.fromEntries(records.flatMap(item => item.feedback && item.feedback_at ?
    [[titleKey({ kind: item.kind, id: item.tmdb_id }), { value: item.feedback, time: item.feedback_at }]] : []));
  const favorites = [
    ...preferences.ranked_movies.map(id => titleKey({ kind: "movie", id })),
    ...preferences.ranked_series.map(id => titleKey({ kind: "tv", id })),
    ...records.filter(item => item.favorite || item.feedback === "loved" || item.feedback === "liked")
      .map(item => titleKey({ kind: item.kind, id: item.tmdb_id })),
    ...preferences.universes.flatMap(slug => getUniverse(slug)?.entries.slice(0, 1).map(entry => `movie:${entry.id}`) ?? []),
  ];
  const industryLanguages: Record<string, string> = { telugu: "te", tamil: "ta", hindi: "hi", malayalam: "ml", kannada: "kn", bengali: "bn", japanese: "ja", korean: "ko" };
  const languages = [...new Set([...preferences.languages, ...preferences.industries.flatMap(industry => industryLanguages[industry] ?? [])])];
  const countries = [...new Set([...preferences.countries, ...(preferences.industries.includes("american") ? ["US"] : [])])];
  return { ...preferences, languages, countries, people, watched, feedback, favorites: [...new Set(favorites)] };
}

export function keyToTitle(key: string): { kind: Kind; tmdb_id: number } | null {
  const [kind, id] = key.split(":");
  return (kind === "movie" || kind === "tv") && /^\d+$/.test(id) ? { kind, tmdb_id: Number(id) } : null;
}

export async function hydrate(records: { kind: Kind; tmdb_id: number }[]) {
  const unique = [...new Map(records.map(record => [titleKey({ kind: record.kind, id: record.tmdb_id }), record])).values()];
  const resolved = await mapBatches(unique, 8, async record => {
    try { return await tmdb.title(record.kind, record.tmdb_id); }
    catch {
      return editorialTitle(record.kind, record.tmdb_id) ?? {
        kind: record.kind, id: record.tmdb_id, name: `${record.kind === "movie" ? "Movie" : "Series"} #${record.tmdb_id}`,
        date: "", genres: [], countries: [], language: "", rating: 0, poster: null,
        backdrop: null, votes: 0, popularity: 0, overview: "",
      } satisfies Title;
    }
  });
  return new Map(resolved.flatMap(result => result.status === "fulfilled" ? [[titleKey(result.value), result.value]] : []));
}
