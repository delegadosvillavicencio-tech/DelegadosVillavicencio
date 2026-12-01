begin;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'app_users' and column_name = 'auth_user_id'
  ) then
    if not exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = 'app_users' and column_name = 'user_id'
    ) then
      alter table public.app_users rename column auth_user_id to user_id;
    else
      update public.app_users
      set user_id = coalesce(user_id, auth_user_id);
      alter table public.app_users drop column auth_user_id;
    end if;
  end if;
end;
$$;

alter table public.app_users add column if not exists user_id uuid;
alter table public.app_users drop constraint if exists app_users_auth_user_id_fkey;
alter table public.app_users drop constraint if exists app_users_user_id_fkey;
drop index if exists public.app_users_auth_user_id_uidx;
create unique index if not exists app_users_user_id_uidx
  on public.app_users(user_id)
  where user_id is not null;
alter table public.app_users
  add constraint app_users_user_id_fkey
  foreign key (user_id) references auth.users(id) on delete set null;

create or replace function public.current_user_profile()
returns table (dni text, role text, sector text, active boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select u.dni, u.role, u.sector, u.active
  from public.app_users as u
  where u.user_id = (select auth.uid())
    and u.active = true
  limit 1
$$;

create or replace function public.is_active_app_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.current_user_profile())
$$;

create or replace function public.is_active_app_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.current_user_profile() as profile
    where lower(trim(profile.role)) in ('admin', 'administrador')
  )
$$;

create or replace function public.current_app_user_dni()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select profile.dni
  from public.current_user_profile() as profile
  limit 1
$$;

