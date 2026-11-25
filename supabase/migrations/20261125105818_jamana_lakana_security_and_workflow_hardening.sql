
-- Jamana Lakana hardening: private staff evidence, sanitized public timeline,
-- correct public zone statistics, and atomic workflow updates.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('staff-evidence', 'staff-evidence', false, 1048576, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Personnel envoi preuves" on storage.objects;
drop policy if exists "Personnel lecture preuves" on storage.objects;
create policy "Personnel envoi preuves privees"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'staff-evidence'
  and (storage.foldername(name))[1] = 'evidence'
  and (select private.is_active_staff())
);
create policy "Personnel lecture preuves privees"
on storage.objects for select to authenticated
using (
  bucket_id = 'staff-evidence'
  and (storage.foldername(name))[1] = 'evidence'
  and (select private.is_active_staff())
);

drop policy if exists "Lecture publique historique" on public.signalement_events;
drop policy if exists "Personnel lit historique" on public.signalement_events;
create policy "Personnel lit historique"
on public.signalement_events for select to authenticated
using ((select private.is_active_staff()));

create or replace view public.signalement_public_events
with (security_barrier = true)
as
select id, signalement_id, old_status, new_status, created_at, event_type
from public.signalement_events
where event_type in ('verified','transmitted','assigned','resolved','reopened','status');

grant select on public.signalement_public_events to anon, authenticated;
revoke all on public.signalement_public_events from public;

create or replace function public.zones_stats()
returns table(commune text, quartier text, total bigint, nouveau bigint, en_cours bigint, resolu bigint)
language sql
stable
set search_path to ''
as $function$
  select min(s.commune), min(s.quartier), count(*),
         count(*) filter (where s.status = 'nouveau'),
         count(*) filter (where s.status = 'en_cours'),
         count(*) filter (where s.status = 'résolu')
  from public.signalements s
  where s.hidden = false and s.commune is not null
  group by lower(s.commune), lower(coalesce(s.quartier, ''))
$function$;

create or replace function public.update_signalement_workflow(
  p_signalement_id uuid,
  p_stage text,
  p_note text default null
)
returns jsonb
language plpgsql
set search_path to ''
as $function$
declare
  v_commune text;
  v_old_status text;
  v_new_status text;
  v_event_type text;
begin
  if auth.uid() is null then
    raise exception 'Connexion requise.' using errcode = '42501';
  end if;
  if p_stage not in ('received','verified','transmitted','in_progress','resolved') then
    raise exception 'Étape invalide.' using errcode = '22023';
  end if;
  if p_note is not null and length(btrim(p_note)) > 1000 then
    raise exception 'La note dépasse 1000 caractères.' using errcode = '22023';
  end if;
  select s.commune, s.status into v_commune, v_old_status
  from public.signalements s where s.id = p_signalement_id;
  if not found then
    raise exception 'Signalement introuvable ou non accessible.' using errcode = 'P0002';
  end if;
  if not private.can_manage_signalement(v_commune) then
    raise exception 'Action non autorisée pour cette commune.' using errcode = '42501';
  end if;

  v_new_status := case
    when p_stage = 'received' then 'nouveau'
    when p_stage = 'in_progress' then 'en_cours'
    when p_stage = 'resolved' then 'résolu'
    else v_old_status
  end;
  v_event_type := case p_stage
    when 'verified' then 'verified'
    when 'transmitted' then 'transmitted'
    when 'resolved' then 'resolved'
    else 'status'
  end;

  update public.signalements
  set workflow_stage = p_stage,
      status = v_new_status,
      verified_at = case when p_stage = 'verified' then coalesce(verified_at, now()) else verified_at end,
      transmitted_at = case when p_stage = 'transmitted' then coalesce(transmitted_at, now()) else transmitted_at end,
      resolved_at = case when p_stage = 'resolved' then now() else null end,
      resolution_note = case when p_stage = 'resolved' then nullif(btrim(p_note), '') else resolution_note end,
      updated_at = now()
  where id = p_signalement_id
  returning status into v_new_status;

  if v_old_status is not distinct from v_new_status then
    insert into public.signalement_events
      (signalement_id, old_status, new_status, changed_by, event_type, note)
    values
      (p_signalement_id, v_old_status, v_new_status, auth.uid(), v_event_type,
       nullif(btrim(p_note), ''));
  end if;

  return jsonb_build_object('success', true, 'stage', p_stage, 'status', v_new_status);
end;
$function$;

revoke all on function public.update_signalement_workflow(uuid,text,text) from public, anon;
grant execute on function public.update_signalement_workflow(uuid,text,text) to authenticated;
