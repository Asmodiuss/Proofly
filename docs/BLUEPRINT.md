# Proofly Product Blueprint

Proofly is a social productivity market: users create measurable contracts, friends back Yes or No with virtual points, and outcomes resolve through proof, integrations, or peer consensus.

## Architecture

```txt
src/app
  page.tsx                 explanatory index page
  app/page.tsx             main responsive app shell
src/components
  dashboard/               wallet, tasks, active positions
  market/                  feed, contract cards, bet interactions
  contracts/               creation flow
  shared/                  navigation and leaderboard
src/lib
  supabase/                browser and server clients
  contracts/               pricing and payout helpers
src/types
  database.ts              shared TypeScript domain types
supabase
  schema.sql               tables, enums, RLS, indexes
```

## Data Model

Core entities:

- `profiles`: public user profile plus virtual wallet balance.
- `contracts`: measurable goals with deadline, verification type, market pools, status, and outcome.
- `positions`: user Yes/No stakes.
- `proofs`: uploaded or integration-backed completion evidence.
- `resolution_votes`: peer-consensus votes.
- `transactions`: immutable wallet ledger events.

Run `supabase/schema.sql` in the Supabase SQL editor for the MVP schema.

## Main Screens

Dashboard:

- Wallet and weekly momentum.
- Active Yes/No positions.
- Today's productivity tasks.

Market:

- Mobile-first contract feed.
- Search, filters, implied probability, pools, proof metadata.
- Framer Motion card entrance, stake reveal, button press states, and staged-order confirmation.

Contract creation:

- Four-step flow: goal, deadline, proof, stake.
- Designed to make a contract feel like a friendly challenge rather than an admin form.

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql`.
3. Enable email or OAuth auth providers.
4. Add these values to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

5. In Supabase Realtime, enable publications for `contracts`, `positions`, and `transactions`.
6. Keep the service role key server-only. Never expose it in client components.

## Deployment

Vercel:

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Add the Supabase environment variables.
4. Deploy with the default Next.js settings.

Render:

1. Create a Web Service from the GitHub repo.
2. Build command: `npm run build`.
3. Start command: `npm run start`.
4. Add the Supabase environment variables.

## Next Implementation Steps

- Replace demo contracts with Supabase queries.
- Add Auth UI and onboarding.
- Implement a `place_bet` Postgres RPC so pool updates and wallet debits are atomic.
- Add scheduled deadline locking and resolution jobs.
- Add GitHub, Strava, Todoist, and photo-upload proof adapters.
