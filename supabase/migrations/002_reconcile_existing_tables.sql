-- Reconciles a project that already had older profiles/invoices/usage_events tables. Non-destructive and re-runnable.
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists plan_activated_at timestamptz;
update public.profiles p set email = u.email from auth.users u where u.id = p.id and p.email is null;
alter table public.profiles alter column plan set default 'free';

-- invoices: add cents columns, keep legacy "amount"
alter table public.invoices add column if not exists amount_cents bigint;
alter table public.invoices add column if not exists open_cents bigint;
update public.invoices set amount_cents = round(coalesce(amount,0) * 100) where amount_cents is null;
update public.invoices set open_cents = case when status = 'paid' then 0 else amount_cents end where open_cents is null;
alter table public.invoices alter column amount_cents set default 0;
alter table public.invoices alter column open_cents set default 0;
alter table public.invoices alter column amount set default 0;
alter table public.invoices alter column status set default 'open';

-- usage_events: add quantity, keep legacy "credits"
alter table public.usage_events add column if not exists quantity int not null default 1;
alter table public.usage_events alter column credits set default 0;

-- Replace old CHECK constraints on profiles.plan / invoices.status with ones matching this app (NOT VALID = existing rows untouched)
do $$ declare r record; begin
  for r in select conrelid::regclass as t, conname from pg_constraint
    where contype='c' and ((conrelid='public.profiles'::regclass and pg_get_constraintdef(oid) ~ '\mplan\M' and pg_get_constraintdef(oid) !~ 'plan_status')
       or (conrelid='public.invoices'::regclass and pg_get_constraintdef(oid) ~ '\mstatus\M'))
  loop execute format('alter table %s drop constraint %I', r.t, r.conname); end loop;
end $$;
alter table public.profiles add constraint profiles_plan_chk check (plan in ('free','starter','growth','scale')) not valid;
alter table public.invoices add constraint invoices_status_chk check (status in ('open','paid','partial')) not valid;
