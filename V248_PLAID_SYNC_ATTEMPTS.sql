-- RE Portal: log each Plaid sync attempt so a failed import can be seen and retried.
-- Safe to run once in the Supabase SQL Editor. Uses IF NOT EXISTS throughout.
-- Service-role writes (webhook, schedule, and Resync) bypass these policies.

create table if not exists public.plaid_sync_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id uuid not null references public.plaid_items(id) on delete cascade,
  trigger text not null,
  status text not null,
  error_code text,
  error_message text,
  added integer,
  modified integer,
  removed integer,
  created_count integer,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

create index if not exists plaid_sync_attempts_item_started_idx
  on public.plaid_sync_attempts(item_id, started_at desc);

alter table public.plaid_sync_attempts enable row level security;

drop policy if exists "Users can read own plaid sync attempts" on public.plaid_sync_attempts;
create policy "Users can read own plaid sync attempts"
  on public.plaid_sync_attempts for select to authenticated
  using (user_id = auth.uid());
