-- Packs of sessions, and the session shown beside each review.
--
-- A pack is several sessions of one service, paid at once. The athlete's
-- payment is held like a single booking. Each session booked with the pack
-- carries its share of the price, and the coach receives that share when
-- they enter the athlete's code, exactly as for a single session.

-- ---------------------------------------------------------------------------
-- Reviews: which session was booked ("Séance de renforcement")
-- ---------------------------------------------------------------------------
alter table public.reviews add column service_title text;

-- ---------------------------------------------------------------------------
-- Packs offered by a coach
-- ---------------------------------------------------------------------------
create table public.packs (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.coaches (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete cascade,
  title text not null,                      -- "Pack 10 séances de 1 h"
  session_count integer not null check (session_count between 2 and 50),
  price_cents integer not null check (price_cents > 0),
  validity_months integer not null default 6 check (validity_months between 1 and 24),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index packs_coach_idx on public.packs (coach_id);

alter table public.packs enable row level security;
create policy "packs_select_public" on public.packs
  for select using (
    (is_active and exists (
      select 1 from public.coaches c
      where c.id = coach_id and c.verification_status = 'verified' and c.is_published
    ))
    or (select auth.uid()) = coach_id
  );
create policy "packs_owner_write" on public.packs
  for all using ((select auth.uid()) = coach_id)
  with check ((select auth.uid()) = coach_id);

-- ---------------------------------------------------------------------------
-- Packs bought by athletes
-- ---------------------------------------------------------------------------
create type public.pack_purchase_status as enum ('pending_payment', 'paid', 'refunded', 'cancelled');

create table public.pack_purchases (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references public.profiles (id),
  coach_id uuid not null references public.coaches (id),
  pack_id uuid not null references public.packs (id),
  service_id uuid not null references public.services (id),
  title text not null,
  session_count integer not null check (session_count > 0),
  price_cents integer not null check (price_cents > 0),
  validity_months integer not null,
  status public.pack_purchase_status not null default 'pending_payment',
  expires_at timestamptz,                    -- set when the payment succeeds
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text unique,
  stripe_charge_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index pack_purchases_athlete_idx on public.pack_purchases (athlete_id, created_at desc);

alter table public.pack_purchases enable row level security;
-- Visible to the athlete and the coach. Writes go through server code.
create policy "pack_purchases_select_parties" on public.pack_purchases
  for select using ((select auth.uid()) in (athlete_id, coach_id));

create trigger pack_purchases_updated_at before update on public.pack_purchases
  for each row execute function public.set_updated_at();

-- A session booked with a pack points to the purchase. Its price_cents is the
-- pack price divided by the number of sessions, and its stripe_charge_id is
-- the pack's charge, so the coach's payout works as for a single session.
alter table public.bookings
  add column pack_purchase_id uuid references public.pack_purchases (id);

create index bookings_pack_idx on public.bookings (pack_purchase_id) where pack_purchase_id is not null;

-- Never more sessions than the pack holds, even if two bookings arrive at
-- the same time: the purchase row is locked while the sessions are counted.
create function public.check_pack_sessions() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  allowed integer;
  taken integer;
begin
  if new.pack_purchase_id is null then
    return new;
  end if;
  select session_count into allowed
  from public.pack_purchases where id = new.pack_purchase_id
  for update;
  select count(*) into taken
  from public.bookings
  where pack_purchase_id = new.pack_purchase_id and status <> 'cancelled';
  if taken >= allowed then
    raise exception 'pack_full' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger bookings_check_pack before insert on public.bookings
  for each row execute function public.check_pack_sessions();
