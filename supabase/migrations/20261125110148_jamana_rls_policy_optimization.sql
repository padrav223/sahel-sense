
drop policy if exists "Lecture publique des signalements" on public.signalements;
drop policy if exists "Personnel actif lit les signalements" on public.signalements;
create policy "Lecture publique des signalements"
on public.signalements for select to anon
using (hidden = false);
create policy "Citoyens et personnel lisent les signalements"
on public.signalements for select to authenticated
using (hidden = false or (select private.is_active_staff()));

drop policy if exists "Admins gerent le personnel" on public.staff;
drop policy if exists "Admins lisent le personnel" on public.staff;
drop policy if exists "Staff lit son profil" on public.staff;
create policy "Personnel lit son profil et superviseurs voient equipe"
on public.staff for select to authenticated
using (
  user_id = (select auth.uid())
  or (select private.has_staff_role(array['admin','superviseur']))
);
create policy "Admins ajoutent le personnel"
on public.staff for insert to authenticated
with check ((select private.has_staff_role(array['admin'])));
create policy "Admins modifient le personnel"
on public.staff for update to authenticated
using ((select private.has_staff_role(array['admin'])))
with check ((select private.has_staff_role(array['admin'])));
create policy "Admins retirent le personnel"
on public.staff for delete to authenticated
using ((select private.has_staff_role(array['admin'])));