create or replace function public.register_user(
  p_dni text,
  p_name text,
  p_sector text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text;
  v_user jsonb;
begin
  if auth.uid() is null then
    raise exception 'Se requiere una sesión de Supabase Auth.';
  end if;

  if p_dni !~ '^[0-9]{7,8}$' then
    raise exception 'El DNI debe tener 7 u 8 números.';
  end if;

  if char_length(trim(coalesce(p_name, ''))) not between 3 and 100 then
    raise exception 'El nombre debe tener entre 3 y 100 caracteres.';
  end if;

  if char_length(trim(coalesce(p_sector, ''))) > 100 then
    raise exception 'El sector no puede superar los 100 caracteres.';
  end if;

  select lower(u.email)
    into v_email
  from auth.users as u
  where u.id = auth.uid();

  if v_email is distinct from lower(p_dni || '@delegados.local') then
    raise exception 'El DNI no coincide con la identidad de Supabase Auth.';
  end if;

  if exists (select 1 from public.app_users as u where u.dni = p_dni) then
    raise exception 'Ese DNI ya está registrado.';
  end if;

  insert into public.app_users (dni, name, role, sector, active, user_id)
  values (
    p_dni,
    trim(p_name),
    'Delegado',
    nullif(trim(coalesce(p_sector, '')), ''),
    false,
    auth.uid()
  )
  returning jsonb_build_object(
    'dni', dni,
    'name', name,
    'role', role,
    'sector', sector,
    'active', active
  ) into v_user;

  return jsonb_build_object(
    'user', v_user,
    'message', 'Registro recibido. La cuenta queda pendiente de habilitación.'
  );
end;
$$;

create or replace function public.login_user()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user jsonb;
begin
  select jsonb_build_object(
    'dni', profile.dni,
    'name', profile.name,
    'role', profile.role,
    'sector', profile.sector,
    'active', profile.active
  )
  into v_user
  from public.app_users as profile
  where profile.user_id = auth.uid()
    and profile.active = true;

  if v_user is null then
    raise exception 'La cuenta está pendiente de aprobación o no tiene un perfil activo.';
  end if;

  return jsonb_build_object('user', v_user);
end;
$$;

create or replace function public.cancel_user_registration()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Se requiere una sesión de Supabase Auth.';
  end if;

  if exists (select 1 from public.app_users where user_id = auth.uid()) then
    raise exception 'No se puede cancelar una cuenta que ya tiene perfil.';
  end if;

  delete from auth.users where id = auth.uid();
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.guard_last_admin()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_other_admins integer;
begin
  if tg_op = 'UPDATE'
     and (new.dni is distinct from old.dni or new.user_id is distinct from old.user_id) then
    raise exception 'El DNI y el vínculo de autenticación no se pueden modificar.';
  end if;

  if old.active and lower(trim(old.role)) in ('admin', 'administrador') then
    if tg_op = 'DELETE' then
      select count(*)
        into v_other_admins
      from public.app_users as u
      where u.dni <> old.dni
        and u.active
        and lower(trim(u.role)) in ('admin', 'administrador');

      if v_other_admins = 0 then
        raise exception 'No se puede desactivar, cambiar o eliminar al último administrador activo.';
      end if;
    elsif not (new.active and lower(trim(new.role)) in ('admin', 'administrador')) then
      select count(*)
        into v_other_admins
      from public.app_users as u
      where u.dni <> old.dni
        and u.active
        and lower(trim(u.role)) in ('admin', 'administrador');

      if v_other_admins = 0 then
        raise exception 'No se puede desactivar, cambiar o eliminar al último administrador activo.';
      end if;
    end if;
  end if;

  if tg_op = 'DELETE' then
    if old.user_id = auth.uid() then
      raise exception 'No puedes eliminar tu propia cuenta.';
    end if;
    return old;
  end if;
  return new;
end;
$$;

create or replace function public.delete_auth_user_after_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.user_id is not null then
    delete from auth.users where id = old.user_id;
  end if;
  return old;
end;
$$;

create or replace function public.guard_claim_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.is_active_app_admin() then
    return new;
  end if;

  if not public.is_active_app_user()
     or old.owner is distinct from public.current_app_user_dni() then
    raise exception 'Solo el propietario activo o un administrador puede editar este reclamo.';
  end if;

  if row(
    new.id, new.owner, new."authorName", new.anonymous, new.source,
    new."submissionType", new.status, new."createdAt", new.history
  ) is distinct from row(
    old.id, old.owner, old."authorName", old.anonymous, old.source,
    old."submissionType", old.status, old."createdAt", old.history
  ) then
    raise exception 'Los campos de identidad, estado e historial solo pueden ser modificados por administración.';
  end if;

  return new;
end;
$$;

create or replace function public.guard_proposal_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.is_active_app_admin() then
    return new;
  end if;

  if not public.is_active_app_user()
     or old.owner is distinct from public.current_app_user_dni() then
    raise exception 'Solo el propietario activo o un administrador puede editar esta propuesta.';
  end if;

  if row(
    new.id, new.owner, new."authorName", new.anonymous, new.source,
    new."submissionType", new.status, new."createdAt", new.support,
    new.endorsers, new.comments
  ) is distinct from row(
    old.id, old.owner, old."authorName", old.anonymous, old.source,
    old."submissionType", old.status, old."createdAt", old.support,
    old.endorsers, old.comments
  ) then
    raise exception 'Los campos de identidad, estado, apoyos y comentarios solo pueden ser modificados por administración.';
  end if;

  return new;
end;
$$;

create or replace function public.delete_app_user(p_dni text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_active_app_admin() then
    raise exception 'Solo un administrador activo puede eliminar usuarios.';
  end if;

  if p_dni = public.current_app_user_dni() then
    raise exception 'No puedes eliminar tu propia cuenta.';
  end if;

  delete from public.app_users where dni = p_dni;
  if not found then
    raise exception 'Usuario no encontrado.';
  end if;

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.current_user_profile() from public, anon, authenticated;
revoke all on function public.is_active_app_user() from public, anon, authenticated;
revoke all on function public.is_active_app_admin() from public, anon, authenticated;
revoke all on function public.current_app_user_dni() from public, anon, authenticated;
revoke all on function public.register_user(text, text, text) from public, anon, authenticated;
revoke all on function public.login_user() from public, anon, authenticated;
revoke all on function public.cancel_user_registration() from public, anon, authenticated;
revoke all on function public.guard_last_admin() from public, anon, authenticated;
revoke all on function public.delete_auth_user_after_profile() from public, anon, authenticated;
revoke all on function public.guard_claim_update() from public, anon, authenticated;
revoke all on function public.guard_proposal_update() from public, anon, authenticated;
revoke all on function public.delete_app_user(text) from public, anon, authenticated;

grant execute on function public.current_user_profile() to authenticated;
grant execute on function public.is_active_app_user() to authenticated;
grant execute on function public.is_active_app_admin() to authenticated;
grant execute on function public.current_app_user_dni() to authenticated;
grant execute on function public.register_user(text, text, text) to authenticated;
grant execute on function public.login_user() to authenticated;
grant execute on function public.cancel_user_registration() to authenticated;
grant execute on function public.delete_app_user(text) to authenticated;

drop trigger if exists app_users_guard_last_admin on public.app_users;
create trigger app_users_guard_last_admin
  before update or delete on public.app_users
  for each row execute function public.guard_last_admin();

drop trigger if exists app_users_delete_auth_user on public.app_users;
create trigger app_users_delete_auth_user
  after delete on public.app_users
  for each row execute function public.delete_auth_user_after_profile();

drop trigger if exists claims_guard_owner_update on public.claims;
create trigger claims_guard_owner_update
  before update on public.claims
  for each row execute function public.guard_claim_update();

drop trigger if exists proposals_guard_owner_update on public.proposals;
create trigger proposals_guard_owner_update
  before update on public.proposals
  for each row execute function public.guard_proposal_update();

alter table public.app_users enable row level security;
alter table public.news enable row level security;
alter table public.claims enable row level security;
alter table public.proposals enable row level security;
alter table public.meetings enable row level security;
alter table public.meeting_notes enable row level security;
alter table public.docs enable row level security;
alter table public.salary_periods enable row level security;
alter table public.notifications enable row level security;

revoke all on table
  public.app_users, public.news, public.claims, public.proposals, public.meetings,
  public.meeting_notes, public.docs, public.salary_periods, public.notifications
from anon, authenticated;
grant usage on schema public to anon, authenticated;

grant select, insert, update, delete on public.app_users to authenticated;
grant select, insert, update, delete on public.news to authenticated;
grant select, insert, update, delete on public.claims, public.proposals to authenticated;
grant select, insert, update, delete on public.meetings to authenticated;
grant select, insert, update, delete on public.meeting_notes to authenticated;
grant select, insert, update, delete on public.docs to authenticated;
grant select, insert, update, delete on public.salary_periods to authenticated;
grant select, insert, update, delete on public.notifications to authenticated;

grant select on public.news, public.docs, public.salary_periods to anon;
grant select (id, title, date, time, place, status, attachments) on public.meetings to anon;
grant insert on public.claims, public.proposals to anon;

drop policy if exists app_users_read_own on public.app_users;
create policy app_users_read_own
  on public.app_users for select to authenticated
  using (user_id = (select auth.uid()) and (select public.is_active_app_user()));

drop policy if exists app_users_admin_all on public.app_users;
create policy app_users_admin_all
  on public.app_users for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists news_public_read on public.news;
create policy news_public_read
  on public.news for select to anon, authenticated
  using (true);

drop policy if exists news_admin_all on public.news;
create policy news_admin_all
  on public.news for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists claims_public_insert on public.claims;
create policy claims_public_insert
  on public.claims for insert to anon
  with check (
    source = 'public_form'
    and "submissionType" = 'claim'
    and owner is null
    and status = 'Presentado'
    and priority in ('Alta', 'Media', 'Baja')
    and char_length(trim(coalesce(responsible, ''))) <= 160
    and (anonymous or char_length(trim(coalesce("authorName", ''))) between 3 and 100)
    and case
      when jsonb_typeof(history) = 'array'
      then jsonb_array_length(history) <= 1 and pg_column_size(history) <= 8192
        and (jsonb_array_length(history) = 0 or history->0->>'status' = 'Presentado')
      else false
    end
    and case
      when jsonb_typeof(attachments) = 'array'
      then jsonb_array_length(attachments) <= 10 and pg_column_size(attachments) <= 4000000
      else false
    end
  );

drop policy if exists claims_authenticated_insert on public.claims;
create policy claims_authenticated_insert
  on public.claims for insert to authenticated
  with check (
    source = 'public_form'
    and "submissionType" = 'claim'
    and status = 'Presentado'
    and priority in ('Alta', 'Media', 'Baja')
    and char_length(trim(coalesce(responsible, ''))) <= 160
    and (owner is null or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    ))
    and (anonymous or char_length(trim(coalesce("authorName", ''))) between 3 and 100)
    and case
      when jsonb_typeof(history) = 'array'
      then jsonb_array_length(history) <= 1 and pg_column_size(history) <= 8192
        and (jsonb_array_length(history) = 0 or history->0->>'status' = 'Presentado')
      else false
    end
    and case
      when jsonb_typeof(attachments) = 'array'
      then jsonb_array_length(attachments) <= 10 and pg_column_size(attachments) <= 4000000
      else false
    end
  );

drop policy if exists claims_active_read on public.claims;
create policy claims_active_read
  on public.claims for select to authenticated
  using ((select public.is_active_app_user()));

drop policy if exists claims_owner_update on public.claims;
create policy claims_owner_update
  on public.claims for update to authenticated
  using (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  )
  with check (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  );

drop policy if exists claims_admin_all on public.claims;
create policy claims_admin_all
  on public.claims for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists proposals_public_insert on public.proposals;
create policy proposals_public_insert
  on public.proposals for insert to anon
  with check (
    source = 'public_form'
    and "submissionType" = 'proposal'
    and owner is null
    and status = 'En evaluación'
    and support = 0
    and jsonb_typeof(endorsers) = 'array'
    and jsonb_array_length(endorsers) = 0
    and jsonb_typeof(comments) = 'array'
    and jsonb_array_length(comments) = 0
    and (anonymous or char_length(trim(coalesce("authorName", ''))) between 3 and 100)
    and case
      when jsonb_typeof(attachments) = 'array'
      then jsonb_array_length(attachments) <= 10 and pg_column_size(attachments) <= 4000000
      else false
    end
  );

drop policy if exists proposals_authenticated_insert on public.proposals;
create policy proposals_authenticated_insert
  on public.proposals for insert to authenticated
  with check (
    source = 'public_form'
    and "submissionType" = 'proposal'
    and status = 'En evaluación'
    and support = 0
    and jsonb_typeof(endorsers) = 'array'
    and jsonb_array_length(endorsers) = 0
    and jsonb_typeof(comments) = 'array'
    and jsonb_array_length(comments) = 0
    and (owner is null or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    ))
    and (anonymous or char_length(trim(coalesce("authorName", ''))) between 3 and 100)
    and case
      when jsonb_typeof(attachments) = 'array'
      then jsonb_array_length(attachments) <= 10 and pg_column_size(attachments) <= 4000000
      else false
    end
  );

