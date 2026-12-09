-- =============================================================================
--  Level 4 Revision Hub — Supabase schema
--  Run once in Supabase → SQL Editor (safe to re-run). Then run seed.sql.
--
--  Tables
--    kitabs         the 8 exam books (dates, syllabus ranges)
--    entries        study units inside a kitab; content stored as jsonb (src/data/schema.ts → EntryContent)
--    user_progress  one row per student: full progress jsonb + summary columns for the leaderboard
--    admins         whitelisted admin / teacher emails
--
--  Access (Row-Level Security)
--    • any signed-in student  → read kitabs + entries; read/write ONLY their own user_progress
--    • admins & teachers      → insert / update / delete kitabs + entries
--    • admins (role 'admin')  → manage the admins list
--    • leaderboard            → get_leaderboard() returns summary columns only, never answers
-- =============================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.kitabs (
  id           text primary key check (id ~ '^[a-z0-9-]+$'),
  title        text not null,
  title_ar     text not null default '',
  subject      text not null,
  tab_style    text not null default 'madhhab' check (tab_style in ('madhhab', 'rules')),
  entry_label  text not null default 'Entry',
  exam_date    date not null,
  pages        text not null default '',
  syllabus     text not null default '',
  exam_format  text[] not null default '{}',
  position     int  not null default 0,
  updated_at   timestamptz not null default now()
);

create table if not exists public.entries (
  id          text primary key default gen_random_uuid()::text,
  kitab_id    text not null references public.kitabs (id) on update cascade on delete cascade,
  position    int  not null check (position >= 1),
  content     jsonb not null check (jsonb_typeof(content) = 'object' and content ? 'title'),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users (id) on delete set null default auth.uid()
);
create index if not exists entries_kitab_position on public.entries (kitab_id, position);
-- Keyword filter: content.keywords is a jsonb array of strings like "Kafāʾah (كفاءة)".
create index if not exists entries_keywords on public.entries using gin ((content -> 'keywords'));

create table if not exists public.admins (
  email       text primary key check (email = lower(email) and email like '%@%'),
  role        text not null default 'teacher' check (role in ('admin', 'teacher')),
  added_by    text default lower(auth.jwt() ->> 'email'),
  created_at  timestamptz not null default now()
);

create table if not exists public.user_progress (
  user_id         uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  display_name    text not null default 'Student' check (char_length(display_name) <= 60),
  data            jsonb not null default '{}'::jsonb,
  mastered_count  int not null default 0,
  entries_total   int not null default 0,
  mastery_pct     int not null default 0 check (mastery_pct between 0 and 100),
  marks_earned    int not null default 0,
  marks_total     int not null default 0,
  best_streak     int not null default 0,
  day_streak      int not null default 0,
  updated_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helpers (security definer so policies can read `admins` without exposing it)
-- ---------------------------------------------------------------------------

create or replace function public.admin_role()
returns text
language sql stable security definer set search_path = public
as $$
  select role from public.admins
  where email = lower(coalesce(auth.jwt() ->> 'email', ''))
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.admins where email = lower(coalesce(auth.jwt() ->> 'email', '')))
$$;

create or replace function public.is_full_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where email = lower(coalesce(auth.jwt() ->> 'email', '')) and role = 'admin'
  )
$$;

-- Class leaderboard: summary columns only. Streaks go stale after 2 days of no activity.
create or replace function public.get_leaderboard()
returns table (
  display_name text,
  mastery_pct  int,
  marks_earned int,
  marks_total  int,
  day_streak   int,
  best_streak  int,
  is_me        boolean
)
language sql stable security definer set search_path = public
as $$
  select p.display_name,
         p.mastery_pct,
         p.marks_earned,
         p.marks_total,
         case when p.updated_at > now() - interval '2 days' then p.day_streak else 0 end,
         p.best_streak,
         p.user_id = auth.uid()
  from public.user_progress p
  where auth.uid() is not null
  order by p.mastery_pct desc, p.marks_earned desc, p.day_streak desc, p.display_name
  limit 200
