import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const alice = "10000000-0000-4000-8000-000000000001";
const bob = "20000000-0000-4000-8000-000000000002";
const shared = "30000000-0000-4000-8000-000000000003";
const privateCollection = "40000000-0000-4000-8000-000000000004";
let db: PGlite;

async function as(role: "anon" | "authenticated", user?: string) {
  await db.exec("reset role");
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [user ?? ""]);
  await db.exec(role === "anon" ? "set role anon" : "set role authenticated");
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
    $$;
    grant usage on schema auth to anon, authenticated;
  `);
  await db.query("insert into auth.users values ($1),($2)", [alice, bob]);
  const migration = await readFile("supabase/migrations/202612250001_cinehour.sql", "utf8");
  await db.exec(migration);
  await db.exec(migration);
});
afterAll(async () => { await db?.close(); });

describe("CineHour database permissions in PostgreSQL", () => {
  it("isolates user-owned profiles, collections, ratings and episode records", async () => {
    await as("authenticated", alice);
    await db.query("insert into public.cinema_profiles(id, display_name) values ($1,'Private Alice')", [alice]);
    await db.query("insert into public.cinema_titles(user_id,kind,tmdb_id,saved,rating) values ($1,'movie',42,true,9),($1,'tv',42,false,8)", [alice]);
    await db.query("insert into public.cinema_episodes(user_id,series_id,season,episode) values ($1,42,1,1)", [alice]);
    await db.query("insert into public.cinema_collections(id,user_id,name,is_public) values ($1,$3,'Public titles',true),($2,$3,'Private titles',false)", [shared, privateCollection, alice]);
    await db.query("insert into public.cinema_collection_items(collection_id,kind,tmdb_id) values ($1,'movie',42),($2,'tv',42)", [shared, privateCollection]);
    await as("authenticated", bob);
    expect((await db.query("select * from public.cinema_titles")).rows).toEqual([]);
    expect((await db.query("select * from public.cinema_episodes")).rows).toEqual([]);
    expect((await db.query("select * from public.cinema_profiles")).rows).toEqual([]);
    expect((await db.query("select id from public.cinema_collections")).rows).toEqual([{ id: shared }]);
    expect((await db.query("select collection_id from public.cinema_collection_items")).rows).toEqual([{ collection_id: shared }]);
    await expect(db.query("insert into public.cinema_collection_items(collection_id,kind,tmdb_id) values ($1,'movie',43)", [shared])).rejects.toThrow(/row-level security/i);
    await expect(db.query("insert into public.cinema_titles(user_id,kind,tmdb_id) values ($1,'movie',43)", [alice])).rejects.toThrow(/row-level security/i);
    const mutation = await db.query("update public.cinema_titles set rating=1 where user_id=$1 returning rating", [alice]);
    expect(mutation.rows).toEqual([]);
    await as("authenticated", alice);
    expect((await db.query("select kind from public.cinema_titles order by kind")).rows).toEqual([{ kind: "movie" }, { kind: "tv" }]);
    await db.query("update public.cinema_profiles set is_public=true where id=$1", [alice]);
  });

  it("keeps anonymous access read-only and limited to explicitly published records", async () => {
    await as("anon");
    expect((await db.query("select display_name from public.cinema_profiles")).rows).toEqual([{ display_name: "Private Alice" }]);
    expect((await db.query("select id from public.cinema_collections")).rows).toEqual([{ id: shared }]);
    await expect(db.query("select * from public.cinema_preferences")).rejects.toThrow(/permission denied/i);
    await expect(db.query("insert into public.cinema_collections(user_id,name) values ($1,'Anon')", [bob])).rejects.toThrow(/permission denied/i);
    await as("authenticated", alice);
    await db.query("update public.cinema_collections set is_public=false where id=$1", [shared]);
    await as("anon");
    expect((await db.query("select * from public.cinema_collection_items")).rows).toEqual([]);
  });
});
