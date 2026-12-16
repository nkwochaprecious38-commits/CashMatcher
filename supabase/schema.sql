-- CashMatcher schema. Safe to re-run. Run in Supabase Dashboard > SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  plan_activated_at timestamptz, stripe_customer_id text,
  created_at timestamptz default now()
);
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  number text not null, customer text not null, amount_cents bigint not null, open_cents bigint not null,
  due_date date, status text not null default 'open' check (status in ('open','paid','partial')), created_at timestamptz default now()
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  reference text, payer text, amount_cents bigint not null, received_on date,
  status text not null default 'unapplied' check (status in ('unapplied','applied','review')), created_at timestamp with time zone default now()
);
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  payment_id uuid not null references public.payments(id) on delete cascade, invoice_ids uuid[] not null default '{}',
  method text not null, confidence numeric not null, difference_cents bigint default 0, note text, ai_suggestion jsonb,
  status text not null default 'pending' check (status in ('pending','approved','rejected')), created_at timestamptz default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, quantity int not null default 1, created_at timestamptz default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean default false, created_at timestamptz default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, stripe_session_id text unique, amount_total bigint, status text default 'active', created_at timestamptz default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text, email text, company text, message text, created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.invoices enable row level security;
alter table public.payments enable row level security;
alter table public.matches enable row level security;
alter table public.usage_events enable row level security;
alter table public.notifications enable row level security;
alter table public.subscriptions enable row level security;
alter table public.contact_messages enable row level security;

-- Users read/write only their own rows. Plan changes are NOT user-writable (see profiles policy below).
drop policy if exists "own profile read" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
drop policy if exists "own subscriptions read" on public.subscriptions;
drop policy if exists "anyone can send contact" on public.contact_messages;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
do $$ declare t text; begin
  foreach t in array array['invoices','payments','matches','usage_events','notifications'] loop
    execute format('drop policy if exists "own %1$s" on public.%1$s', t);
    execute format('create policy "own %1$s" on public.%1$s for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop; end $$;
create policy "own subscriptions read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "anyone can send contact" on public.contact_messages for insert with check (true);

-- Block users from self-upgrading their plan through the API.
create or replace function public.protect_plan() returns trigger language plpgsql security definer as $$
begin
  if auth.role() <> 'service_role' and (new.plan is distinct from old.plan or new.stripe_customer_id is distinct from old.stripe_customer_id or new.plan_activated_at is distinct from old.plan_activated_at) then
    raise exception 'plan can only be changed by a verified payment';
  end if; return new; end $$;
drop trigger if exists protect_plan_trg on public.profiles;
create trigger protect_plan_trg before update on public.profiles for each row execute function public.protect_plan();

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company');
  insert into public.notifications (user_id, title, body) values (new.id, 'Welcome to CashMatcher', 'Import your invoices and bank payments to run your first match.');
  return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create index if not exists inv_user on public.invoices(user_id);
create index if not exists pay_user on public.payments(user_id);
create index if not exists use_user_time on public.usage_events(user_id, created_at);
