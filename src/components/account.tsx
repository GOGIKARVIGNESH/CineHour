import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ActionForm, ShareButton } from "./forms";
import { PageIntro } from "./cards";
import { authAction, saveProfile, savePreferences, saveRank } from "@/lib/actions";
import { countries, genres, languages, providers, titleKey, type Kind, type Title } from "@/lib/catalogue";
import { universes } from "@/lib/universes";
import type { Preferences, Profile } from "@/lib/library";

export function AccountForm({ mode, next, error }: { mode: "login" | "register" | "reset" | "update"; next: string; error?: boolean }) {
  const title = { login: "Welcome back", register: "Join CineHour", reset: "Reset your password", update: "Choose a new password" }[mode];
  const submit = { login: "Sign in", register: "Create account", reset: "Send reset link", update: "Update password" }[mode];
  return <div className="shell page-space"><div className="narrow"><PageIntro title={title}>
    {mode === "login" || mode === "register" ? "Keep your watchlist, favourites and viewing history with you." : "Use your CineHour email to recover access to your account."}
  </PageIntro>
  <div className="panel stack">
    {error && <div className="notice" role="alert">This email link has expired or could not be verified. Request a fresh link or try signing in.</div>}
    <ActionForm action={authAction}>
      <input type="hidden" name="next" value={next}/><input type="hidden" name="mode" value={mode}/>
      {mode !== "update" && <label className="field">Email address<input type="email" name="email" required maxLength={254} autoComplete="email"/></label>}
      {mode !== "reset" && <label className="field">{mode === "update" ? "New password" : "Password"}
        <input type="password" name="password" required minLength={8} maxLength={128} autoComplete={mode === "login" ? "current-password" : "new-password"}/>
      </label>}
      <button className="button primary" type="submit">{submit}<ArrowRight size={16}/></button>
    </ActionForm>
    <div className="buttons">
      {mode === "login" && <><Link className="text-link" href={`/register?${new URLSearchParams({ next })}`}>Create an account</Link><Link className="text-link" href="/reset-password">Forgot password?</Link></>}
      {mode !== "login" && <Link className="text-link" href={mode === "update" ? "/profile" : "/login"}>{mode === "update" ? "Go to profile" : "Back to sign in"}</Link>}
      <Link className="text-link" href="/discover">Browse as a guest</Link>
    </div>
  </div></div></div>;
}

export function ProfileForm({ profile }: { profile: Profile }) {
  return <section className="panel stack"><h2>Profile and privacy</h2>
    <ActionForm action={saveProfile}>
      <label className="field">Display name<input name="display_name" required maxLength={60} defaultValue={profile.display_name}/></label>
      <label className="field">Bio<textarea name="bio" maxLength={300} defaultValue={profile.bio} rows={3}/></label>
      <label className="check"><input name="is_public" type="checkbox" defaultChecked={profile.is_public}/> Publish your display name and bio</label>
      <button className="button primary" type="submit">Save profile</button>
    </ActionForm>
    {profile.is_public && <Link className="text-link" href={`/u/${profile.id}`}>Open your public profile</Link>}
  </section>;
}

function PreferenceList({ name, label, options, selected, maximum = 20 }: {
  name: string; label: string; options: Record<string, string>; selected: (string | number)[]; maximum?: number;
}) {
  return <details className="filter-sheet">
    <summary>{label} · {selected.length} selected</summary>
    <p className="muted"><small>Select up to {maximum}.</small></p>
    <div className="preference-options">{Object.entries(options).map(([key, text]) => <label className="check" key={key}>
      <input type="checkbox" name={name} value={key} defaultChecked={selected.some(value => String(value) === key)}/>{text}
    </label>)}</div>
  </details>;
}

export function PreferenceForm({ preferences }: { preferences: Preferences }) {
  const eras = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [1880 + i * 10, `${1880 + i * 10}s`]));
  const industries = { telugu: "Telugu cinema", tamil: "Tamil cinema", hindi: "Hindi cinema", malayalam: "Malayalam cinema", kannada: "Kannada cinema", bengali: "Bengali cinema", american: "US cinema", japanese: "Japanese cinema", korean: "Korean cinema" };
  return <section className="panel stack"><h2>Your cinema preferences</h2>
    <p className="muted">You can change or skip these choices at any time.</p>
    <ActionForm action={savePreferences}>
      <PreferenceList name="languages" label="Original languages" options={languages} selected={preferences.languages}/>
      <PreferenceList name="genres" label="Genres" options={genres} selected={preferences.genres} maximum={30}/>
      <PreferenceList name="countries" label="Countries" options={countries} selected={preferences.countries}/>
      <PreferenceList name="eras" label="Decades" options={eras} selected={preferences.eras}/>
      <PreferenceList name="industries" label="Industries" options={industries} selected={preferences.industries}/>
      <PreferenceList name="universes" label="Universes" options={Object.fromEntries(universes.map(universe => [universe.slug, universe.name]))} selected={preferences.universes}/>
      <PreferenceList name="providers" label="Streaming platforms" options={providers} selected={preferences.providers}/>
      <label className="field">Streaming region<select name="region" defaultValue={preferences.region}>
        {!countries[preferences.region] && <option value={preferences.region}>{preferences.region}</option>}
        {Object.entries(countries).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label className="check"><input name="release_alerts" type="checkbox" defaultChecked={preferences.release_alerts}/> Show in-app release alerts for followed titles</label>
      <label className="check"><input name="availability_alerts" type="checkbox" defaultChecked={preferences.availability_alerts}/> Show in-app streaming alerts for followed titles</label>
      <p className="muted"><small>Alerts are checked when you open your inbox.</small></p>
      <button className="button primary" type="submit">Save preferences</button>
    </ActionForm>
  </section>;
}

export function RankForm({ kind, ranks, titles }: { kind: Kind; ranks: number[]; titles: Title[] }) {
  const name = kind === "movie" ? "movies" : "series";
  return <section className="panel stack"><h2>Top five {name}</h2>
    {titles.length ? <ActionForm action={saveRank}>
      <input type="hidden" name="kind" value={kind}/>
      {Array.from({ length: 5 }, (_, index) => <label key={index} className="field">Rank {index + 1}<select name="title" defaultValue={ranks[index] ?? ""}>
        <option value="">Choose a title</option>
        {titles.map(title => <option key={titleKey(title)} value={title.id}>{title.name}</option>)}
      </select></label>)}
      <button type="submit" className="button primary">Save ranking</button>
    </ActionForm> : <p className="muted">Save or favourite a {kind === "movie" ? "movie" : "series"} to add it to your ranking.</p>}
  </section>;
}

export function PublicProfile({ profile }: { profile: Profile }) {
  return <div className="shell page-space stack"><PageIntro eyebrow="CineHour member" title={profile.display_name}>{profile.bio}</PageIntro><ShareButton label="Copy profile link"/></div>;
}