$$;

revoke all on function public.admin_role(), public.is_admin(), public.is_full_admin(), public.get_leaderboard() from public, anon;
grant execute on function public.admin_role(), public.is_admin(), public.is_full_admin(), public.get_leaderboard() to authenticated;

-- Keep updated_at / updated_by honest.
create or replace function public.touch_row()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  if tg_table_name = 'entries' then
    new.updated_by := auth.uid();
  end if;
  return new;
end
$$;

drop trigger if exists entries_touch on public.entries;
create trigger entries_touch before update on public.entries for each row execute function public.touch_row();
drop trigger if exists kitabs_touch on public.kitabs;
create trigger kitabs_touch before update on public.kitabs for each row execute function public.touch_row();

-- ---------------------------------------------------------------------------
-- Row-Level Security
-- ---------------------------------------------------------------------------

alter table public.kitabs        enable row level security;
alter table public.entries       enable row level security;
alter table public.admins        enable row level security;
alter table public.user_progress enable row level security;

-- kitabs
drop policy if exists "kitabs: students read" on public.kitabs;
create policy "kitabs: students read" on public.kitabs
  for select to authenticated using (true);
drop policy if exists "kitabs: admins write" on public.kitabs;
create policy "kitabs: admins write" on public.kitabs
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- entries
drop policy if exists "entries: students read" on public.entries;
create policy "entries: students read" on public.entries
  for select to authenticated using (true);
drop policy if exists "entries: admins insert" on public.entries;
create policy "entries: admins insert" on public.entries
  for insert to authenticated with check (public.is_admin());
drop policy if exists "entries: admins update" on public.entries;
create policy "entries: admins update" on public.entries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "entries: admins delete" on public.entries;
create policy "entries: admins delete" on public.entries
  for delete to authenticated using (public.is_admin());

-- user_progress: each student sees and changes only their own row
drop policy if exists "progress: own read" on public.user_progress;
create policy "progress: own read" on public.user_progress
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "progress: own insert" on public.user_progress;
create policy "progress: own insert" on public.user_progress
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "progress: own update" on public.user_progress;
create policy "progress: own update" on public.user_progress
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "progress: own delete" on public.user_progress;
create policy "progress: own delete" on public.user_progress
  for delete to authenticated using (user_id = auth.uid());

-- admins: admins & teachers can see the list; only role 'admin' can change it
drop policy if exists "admins: staff read" on public.admins;
create policy "admins: staff read" on public.admins
  for select to authenticated using (public.is_admin());
drop policy if exists "admins: full admins insert" on public.admins;
create policy "admins: full admins insert" on public.admins
  for insert to authenticated with check (public.is_full_admin());
drop policy if exists "admins: full admins update" on public.admins;
create policy "admins: full admins update" on public.admins
  for update to authenticated using (public.is_full_admin()) with check (public.is_full_admin());
drop policy if exists "admins: full admins delete" on public.admins;
create policy "admins: full admins delete" on public.admins
  for delete to authenticated using (public.is_full_admin());

-- ---------------------------------------------------------------------------
-- Realtime: push published content to every open app
-- ---------------------------------------------------------------------------
do $$
begin
  begin
    alter publication supabase_realtime add table public.entries;
  exception when duplicate_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.kitabs;
  exception when duplicate_object then null;
  end;
end
$$;

-- ---------------------------------------------------------------------------
-- First admin — REPLACE the email with the one in VITE_INITIAL_ADMIN_EMAIL.
-- (The app shows the Admin tab for that email, but the database only allows
--  writes for emails in this table.)
-- ---------------------------------------------------------------------------
-- insert into public.admins (email, role) values (lower('you@example.com'), 'admin')
--   on conflict (email) do update set role = 'admin';
