begin;

create table if not exists public.cinema_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Cinema fan' check (char_length(display_name) between 1 and 60),
  bio text not null default '' check (char_length(bio) <= 300),
  is_public boolean not null default false
);
create table if not exists public.cinema_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  languages text[] not null default '{}' check (cardinality(languages) <= 20),
  genres integer[] not null default '{}' check (cardinality(genres) <= 30),
  countries text[] not null default '{}' check (cardinality(countries) <= 20),
  eras integer[] not null default '{}' check (cardinality(eras) <= 20),
  industries text[] not null default '{}' check (cardinality(industries) <= 20),
  universes text[] not null default '{}' check (cardinality(universes) <= 20),
  providers integer[] not null default '{}' check (cardinality(providers) <= 20),
  region text not null default 'IN' check (region ~ '^[A-Z]{2}$'),
  ranked_movies integer[] not null default '{}' check (cardinality(ranked_movies) <= 5 and 0 < all(ranked_movies)),
  ranked_series integer[] not null default '{}' check (cardinality(ranked_series) <= 5 and 0 < all(ranked_series)),
  release_alerts boolean not null default false,
  availability_alerts boolean not null default false
);
create table if not exists public.cinema_titles (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('movie', 'tv')),
  tmdb_id integer not null check (tmdb_id > 0),
  saved boolean not null default false,
  favorite boolean not null default false,
  watched_at timestamptz,
  rating smallint check (rating between 1 and 10),
  review text not null default '' check (char_length(review) <= 2000),
  feedback text check (feedback in ('loved', 'liked', 'seen', 'negative', 'today')),
  feedback_at timestamptz,
  followed_release boolean not null default false,
  release_date date,
  created_at timestamptz not null default now(),
  primary key (user_id, kind, tmdb_id)
);
create index if not exists cinema_titles_diary on public.cinema_titles (user_id, watched_at desc) where watched_at is not null;
create table if not exists public.cinema_diary (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('movie', 'tv')),
  tmdb_id integer not null check (tmdb_id > 0),
  viewed_on date not null check (viewed_on >= '1870-01-01'),
  notes text not null default '' check (char_length(notes) <= 1000)
);
create index if not exists cinema_diary_owner on public.cinema_diary (user_id, viewed_on desc);
create table if not exists public.cinema_people (
  user_id uuid not null references auth.users(id) on delete cascade,
  tmdb_id integer not null check (tmdb_id > 0),
  primary key (user_id, tmdb_id)
);
create table if not exists public.cinema_episodes (
  user_id uuid not null references auth.users(id) on delete cascade,
  series_id integer not null check (series_id > 0),
  season integer not null check (season >= 0),
  episode integer not null check (episode > 0),
  watched_at timestamptz not null default now(),
  primary key (user_id, series_id, season, episode)
);
create table if not exists public.cinema_collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  description text not null default '' check (char_length(description) <= 400),
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists cinema_collections_owner on public.cinema_collections (user_id, created_at desc);
create table if not exists public.cinema_collection_items (
  collection_id uuid not null references public.cinema_collections(id) on delete cascade,
  kind text not null check (kind in ('movie', 'tv')),
  tmdb_id integer not null check (tmdb_id > 0),
  added_at timestamptz not null default now(),
  primary key (collection_id, kind, tmdb_id)
);
create table if not exists public.cinema_notifications (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('movie', 'tv')),
  tmdb_id integer not null check (tmdb_id > 0),
  event_date date not null,
  event text not null check (event in ('release', 'availability')),
  region text not null default '' check (region = '' or region ~ '^[A-Z]{2}$'),
  seen_at timestamptz,
  primary key (user_id, kind, tmdb_id, event_date, event, region)
);

do $$
declare
  cinema_table text;
  owner_column text;
begin
  foreach cinema_table in array array['cinema_profiles', 'cinema_preferences', 'cinema_titles', 'cinema_diary', 'cinema_people', 'cinema_episodes', 'cinema_collections', 'cinema_collection_items', 'cinema_notifications'] loop
    execute format('alter table public.%I enable row level security', cinema_table);
    execute format('revoke all on table public.%I from public, anon, authenticated', cinema_table);
    execute format('grant select, insert, update, delete on table public.%I to authenticated', cinema_table);
    if cinema_table = 'cinema_collection_items' then continue; end if;
    owner_column := case when cinema_table = 'cinema_profiles' then 'id' else 'user_id' end;
    execute format('drop policy if exists cinema_owner on public.%I', cinema_table);
    execute format('create policy cinema_owner on public.%I for all to authenticated using ((select auth.uid()) = %I) with check ((select auth.uid()) = %I)', cinema_table, owner_column, owner_column);
  end loop;
end $$;

grant select on public.cinema_profiles, public.cinema_collections, public.cinema_collection_items to anon;
drop policy if exists cinema_public_read on public.cinema_profiles;
create policy cinema_public_read on public.cinema_profiles for select to anon, authenticated using (is_public);
drop policy if exists cinema_public_read on public.cinema_collections;
create policy cinema_public_read on public.cinema_collections for select to anon, authenticated using (is_public);
drop policy if exists cinema_item_read on public.cinema_collection_items;
create policy cinema_item_read on public.cinema_collection_items for select to anon, authenticated
using (exists(select 1 from public.cinema_collections c where c.id = collection_id and (c.is_public or c.user_id = (select auth.uid()))));
drop policy if exists cinema_item_owner on public.cinema_collection_items;
create policy cinema_item_owner on public.cinema_collection_items for all to authenticated
using (exists(select 1 from public.cinema_collections c where c.id = collection_id and c.user_id = (select auth.uid())))
with check (exists(select 1 from public.cinema_collections c where c.id = collection_id and c.user_id = (select auth.uid())));

commit;
