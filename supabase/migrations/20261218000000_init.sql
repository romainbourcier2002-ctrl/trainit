-- TrainIT initial schema: accounts, verified coaches, services, bookings with
-- Stripe Connect escrow and PIN validation.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type public.user_role as enum ('athlete', 'coach', 'admin');
create type public.verification_status as enum ('pending', 'verified', 'rejected');
create type public.subscription_plan as enum ('starter', 'essentiel', 'premium');
create type public.subscription_status as enum (
  'none', 'trialing', 'active', 'past_due', 'canceled', 'unpaid'
);
create type public.location_type as enum ('domicile', 'exterieur', 'salle', 'visio');
create type public.booking_status as enum (
  'pending_payment', -- created, waiting for Stripe Checkout
  'confirmed',       -- paid, funds held by the platform (escrow)
  'completed',       -- PIN validated, funds transferred to the coach
  'cancelled',
  'refunded',
  'disputed'
);

-- ---------------------------------------------------------------------------
-- Profiles (one per auth user)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'athlete',
  first_name text,
  last_name text,
  phone text,
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Coaches
-- ---------------------------------------------------------------------------
create table public.coaches (
  id uuid primary key references public.profiles (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  headline text,
  bio text,
  city text not null default 'Bordeaux',
  postal_code text,
  sports text[] not null default '{}',
  verification_status public.verification_status not null default 'pending',
  verified_at timestamptz,
  is_published boolean not null default false,
  stripe_account_id text unique,
  stripe_charges_enabled boolean not null default false,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  subscription_plan public.subscription_plan,
  subscription_status public.subscription_status not null default 'none',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index coaches_search_idx on public.coaches using gin (sports)
  where verification_status = 'verified' and is_published;

-- Diplomas and professional cards (carte pro), reviewed by an admin.
create table public.diplomas (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.coaches (id) on delete cascade,
  title text not null,
  issuer text,
  obtained_on date,
  card_number text,
  document_path text, -- Supabase Storage path in the private "diplomas" bucket
  status public.verification_status not null default 'pending',
  reviewed_at timestamptz,
  reviewer_note text,
  created_at timestamptz not null default now()
);

create index diplomas_coach_idx on public.diplomas (coach_id);

-- ---------------------------------------------------------------------------
-- Services and availability
-- ---------------------------------------------------------------------------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.coaches (id) on delete cascade,
  title text not null,
  description text,
  sport text not null,
  duration_minutes integer not null check (duration_minutes between 15 and 480),
  price_cents integer not null check (price_cents >= 0),
  location_type public.location_type not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index services_coach_idx on public.services (coach_id);

create table public.availability_slots (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.coaches (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_booked boolean not null default false,
  check (ends_at > starts_at)
);

create index availability_coach_time_idx on public.availability_slots (coach_id, starts_at);

-- ---------------------------------------------------------------------------
-- Bookings, PIN and Stripe escrow
-- ---------------------------------------------------------------------------
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references public.profiles (id),
  coach_id uuid not null references public.coaches (id),
  service_id uuid not null references public.services (id),
  slot_id uuid references public.availability_slots (id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status public.booking_status not null default 'pending_payment',
  price_cents integer not null check (price_cents >= 0),
  platform_fee_cents integer not null default 0 check (platform_fee_cents >= 0),
  pin_attempts integer not null default 0,
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text unique,
  stripe_charge_id text,
  stripe_transfer_id text unique,
  completed_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at),
  check (platform_fee_cents <= price_cents)
);

create index bookings_athlete_idx on public.bookings (athlete_id, starts_at desc);
create index bookings_coach_idx on public.bookings (coach_id, starts_at desc);

-- The PIN lives in its own table so that only the athlete can read it.
-- The coach never sees it: they type what the athlete tells them and the
-- server compares it.
create table public.booking_pins (
  booking_id uuid primary key references public.bookings (id) on delete cascade,
  athlete_id uuid not null references public.profiles (id),
  pin text not null check (pin ~ '^[0-9]{6}$'),
  created_at timestamptz not null default now()
);

-- Stripe webhook idempotency.
create table public.stripe_events (
  id text primary key,
  type text not null,
  received_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
create function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger coaches_updated_at before update on public.coaches
  for each row execute function public.set_updated_at();
create trigger bookings_updated_at before update on public.bookings
  for each row execute function public.set_updated_at();

-- Create a profile when someone signs up. Only "athlete" or "coach" can be
-- chosen at sign-up; "admin" is granted manually.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  requested_role public.user_role;
begin
  requested_role := case new.raw_user_meta_data ->> 'role'
    when 'coach' then 'coach'::public.user_role
    else 'athlete'::public.user_role
  end;

  insert into public.profiles (id, role, first_name, last_name)
  values (
    new.id,
    requested_role,
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.coaches enable row level security;
alter table public.diplomas enable row level security;
alter table public.services enable row level security;
alter table public.availability_slots enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_pins enable row level security;
alter table public.stripe_events enable row level security;

-- Profiles: users see and edit their own profile (role cannot be changed).
create policy "profiles_select_own" on public.profiles
  for select using ((select auth.uid()) = id);
revoke update on public.profiles from authenticated, anon;
grant update (first_name, last_name, phone, avatar_path)
  on public.profiles to authenticated;
create policy "profiles_update_own" on public.profiles
  for update using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Coaches: public can read verified and published coaches; owners manage
-- their own row. Verification and Stripe columns are written server-side only.
create policy "coaches_select_public" on public.coaches
  for select using (
    (verification_status = 'verified' and is_published)
    or (select auth.uid()) = id
  );
create policy "coaches_insert_own" on public.coaches
  for insert with check (
    (select auth.uid()) = id
    and verification_status = 'pending'
    and stripe_account_id is null
    and subscription_status = 'none'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'coach'
    )
  );

-- Owners edit only their public fields; sensitive columns are protected.
revoke update on public.coaches from authenticated, anon;
grant update (slug, headline, bio, city, postal_code, sports, is_published)
  on public.coaches to authenticated;
create policy "coaches_update_own" on public.coaches
  for update using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Diplomas: private to the coach (admins review with the service role).
create policy "diplomas_owner_all" on public.diplomas
  for select using ((select auth.uid()) = coach_id);
create policy "diplomas_owner_insert" on public.diplomas
  for insert with check ((select auth.uid()) = coach_id and status = 'pending');

-- Services: public read when active and the coach is visible.
create policy "services_select_public" on public.services
  for select using (
    (is_active and exists (
      select 1 from public.coaches c
      where c.id = coach_id and c.verification_status = 'verified' and c.is_published
    ))
    or (select auth.uid()) = coach_id
  );
create policy "services_owner_write" on public.services
  for all using ((select auth.uid()) = coach_id)
  with check ((select auth.uid()) = coach_id);

-- Availability: public read of free slots; owners manage.
create policy "slots_select_public" on public.availability_slots
  for select using (not is_booked or (select auth.uid()) = coach_id);
create policy "slots_owner_write" on public.availability_slots
  for all using ((select auth.uid()) = coach_id)
  with check ((select auth.uid()) = coach_id);

-- Bookings: visible to the athlete and the coach. All writes go through
-- server code (service role) so that prices, status and Stripe ids can't be
-- tampered with from the browser.
create policy "bookings_select_parties" on public.bookings
  for select using ((select auth.uid()) in (athlete_id, coach_id));

-- PIN: only the athlete can read it.
create policy "booking_pins_select_athlete" on public.booking_pins
  for select using ((select auth.uid()) = athlete_id);

-- stripe_events: no policy, service role only.

-- ---------------------------------------------------------------------------
-- Storage: private bucket for diploma scans
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('diplomas', 'diplomas', false)
on conflict (id) do nothing;

create policy "diplomas_upload_own_folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'diplomas'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
create policy "diplomas_read_own_folder" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'diplomas'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
