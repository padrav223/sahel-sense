
create table if not exists public.alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 5 and 120),
  body text not null check (char_length(btrim(body)) between 10 and 1000),
  commune text not null check (char_length(btrim(commune)) between 2 and 120),
  quartier text,
  severity text not null default 'information' check (severity in ('information','important','urgent')),
  category text,
  active boolean not null default true,
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists alerts_active_zone_idx on public.alerts (active, commune, quartier, starts_at desc);
alter table public.alerts enable row level security;
grant select on public.alerts to anon, authenticated;
grant insert, update on public.alerts to authenticated;

drop policy if exists "Public lit alertes actives" on public.alerts;
create policy "Public lit alertes actives"
on public.alerts for select to anon, authenticated
using (active = true and starts_at <= now() and (expires_at is null or expires_at > now()));

drop policy if exists "Personnel publie alertes" on public.alerts;
create policy "Personnel publie alertes"
on public.alerts for insert to authenticated
with check (
  created_by = (select auth.uid())
  and (select private.can_manage_signalement(commune))
);
drop policy if exists "Personnel gere alertes" on public.alerts;
create policy "Personnel gere alertes"
on public.alerts for update to authenticated
using ((select private.can_manage_signalement(commune)))
with check ((select private.can_manage_signalement(commune)));

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'alerts'
  ) then
    alter publication supabase_realtime add table public.alerts;
  end if;
end $$;
