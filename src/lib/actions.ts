"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireViewer, safeRedirect, siteOrigin, supabase } from "./supabase";
import { mapBatches, tmdb } from "./tmdb";

const idSchema = z.coerce.number().int().min(1).max(2147483647);
const nonnegative = z.coerce.number().int().min(0).max(9999);
const kindSchema = z.enum(["movie", "tv"]);
const uuid = z.uuid();
const emailSchema = z.email().max(254);
const passwordSchema = z.string().min(8).max(128);
const errorMessage = "The change could not be saved. Check your connection and try again.";
type FormState = { error?: string; success?: string };

function checked<T>(schema: z.ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid form submission.");
  return parsed.data;
}

function returnTo(form: FormData, fallback: string, status?: "save-error" | "collection-error") {
  const next = safeRedirect(form.get("returnTo"), fallback);
  revalidatePath(next.split(/[?#]/)[0]);
  if (status) {
    const url = new URL(next, "https://cinehour.invalid");
    url.searchParams.set("status", status);
    redirect(url.pathname + url.search + url.hash);
  }
  redirect(next);
}

export async function authAction(_: FormState, form: FormData): Promise<FormState> {
  const mode = form.get("mode");
  const email = emailSchema.safeParse(String(form.get("email") ?? "").trim());
  const password = passwordSchema.safeParse(form.get("password"));
  if (mode !== "update" && !email.success) return { error: "Enter a valid email address." };
  if (mode !== "reset" && !password.success) return { error: "Use a password between 8 and 128 characters." };
  const db = await supabase();
  if (!db) return { error: "Account access is unavailable until Supabase is configured." };
  const next = safeRedirect(form.get("next"), mode === "register" ? "/settings" : "/profile");
  if (mode === "update" && password.success) {
    const session = await db.auth.getClaims();
    if (!session.data?.claims.sub) return { error: "Open the password reset link from your email first." };
    const response = await db.auth.updateUser({ password: password.data });
    return response.error ? { error: "The password could not be updated. Request a fresh reset link and try again." } : { success: "Password updated. You can now return to your profile." };
  }
  if (!email.success) return { error: "Enter a valid email address." };
  const callback = new URL("/auth/callback", siteOrigin());
  callback.searchParams.set("next", mode === "reset" ? "/reset-password?mode=update" : next);
  if (mode === "reset") {
    await db.auth.resetPasswordForEmail(email.data, { redirectTo: callback.href });
    return { success: "If an account uses this email, you’ll receive a password reset link." };
  }
  if (!password.success) return { error: "Enter your password." };
  if (mode === "register") {
    const response = await db.auth.signUp({
      email: email.data, password: password.data, options: { emailRedirectTo: callback.href },
    });
    if (response.error) return { error: "Registration could not be completed. Check the details and try again." };
    if (response.data.session) redirect(next);
    return { success: "Check your inbox for the link to confirm your account." };
  }
  if (mode === "login") {
    const response = await db.auth.signInWithPassword({ email: email.data, password: password.data });
    if (!response.error) redirect(next);
  }
  return { error: "Sign-in failed. Check your credentials and confirm your email if needed." };
}

export async function signOut() {
  const db = await supabase();
  if (db) await db.auth.signOut();
  redirect("/");
}

export async function saveProfile(_: FormState, form: FormData): Promise<FormState> {
  const { id, db } = await requireViewer("/settings");
  const result = z.object({ display_name: z.string().trim().min(1).max(60), bio: z.string().trim().max(300) })
    .safeParse({ display_name: form.get("display_name"), bio: form.get("bio") });
  if (!result.success) return { error: "Use a display name of 1–60 characters and a bio of up to 300 characters." };
  const { error } = await db.from("cinema_profiles").upsert({ id, ...result.data, is_public: form.get("is_public") === "on" });
  if (error) return { error: errorMessage };
  revalidatePath("/profile");
  revalidatePath(`/u/${id}`);
  return { success: "Profile saved." };
}

export async function savePreferences(_: FormState, form: FormData): Promise<FormState> {
  const { id, db } = await requireViewer("/settings");
  const result = z.object({
    languages: z.array(z.string().regex(/^[a-z]{2,3}$/)).max(20), genres: z.array(idSchema).max(30),
    countries: z.array(z.string().regex(/^[A-Z]{2}$/)).max(20), eras: z.array(z.coerce.number().int().min(1870).max(2090)).max(20),
    industries: z.array(z.string().max(35)).max(20), universes: z.array(z.string().regex(/^[a-z0-9-]+$/).max(60)).max(20),
    providers: z.array(idSchema).max(20), region: z.string().regex(/^[A-Z]{2}$/),
  }).safeParse(Object.fromEntries(["languages", "genres", "countries", "eras", "industries", "universes", "providers", "region"]
    .map(key => [key, key === "region" ? form.get(key) : [...new Set(form.getAll(key))]])));
  if (!result.success) return { error: "Check your preferences and selection counts." };
  const { error } = await db.from("cinema_preferences").upsert({
    user_id: id, ...result.data, release_alerts: form.get("release_alerts") === "on",
    availability_alerts: form.get("availability_alerts") === "on",
  });
  if (error) return { error: errorMessage };
  revalidatePath("/");
  revalidatePath("/settings");
  return { success: "Preferences saved." };
}

export async function changeTitle(form: FormData) {
  const kind = checked(kindSchema, form.get("kind"));
  const tmdb_id = checked(idSchema, form.get("id"));
  const fallback = kind === "movie" ? `/movie/${tmdb_id}` : `/series/${tmdb_id}`;
  const { id, db } = await requireViewer(safeRedirect(form.get("returnTo"), fallback));
  const operation = checked(z.enum(["saved", "favorite", "watched", "followed_release", "feedback", "review"]), form.get("operation"));
  let changes: Record<string, unknown>;
  if (operation === "feedback") {
    const feedback = checked(z.enum(["loved", "liked", "seen", "negative", "today", "clear"]), form.get("value"));
    changes = { feedback: feedback === "clear" ? null : feedback, feedback_at: feedback === "clear" ? null : new Date().toISOString() };
    if (feedback === "seen") changes.watched_at = new Date().toISOString();
  } else if (operation === "review") {
    const rating = form.get("rating");
    changes = {
      rating: rating ? checked(z.coerce.number().int().min(1).max(10), rating) : null,
      review: checked(z.string().trim().max(2000), form.get("review") ?? ""),
    };
  } else {
    const value = form.get("value") === "true";
    changes = operation === "watched" ? { watched_at: value ? new Date().toISOString() : null } : { [operation]: value };
    if (operation === "followed_release" && value) {
      const title = await tmdb.title(kind, tmdb_id).catch(() => null);
      changes.release_date = title?.date || null;
    }
  }
  const { error } = await db.from("cinema_titles").upsert({ user_id: id, kind, tmdb_id, ...changes });
  returnTo(form, fallback, error ? "save-error" : undefined);
}

export async function setWatchlist(input: { id: number; kind: "movie" | "tv"; saved: boolean }) {
  const parsed = z.object({ id: idSchema, kind: kindSchema, saved: z.boolean() }).safeParse(input);
  if (!parsed.success) return { error: "This title couldn’t be saved." };
  const db = await supabase();
  const session = await db?.auth.getClaims();
  const user_id = session?.data?.claims.sub;
  if (!db || !user_id) return { error: "Sign in again to update your watchlist." };
  const { kind, id: tmdb_id, saved } = parsed.data;
  const { error } = await db.from("cinema_titles").upsert({ user_id, kind, tmdb_id, saved });
  if (error) return { error: errorMessage };
  revalidatePath("/");
  revalidatePath("/library");
  revalidatePath("/library/watchlist");
  revalidatePath(kind === "movie" ? `/movie/${tmdb_id}` : `/series/${tmdb_id}`);
  return { saved };
}

export async function saveRank(_: FormState, form: FormData): Promise<FormState> {
  const kind = kindSchema.safeParse(form.get("kind"));
  const result = z.array(idSchema).max(5).safeParse(form.getAll("title").filter(Boolean));
  if (!kind.success || !result.success || new Set(result.data).size !== result.data.length) return { error: "Choose up to five different titles." };
  const { id, db } = await requireViewer("/profile");
  const { error } = await db.from("cinema_preferences").upsert({
    user_id: id, [kind.data === "movie" ? "ranked_movies" : "ranked_series"]: result.data,
  });
  if (error) return { error: errorMessage };
  revalidatePath("/profile");
  return { success: "Ranking saved." };
}

export async function followPerson(form: FormData) {
  const tmdb_id = checked(idSchema, form.get("id"));
  const { db, id } = await requireViewer(`/person/${tmdb_id}`);
  const response = form.get("value") === "true"
    ? await db.from("cinema_people").upsert({ user_id: id, tmdb_id })
    : await db.from("cinema_people").delete().eq("user_id", id).eq("tmdb_id", tmdb_id);
  returnTo(form, `/person/${tmdb_id}`, response.error ? "save-error" : undefined);
}

export async function markEpisode(form: FormData) {
  const series_id = checked(idSchema, form.get("id"));
  const season = checked(nonnegative, form.get("season"));
  const episode = checked(idSchema, form.get("episode"));
  const fallback = `/series/${series_id}/season/${season}`;
  const { db, id } = await requireViewer(fallback);
  const response = form.get("value") === "true"
    ? await db.from("cinema_episodes").upsert({ user_id: id, series_id, season, episode })
    : await db.from("cinema_episodes").delete().eq("user_id", id).eq("series_id", series_id).eq("season", season).eq("episode", episode);
  returnTo(form, fallback, response.error ? "save-error" : undefined);
}

export async function changeDiary(form: FormData) {
  const { db, id } = await requireViewer("/library/history");
  const entry = form.get("entry");
  if (form.get("operation") === "delete") {
    const { error } = await db.from("cinema_diary").delete().eq("user_id", id).eq("id", checked(uuid, entry));
    returnTo(form, "/library/history", error ? "save-error" : undefined);
  }
  const data = {
    user_id: id, kind: checked(kindSchema, form.get("kind")), tmdb_id: checked(idSchema, form.get("id")),
    viewed_on: checked(z.iso.date().refine(date => date >= "1870-01-01" && date <= new Date().toISOString().slice(0, 10)), form.get("viewed_on")),
    notes: checked(z.string().trim().max(1000), form.get("notes") ?? ""),
  };
  const result = entry
    ? await db.from("cinema_diary").update(data).eq("id", checked(uuid, entry)).eq("user_id", id)
    : await db.from("cinema_diary").insert(data);
  returnTo(form, "/library/history", result.error ? "save-error" : undefined);
}

export async function saveCollection(_: FormState, form: FormData): Promise<FormState> {
  const { db, id } = await requireViewer("/library/collections");
  const result = z.object({ name: z.string().trim().min(1).max(80), description: z.string().trim().max(400) })
    .safeParse({ name: form.get("name"), description: form.get("description") });
  if (!result.success) return { error: "Enter a name of up to 80 characters and a description of up to 400 characters." };
  const existing = uuid.safeParse(form.get("collection"));
  const data = { ...result.data, is_public: form.get("is_public") === "on" };
  const response = existing.success
    ? await db.from("cinema_collections").update(data).eq("id", existing.data).eq("user_id", id).select("id").single()
    : await db.from("cinema_collections").insert({ user_id: id, ...data }).select("id").single();
  if (response.error) return { error: errorMessage };
  revalidatePath("/library");
  revalidatePath(`/collections/${response.data.id}`);
  redirect(`/collections/${response.data.id}`);
}

export async function removeCollection(form: FormData) {
  const collection = checked(uuid, form.get("collection"));
  const { db, id } = await requireViewer(`/collections/${collection}`);
  const { error } = await db.from("cinema_collections").delete().eq("user_id", id).eq("id", collection);
  if (error) returnTo(form, `/collections/${collection}`, "collection-error");
  revalidatePath("/library");
  redirect("/library/collections");
}

export async function collectionItem(form: FormData) {
  const { db, id } = await requireViewer("/library/collections");
  const collection_id = checked(uuid, form.get("collection"));
  const kind = checked(kindSchema, form.get("kind"));
  const tmdb_id = checked(idSchema, form.get("id"));
  const { data: owner } = await db.from("cinema_collections").select("id").eq("id", collection_id).eq("user_id", id).maybeSingle();
  if (!owner) returnTo(form, "/library/collections", "collection-error");
  const response = form.get("operation") === "remove"
    ? await db.from("cinema_collection_items").delete().eq("collection_id", collection_id).eq("kind", kind).eq("tmdb_id", tmdb_id)
    : await db.from("cinema_collection_items").upsert({ collection_id, kind, tmdb_id });
  returnTo(form, `/collections/${collection_id}`, response.error ? "collection-error" : undefined);
}

export async function dismissNotice(form: FormData) {
  const { db, id } = await requireViewer("/notifications");
  const kind = checked(kindSchema, form.get("kind"));
  const event = checked(z.enum(["release", "availability"]), form.get("event"));
  const year = checked(z.iso.date(), form.get("date"));
  const region = checked(z.string().regex(/^(?:[A-Z]{2})?$/), form.get("region"));
  const tmdbId = checked(idSchema, form.get("id"));
  const { error } = await db.from("cinema_notifications").update({ seen_at: new Date().toISOString() })
    .eq("user_id", id).eq("kind", kind).eq("event", event).eq("tmdb_id", tmdbId).eq("region", region).eq("event_date", year);
  returnTo(form, "/notifications", error ? "save-error" : undefined);
}

export async function refreshNotices(): Promise<FormState> {
  const { db, id } = await requireViewer("/notifications");
  const [preferenceResult, trackedResult] = await Promise.all([
    db.from("cinema_preferences").select("region,release_alerts,availability_alerts").eq("user_id", id).maybeSingle(),
    db.from("cinema_titles").select("kind,tmdb_id,release_date").eq("user_id", id).eq("followed_release", true).order("created_at", { ascending: false }).limit(20),
  ]);
  if (preferenceResult.error || trackedResult.error) return { error: errorMessage };
  const preferences = preferenceResult.data;
  if (!preferences?.release_alerts && !preferences?.availability_alerts) return { error: "Enable release or streaming alerts in settings first." };
  const today = new Date().toISOString().slice(0, 10);
  const region = String(preferences.region);
  const results = await mapBatches(trackedResult.data ?? [], 6, async item => {
    const kind = checked(kindSchema, item.kind);
    const tmdb_id = checked(idSchema, item.tmdb_id);
    const title = await tmdb.title(kind, tmdb_id);
    const messages = [];
    if (preferences.release_alerts && title.date && title.date <= today) {
      messages.push({ user_id: id, kind, tmdb_id, event_date: title.date, event: "release", region: "" });
    }
    if (preferences.availability_alerts) {
      const current = (await tmdb.availability(kind, tmdb_id)).results[region];
      if (current && [current.flatrate, current.free, current.ads, current.rent, current.buy].some(list => list?.length)) {
        messages.push({ user_id: id, kind, tmdb_id, event_date: "1970-01-01", event: "availability", region });
      }
    }
    return messages;
  });
  const notifications = results.flatMap(result => result.status === "fulfilled" ? result.value : []);
  if (notifications.length) {
    const { error } = await db.from("cinema_notifications").upsert(notifications, { ignoreDuplicates: true });
    if (error) return { error: errorMessage };
  }
  revalidatePath("/notifications");
  if (results.some(result => result.status === "rejected")) return { error: "Some followed titles couldn’t be checked because catalogue data was unavailable." };
  return { success: results.length ? "Release and streaming information checked." : "Follow a release first to receive alerts here." };
}