drop policy if exists proposals_active_read on public.proposals;
create policy proposals_active_read
  on public.proposals for select to authenticated
  using ((select public.is_active_app_user()));

drop policy if exists proposals_owner_update on public.proposals;
create policy proposals_owner_update
  on public.proposals for update to authenticated
  using (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  )
  with check (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  );

drop policy if exists proposals_admin_all on public.proposals;
create policy proposals_admin_all
  on public.proposals for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists meetings_public_read_anon on public.meetings;
create policy meetings_public_read_anon
  on public.meetings for select to anon
  using (true);

drop policy if exists meetings_active_read on public.meetings;
create policy meetings_active_read
  on public.meetings for select to authenticated
  using ((select public.is_active_app_user()));

drop policy if exists meetings_active_insert on public.meetings;
create policy meetings_active_insert
  on public.meetings for insert to authenticated
  with check (
    (select public.is_active_app_user())
    and owner = (select public.current_app_user_dni())
  );

drop policy if exists meetings_admin_all on public.meetings;
create policy meetings_admin_all
  on public.meetings for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists meeting_notes_active_read on public.meeting_notes;
create policy meeting_notes_active_read
  on public.meeting_notes for select to authenticated
  using ((select public.is_active_app_user()));

drop policy if exists meeting_notes_owner_insert on public.meeting_notes;
create policy meeting_notes_owner_insert
  on public.meeting_notes for insert to authenticated
  with check (
    (select public.is_active_app_user())
    and owner = (select public.current_app_user_dni())
  );

