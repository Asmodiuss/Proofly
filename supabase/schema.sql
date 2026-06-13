create extension if not exists "pgcrypto";

create type contract_status as enum ('open', 'locked', 'pending_resolution', 'resolved', 'cancelled');
create type contract_outcome as enum ('yes', 'no', 'invalid');
create type verification_type as enum ('manual_proof', 'peer_consensus', 'github', 'strava', 'todoist');
create type transaction_type as enum ('deposit', 'bet', 'payout', 'refund', 'bonus');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  points_balance integer not null default 1000 check (points_balance >= 0),
  streak_count integer not null default 0 check (streak_count >= 0),
  created_at timestamptz not null default now()
);

create table public.contracts (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  subject_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 12 and 180),
  description text,
  metric jsonb not null default '{}'::jsonb,
  verification verification_type not null,
  deadline_at timestamptz not null,
  lock_at timestamptz not null,
  status contract_status not null default 'open',
  outcome contract_outcome,
  yes_pool integer not null default 0 check (yes_pool >= 0),
  no_pool integer not null default 0 check (no_pool >= 0),
  visibility text not null default 'friends' check (visibility in ('private', 'friends', 'public')),
  created_at timestamptz not null default now(),
  constraint deadline_after_lock check (deadline_at >= lock_at)
);

create table public.positions (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  side contract_outcome not null check (side in ('yes', 'no')),
  amount integer not null check (amount > 0),
  created_at timestamptz not null default now()
);

create table public.proofs (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  submitted_by uuid not null references public.profiles(id) on delete cascade,
  proof_url text,
  proof_data jsonb not null default '{}'::jsonb,
  note text,
  created_at timestamptz not null default now()
);

create table public.resolution_votes (
  id uuid primary key default gen_random_uuid(),
  contract_id uuid not null references public.contracts(id) on delete cascade,
  voter_id uuid not null references public.profiles(id) on delete cascade,
  vote contract_outcome not null,
  created_at timestamptz not null default now(),
  unique(contract_id, voter_id)
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  contract_id uuid references public.contracts(id) on delete set null,
  type transaction_type not null,
  amount integer not null,
  balance_after integer not null check (balance_after >= 0),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.contracts enable row level security;
alter table public.positions enable row level security;
alter table public.proofs enable row level security;
alter table public.resolution_votes enable row level security;
alter table public.transactions enable row level security;

create policy "profiles are readable by authenticated users"
on public.profiles for select
to authenticated
using (true);

create policy "users can update their own profile"
on public.profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "authenticated users can read visible contracts"
on public.contracts for select
to authenticated
using (
  visibility = 'public'
  or creator_id = auth.uid()
  or subject_id = auth.uid()
);

create policy "authenticated users can create contracts"
on public.contracts for insert
to authenticated
with check (creator_id = auth.uid());

create policy "users can read their own positions"
on public.positions for select
to authenticated
using (user_id = auth.uid());

create policy "users can create their own positions"
on public.positions for insert
to authenticated
with check (user_id = auth.uid());

create policy "proofs are visible to participants"
on public.proofs for select
to authenticated
using (
  exists (
    select 1
    from public.contracts c
    where c.id = contract_id
    and (c.creator_id = auth.uid() or c.subject_id = auth.uid() or c.visibility = 'public')
  )
);

create policy "users can submit their own proofs"
on public.proofs for insert
to authenticated
with check (submitted_by = auth.uid());

create policy "users can read votes for visible contracts"
on public.resolution_votes for select
to authenticated
using (
  exists (
    select 1
    from public.contracts c
    where c.id = contract_id
    and (c.creator_id = auth.uid() or c.subject_id = auth.uid() or c.visibility = 'public')
  )
);

create policy "users can cast their own vote"
on public.resolution_votes for insert
to authenticated
with check (voter_id = auth.uid());

create policy "users can read their own transactions"
on public.transactions for select
to authenticated
using (user_id = auth.uid());

create index contracts_status_deadline_idx on public.contracts (status, deadline_at);
create index positions_contract_id_idx on public.positions (contract_id);
create index transactions_user_created_idx on public.transactions (user_id, created_at desc);
