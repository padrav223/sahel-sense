create table if not exists public.app_user_activity (
  id bigint generated always as identity primary key,
  device_id uuid not null,
  activity_day date not null,
  occurred_at timestamptz not null,
  app_version text not null default '2.0.9',
  platform text not null default 'unknown',
  created_at timestamptz not null default now(),
  constraint app_user_activity_device_day_key unique (device_id, activity_day),
  constraint app_user_activity_version_check check (char_length(app_version) between 1 and 24),
  constraint app_user_activity_platform_check check (platform in ('android','ios','web','unknown')),
  constraint app_user_activity_day_matches_check check (activity_day = (occurred_at at time zone 'UTC')::date),
  constraint app_user_activity_occurred_at_check check (occurred_at <= now() + interval '5 minutes' and occurred_at >= now() - interval '45 days')
);

comment on table public.app_user_activity is
  'Privacy-minimized daily app usage events. device_id is a random installation identifier, not a person identity. No name, phone, IP, or precise location is stored.';

alter table public.app_user_activity enable row level security;
revoke all on public.app_user_activity from public;
grant insert on public.app_user_activity to anon, authenticated;
grant select on public.app_user_activity to authenticated;

drop policy if exists "Citizens can register app activity" on public.app_user_activity;
create policy "Citizens can register app activity"
on public.app_user_activity for insert
to anon, authenticated
with check (
  activity_day = (occurred_at at time zone 'UTC')::date
  and occurred_at <= now() + interval '5 minutes'
  and occurred_at >= now() - interval '45 days'
  and char_length(app_version) between 1 and 24
  and platform in ('android','ios','web','unknown')
);

drop policy if exists "Admins read app activity" on public.app_user_activity;
create policy "Admins read app activity"
on public.app_user_activity for select
to authenticated
using ((select private.has_staff_role(array['admin','superviseur'])));

create or replace function public.get_app_usage_stats()
returns table (
  total_devices bigint,
  active_today bigint,
  active_7_days bigint,
  active_30_days bigint,
  daily_active jsonb,
  last_activity_at timestamptz
)
language sql
stable
security invoker
set search_path = ''
as $function$
  with base as (
    select device_id, activity_day, occurred_at
    from public.app_user_activity
  ),
  totals as (
    select
      count(distinct device_id) as total_devices,
      count(distinct device_id) filter (
        where activity_day = (now() at time zone 'UTC')::date
      ) as active_today,
      count(distinct device_id) filter (
        where activity_day >= (now() at time zone 'UTC')::date - 6
      ) as active_7_days,
      count(distinct device_id) filter (
        where activity_day >= (now() at time zone 'UTC')::date - 29
      ) as active_30_days,
      max(occurred_at) as last_activity_at
    from base
  ),
  daily as (
    select jsonb_agg(
      jsonb_build_object('date', d.activity_day, 'active', d.active_count)
      order by d.activity_day
    ) as daily_active
    from (
      select activity_day, count(distinct device_id) as active_count
      from base
      where activity_day >= (now() at time zone 'UTC')::date - 6
      group by activity_day
    ) d
  )
  select totals.total_devices, totals.active_today, totals.active_7_days,
         totals.active_30_days, coalesce(daily.daily_active, '[]'::jsonb),
         totals.last_activity_at
  from totals cross join daily;
$function$;

revoke all on function public.get_app_usage_stats() from public, anon;
grant execute on function public.get_app_usage_stats() to authenticated;

-- Enable live audience refresh in the admin dashboard.
alter publication supabase_realtime add table public.app_user_activity;