drop policy if exists meeting_notes_owner_update on public.meeting_notes;
create policy meeting_notes_owner_update
  on public.meeting_notes for update to authenticated
  using (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  )
  with check (
    (select public.is_active_app_admin())
    or (
      (select public.is_active_app_user())
      and owner = (select public.current_app_user_dni())
    )
  );

drop policy if exists meeting_notes_admin_all on public.meeting_notes;
create policy meeting_notes_admin_all
  on public.meeting_notes for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists docs_public_read on public.docs;
create policy docs_public_read
  on public.docs for select to anon, authenticated
  using (true);

drop policy if exists docs_admin_all on public.docs;
create policy docs_admin_all
  on public.docs for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists salary_periods_public_read on public.salary_periods;
create policy salary_periods_public_read
  on public.salary_periods for select to anon, authenticated
  using (true);

drop policy if exists salary_periods_admin_all on public.salary_periods;
create policy salary_periods_admin_all
  on public.salary_periods for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

drop policy if exists notifications_active_read on public.notifications;
create policy notifications_active_read
  on public.notifications for select to authenticated
  using ((select public.is_active_app_user()));

drop policy if exists notifications_admin_all on public.notifications;
create policy notifications_admin_all
  on public.notifications for all to authenticated
  using ((select public.is_active_app_admin()))
  with check ((select public.is_active_app_admin()));

commit;
