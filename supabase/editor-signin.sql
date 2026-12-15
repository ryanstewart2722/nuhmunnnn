-- Editor sign-in helpers for Naman's Supabase project (Naman-Portfolio).
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run again. Used by admin.html (email first, then password or Set password).

-- 1. The setup code lives here, scrambled (bcrypt). Nobody can read this table through the site.
create table if not exists public.editor_setup (
  id int primary key default 1 check (id = 1),
  code_hash text not null,
  attempts int not null default 0
);
alter table public.editor_setup enable row level security; -- no policies: closed to the site

-- Which editors have set their own password through the editor (accounts made by email link
-- come with a random password nobody knows, so "has a password" alone doesn't tell us).
create table if not exists public.editor_password_set (
  email text primary key,
  set_at timestamptz not null default now()
);
alter table public.editor_password_set enable row level security; -- no policies: closed to the site

-- 2. Step 1 of sign-in: is this an editor's email, and do they have a password yet?
create or replace function public.editor_status(p_email text)
returns text language plpgsql security definer set search_path = '' as $$
declare v text := lower(trim(p_email)); pw text; found_user boolean;
begin
  if not exists (select 1 from public.editors e where lower(e.email) = v) then return 'not_allowed'; end if;
  select true, u.encrypted_password into found_user, pw from auth.users u where lower(u.email) = v limit 1;
  if found_user is null then return 'no_account'; end if;
  if not exists (select 1 from public.editor_password_set x where x.email = v) then return 'needs_password'; end if;
  return 'has_password';
end $$;

-- 3. First password: once per editor, only with the setup code. After that, the email
--    can only change its password from inside the editor (signed in).
--    20 wrong codes in a row lock it until the code is reset (step 4).
create or replace function public.editor_set_first_password(p_email text, p_password text, p_code text)
returns text language plpgsql security definer set search_path = '' as $$
declare v text := lower(trim(p_email)); s public.editor_setup%rowtype; uid uuid; pw text;
begin
  if not exists (select 1 from public.editors e where lower(e.email) = v) then return 'not_allowed'; end if;
  select * into s from public.editor_setup where id = 1 for update;
  if s.id is null then return 'no_code'; end if;
  if s.attempts >= 20 then return 'locked'; end if;
  if extensions.crypt(coalesce(p_code, ''), s.code_hash) <> s.code_hash then
    update public.editor_setup set attempts = attempts + 1 where id = 1;
    return 'bad_code';
  end if;
  update public.editor_setup set attempts = 0 where id = 1;
  if length(coalesce(p_password, '')) < 8 then return 'too_short'; end if;
  select u.id, u.encrypted_password into uid, pw from auth.users u where lower(u.email) = v limit 1;
  if uid is null then return 'no_account'; end if;
  if exists (select 1 from public.editor_password_set x where x.email = v) then return 'already_set'; end if;
  update auth.users
     set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')),
         email_confirmed_at = coalesce(email_confirmed_at, now()),
         updated_at = now()
   where id = uid;
  insert into public.editor_password_set (email) values (v);
  return 'ok';
end $$;

-- When a signed-in editor changes their password inside the editor, note it too.
create or replace function public.editor_mark_password_set()
returns text language plpgsql security definer set search_path = '' as $$
declare v text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if not exists (select 1 from public.editors e where lower(e.email) = v) then return 'not_allowed'; end if;
  insert into public.editor_password_set (email) values (v) on conflict (email) do update set set_at = now();
  return 'ok';
end $$;

revoke all on function public.editor_status(text) from public;
revoke all on function public.editor_set_first_password(text, text, text) from public;
grant execute on function public.editor_status(text) to anon, authenticated;
grant execute on function public.editor_set_first_password(text, text, text) to anon, authenticated;
revoke all on function public.editor_mark_password_set() from public;
grant execute on function public.editor_mark_password_set() to authenticated;

-- 4. Set (or reset) the setup code. Replace TYPE-SETUP-CODE-HERE with your own code, keep the quotes.
--    Run this part on its own. Afterwards, delete the code from the editor so it isn't left in the saved query.
-- insert into public.editor_setup (id, code_hash) values (1, extensions.crypt('TYPE-SETUP-CODE-HERE', extensions.gen_salt('bf')))
--   on conflict (id) do update set code_hash = excluded.code_hash, attempts = 0;
