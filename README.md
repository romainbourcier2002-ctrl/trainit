# TrainIT

Booking platform for verified sports coaches in Bordeaux ("Doctolib du sport").
Athletes search, book and pay for sessions; coaches pay a monthly subscription.

## Stack

- **Next.js 16** (App Router, TypeScript, Cache Components, Turbopack)
- **Tailwind CSS 4**: art direction « Club » (white, linen, ink, club green `#1E4D3A`, Hanken Grotesk), tokens in `src/app/globals.css`. Real photos go in `public/photos/` and are passed to `<Photo src>`
- **Supabase**: Postgres, Auth, Storage, Row Level Security
- **Stripe**: Billing for coach subscriptions, Connect for session payouts (no commission on sessions)
- **Vercel**: hosting

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Supabase and Stripe keys
npm run dev
```

Public pages work without any keys. Without Supabase, search, profiles and
the booking page show **fictional example coaches** (`src/lib/data/demo.ts`)
with a notice on screen; they disappear as soon as Supabase is configured.
Accounts, dashboards and payments need Supabase and Stripe.

### Supabase

Apply `supabase/migrations/` to the project (SQL editor or `npx supabase db push`).
Then regenerate types: `npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.ts`.

- Buckets created by the migrations: `diplomas` (private) and `coach-photos` (public).
- To make someone an admin: `update profiles set role = 'admin' where id = '<user id>';`
  Admin pages live under `/admin` (diploma review, sessions without a code after 72 h).
- Email confirmation can stay on: the confirmation link brings the athlete back to the booking page.

### Stripe

1. Create three monthly prices (Starter 39 €, Essentiel 49 €, Premium 69 €) and put their ids in `STRIPE_PRICE_*`.
2. Enable Connect (Express accounts, France).
3. Add a webhook to `/api/stripe/webhook` with: `checkout.session.completed`,
   `checkout.session.expired`, `customer.subscription.created|updated|deleted`, `account.updated`, `charge.refunded`.
   Locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

## Deploy on Vercel

1. Import the GitHub repository on vercel.com (framework preset: Next.js, no extra config).
2. Add the variables from `.env.example` in Project settings > Environment Variables.
   Set `NEXT_PUBLIC_SITE_URL` to the production domain.
3. In Supabase > Authentication > URL configuration, set the site URL to the same domain
   and allow `<domain>/auth/confirm` as a redirect URL.
4. Point the Stripe webhook to `<domain>/api/stripe/webhook`.

Every pull request gets a preview deployment automatically.

## How payments work

Escrow uses Stripe Connect *separate charges and transfers*:

1. The athlete pays the platform through Checkout. The booking becomes `confirmed` and a 6-digit PIN is created, visible to the athlete only.
2. At the end of the session the athlete gives the PIN to the coach, who enters it in their dashboard.
3. A correct PIN marks the booking `completed` and transfers the coach's share to their connected account (`src/lib/actions/booking.ts`).
4. The athlete can cancel for a full refund until the coach's deadline (12, 24 or 48 h before).
5. If no PIN is entered 72 h after the session ends, it shows up in `/admin/seances`, where an admin pays the coach or refunds the athlete.
6. Unpaid checkouts expire after 30 minutes and free the slot.

## Project layout

```
src/app/(site)/        public pages: home, search, coach profile, booking flow, coach offer, legal
src/app/(auth)/        sign-in, athlete sign-up, coach sign-up
src/app/espace-coach/  coach space: activation checklist, agenda, sessions + PIN, services, profile, diplomas, payouts, plan
src/app/espace-sportif/athlete space: sessions, PIN, cancellation, reviews
src/app/admin/         diploma review, sessions without a code
src/app/api/           Stripe webhook, calendar export, abandoned checkout
src/lib/               auth, data access, Supabase and Stripe clients, booking rules, pricing, Paris time helpers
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
