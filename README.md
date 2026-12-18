# TrainIT

Booking platform for verified sports coaches in Bordeaux ("Doctolib du sport").
Athletes search, book and pay for sessions; coaches pay a monthly subscription.

## Stack

- **Next.js 16** (App Router, TypeScript, Cache Components, Turbopack)
- **Tailwind CSS 4**, Inter, brand blue-grey `#4C6481` (`src/app/globals.css`)
- **Supabase**: Postgres, Auth, Storage, Row Level Security
- **Stripe**: Billing for coach subscriptions, Connect for session payouts

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Supabase and Stripe keys
npm run dev
```

Public pages work without any keys. Accounts, dashboards and payments need
Supabase and Stripe configured.

### Supabase

Apply `supabase/migrations/` to the project (SQL editor or `npx supabase db push`).
Then regenerate types: `npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.ts`.

### Stripe

1. Create three monthly prices (Starter 39 €, Essentiel 49 €, Premium 69 €) and put their ids in `STRIPE_PRICE_*`.
2. Enable Connect (Express accounts, France).
3. Add a webhook to `/api/stripe/webhook` with: `checkout.session.completed`,
   `customer.subscription.created|updated|deleted`, `account.updated`, `charge.refunded`.
   Locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

## How payments work

Escrow uses Stripe Connect *separate charges and transfers*:

1. The athlete pays the platform through Checkout. The booking becomes `confirmed` and a 6-digit PIN is created, visible to the athlete only.
2. At the end of the session the athlete gives the PIN to the coach, who enters it in their dashboard.
3. A correct PIN marks the booking `completed` and transfers the coach's share to their connected account (`src/lib/actions/booking.ts`).

## Project layout

```
src/app/(site)/        public pages: home, coach search and profile, pricing, legal
src/app/(auth)/        sign-in and sign-up
src/app/espace-coach/  coach dashboard (onboarding, sessions + PIN, payouts, subscription)
src/app/espace-sportif/athlete dashboard (bookings, PIN)
src/app/api/stripe/    Stripe webhook
src/lib/               auth, Supabase and Stripe clients, booking rules, pricing
src/proxy.ts           session refresh and private-area guard
supabase/migrations/   database schema and RLS policies
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types + TypeScript |
| `npm test` | Unit tests (Vitest) |
