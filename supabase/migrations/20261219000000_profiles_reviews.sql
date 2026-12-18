-- Public coach profile fields, reviews, public diploma list and coach photos.

-- ---------------------------------------------------------------------------
-- Coaches: public profile fields
-- ---------------------------------------------------------------------------
alter table public.coaches
  add column display_name text,             -- "Camille R.", shown publicly
  add column main_sport text,               -- highlighted specialty
  add column neighborhood text,             -- area only, never a street address
  add column photo_path text,               -- path in the public "coach-photos" bucket
  add column years_experience integer check (years_experience between 0 and 60),
  add column cancellation_hours integer not null default 24
    check (cancellation_hours between 0 and 168);

grant update (display_name, main_sport, neighborhood, photo_path, years_experience, cancellation_hours)
  on public.coaches to authenticated;

-- ---------------------------------------------------------------------------
-- Reviews: one per completed booking, written by the athlete (server-side)
-- ---------------------------------------------------------------------------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings (id) on delete cascade,
  coach_id uuid not null references public.coaches (id) on delete cascade,
  athlete_id uuid not null references public.profiles (id),
  author_name text not null,                -- "Julie M."
  rating_pedagogy smallint not null check (rating_pedagogy between 1 and 5),
  rating_punctuality smallint not null check (rating_punctuality between 1 and 5),
  rating_listening smallint not null check (rating_listening between 1 and 5),
  rating_results smallint not null check (rating_results between 1 and 5),
  comment text check (char_length(comment) <= 1500),
  is_hidden boolean not null default false, -- moderation
  created_at timestamptz not null default now()
);

create index reviews_coach_idx on public.reviews (coach_id, created_at desc);

alter table public.reviews enable row level security;
create policy "reviews_select_public" on public.reviews
  for select using (not is_hidden);
-- Inserts and moderation go through server code (service role).

create view public.coach_review_stats
with (security_invoker = true) as
select
  coach_id,
  count(*)::integer as review_count,
  round(avg((rating_pedagogy + rating_punctuality + rating_listening + rating_results) / 4.0), 1)
    as rating,
  round(avg(rating_pedagogy), 1) as rating_pedagogy,
  round(avg(rating_punctuality), 1) as rating_punctuality,
  round(avg(rating_listening), 1) as rating_listening,
  round(avg(rating_results), 1) as rating_results
from public.reviews
where not is_hidden
group by coach_id;

-- ---------------------------------------------------------------------------
-- Verified diplomas, public: title, issuer and year only (no scan, no number)
-- ---------------------------------------------------------------------------
create function public.public_diplomas(p_coach_id uuid)
returns table (title text, issuer text, year integer)
language sql stable security definer set search_path = '' as $$
  select d.title, d.issuer, extract(year from d.obtained_on)::integer
  from public.diplomas d
  join public.coaches c on c.id = d.coach_id
  where d.coach_id = p_coach_id
    and d.status = 'verified'
    and c.verification_status = 'verified'
    and c.is_published
  order by d.obtained_on desc nulls last;
$$;
grant execute on function public.public_diplomas(uuid) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Bookings: who cancelled, and admin decisions on sessions never validated
-- ---------------------------------------------------------------------------
alter table public.bookings
  add column cancelled_by public.user_role,
  add column admin_note text;

-- ---------------------------------------------------------------------------
-- Storage: public bucket for coach profile photos
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('coach-photos', 'coach-photos', true)
on conflict (id) do nothing;

create policy "coach_photos_upload_own_folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'coach-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "coach_photos_update_own_folder" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'coach-photos'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
