
-- Public timeline uses a security-invoker view and column-level grants.
-- Public clients can read only non-sensitive event fields; staff retain full access.
drop policy if exists "Public lit evenements publics" on public.signalement_events;
create policy "Public lit evenements publics"
on public.signalement_events for select to anon
using (event_type in ('verified','transmitted','assigned','resolved','reopened','status'));

revoke select on public.signalement_events from public, anon, authenticated;
grant select (id, signalement_id, old_status, new_status, created_at, event_type)
on public.signalement_events to anon;
grant select on public.signalement_events to authenticated;

create or replace view public.signalement_public_events
with (security_invoker = true, security_barrier = true)
as
select id, signalement_id, old_status, new_status, created_at, event_type
from public.signalement_events
where event_type in ('verified','transmitted','assigned','resolved','reopened','status');

grant select on public.signalement_public_events to anon, authenticated;
